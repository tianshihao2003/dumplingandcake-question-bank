// 把 Obsidian 库里的「题库」只读同步到本站 content/
//
// 原则：不写源目录。所有清洗只作用在副本上，Obsidian 里的文件一个字节都不动。
//
// 约定：
//   题库/<分类>/<题目>.md        -> content/<分类>/<题目>.md
//   题库/<分类>/_index.md        -> 该分类的标题/介绍/图标（可选，不输出）
//
// 做的事：
//   1. 补 frontmatter 默认值（title / difficulty / tags），正文首个 H1 当标题
//   2. 删零宽字符、统一 LF —— 避免 git diff 噪声和渲染异常
//   3. Obsidian 图片双链 -> public/q-assets/<分类>/，正文改成站点能解析的路径
//   4. 合并生成 content/categories.json（只增不删，已有条目保持不动）
//   5. 上一轮同步过、这一轮源里已经没有的文件，从 content/ 删掉
//      —— 只删自己写过的，手写的示例题不会被误伤
//
// 用法：
//   node scripts/sync-questions.mjs              同步
//   node scripts/sync-questions.mjs --dry-run    只报告，不写文件
//   node scripts/sync-questions.mjs --src <目录>  换源目录
//   node scripts/sync-questions.mjs --dest <目录> 换输出目录（测试用）
import { copyFile, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { parseFrontmatter } from '../src/frontmatter.js'

const DEFAULT_SRC = 'B:/Obsidian Vault Collection/Obsidian Vault content/题库'
const ROOT = path.resolve(import.meta.dirname, '..')
const args = process.argv.slice(2)
const getArg = (name) => {
  const i = args.indexOf(`--${name}`)
  return i === -1 ? undefined : args[i + 1]
}

const SRC = path.resolve(getArg('src') ?? DEFAULT_SRC)
const DEST = path.resolve(getArg('dest') ?? path.join(ROOT, 'content'))
// 都跟着 DEST 走：换 --dest 测试时不会写脏真正的 public/
const IMG_DEST = path.resolve(path.dirname(DEST), 'public/q-assets')
const MANIFEST = path.resolve(path.dirname(DEST), '.sync-manifest.json')
const DRY = args.includes('--dry-run')

const ZERO_WIDTH = /[\u200b\ufeff]/g
const DIFFS = ['简单', '中等', '困难']
const WIKI_IMG = /!\[\[([^\]|]+?)(?:\|([^\]]*?))?\]\]/g
const MD_IMG_SIZE = /!\[([^\]]*?)\|\d+(?:x\d+)?\]\(/g
const DEFAULT_ICON = '📘'
const DEFAULT_COLOR = '#eef2f7'

// 源盘没挂载（比如 CI）时别让 build 挂掉，直接跳过
if (!existsSync(SRC)) {
  console.log(`[skip] 源目录不存在：${SRC}`)
  console.log('       B 盘没挂载、或路径变了。带上 --src 指定新路径。')
  process.exit(0)
}

async function walk(dir, base = dir, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue
    const full = path.join(dir, e.name)
    if (e.isDirectory()) await walk(full, base, out)
    else out.push({ full, rel: path.relative(base, full).split(path.sep).join('/') })
  }
  return out
}

/** 文件名 -> URL 片段。保留中文，只把路径非法字符换成 - */
function toSlug(rel) {
  return rel
    .replace(/\.md$/i, '')
    .replace(/[\\/:*?"<>|#?%]+/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function splitLeadingH1(body) {
  const m = /^\s*#\s+(.+?)\s*(\n|$)/.exec(body)
  if (!m) return { h1: null, rest: body }
  return { h1: m[1].trim(), rest: body.slice(m[0].length).replace(/^\s*\n/, '') }
}

async function main() {
  // ---------- 1. 分类 ----------
  const catDirs = (await readdir(SRC, { withFileTypes: true }))
    .filter((e) => e.isDirectory() && !e.name.startsWith('.'))
    .map((e) => e.name)

  const catMeta = []
  for (const name of catDirs) {
    const id = toSlug(name).toLowerCase()
    const idxFile = path.join(SRC, name, '_index.md')
    let meta = {}
    if (existsSync(idxFile)) {
      const { data } = parseFrontmatter((await readFile(idxFile, 'utf8')).replace(/\r\n/g, '\n'))
      meta = data
    }
    // 英文名后面留个空格：「Docker 面试题」，中文不加：「前端面试题」
    const sep = /[A-Za-z0-9]$/.test(name) ? ' ' : ''
    catMeta.push({
      id,
      title: meta.title || `${name}${sep}面试题`,
      desc: meta.desc || `${name}${sep}相关的面试题。`,
      icon: meta.icon || DEFAULT_ICON,
      color: meta.color || DEFAULT_COLOR,
      // 只在 _index.md 里显式写了才覆盖已有的 categories.json 条目
      explicit: Object.fromEntries(
        ['title', 'desc', 'icon', 'color'].filter((k) => meta[k]).map((k) => [k, meta[k]])
      ),
      order: Number(meta.order) || 0,
      folder: name,
    })
  }

  // ---------- 2. 题目 ----------
  const slugOwner = new Map()
  const questions = []

  for (const cat of catMeta) {
    const files = (await walk(path.join(SRC, cat.folder))).filter(
      (f) => /\.md$/i.test(f.rel) && path.basename(f.rel) !== '_index.md'
    )

    for (const f of files) {
      const slug = toSlug(f.rel)
      const key = `${cat.id}/${slug}`
      if (slugOwner.has(key)) {
        throw new Error(`题目 id 撞车：${key}\n  ${slugOwner.get(key)}\n  ${f.full}`)
      }
      slugOwner.set(key, f.full)

      const raw = (await readFile(f.full, 'utf8')).replace(ZERO_WIDTH, '').replace(/\r\n/g, '\n')
      const { data, body } = parseFrontmatter(raw)
      const { h1, rest } = splitLeadingH1(body)

      questions.push({
        key,
        cat: cat.id,
        slug,
        title: data.title || h1 || path.basename(f.rel, '.md'),
        difficulty: DIFFS.includes(data.difficulty) ? data.difficulty : '中等',
        tags: Array.isArray(data.tags) && data.tags.length ? data.tags : [cat.title.replace(/\s*面试题$/, '')],
        order: Number(data.order) || 0,
        body: rest.trim(),
        srcFile: f.full,
        images: [...raw.matchAll(WIKI_IMG)].map((m) => m[1].trim()),
      })
    }
  }

  // ---------- 3. 图片 ----------
  // 库根的 assets/ 是 Obsidian 附件默认目录，再兜底搜各分类目录
  const imgIndex = new Map()
  const imgDirs = [path.join(SRC, '..', 'assets'), ...catMeta.map((c) => path.join(SRC, c.folder))]
  for (const abs of imgDirs) {
    if (!existsSync(abs)) continue
    for (const f of await walk(abs)) {
      if (!/\.(png|jpe?g|gif|webp|svg|avif)$/i.test(f.rel)) continue
      const base = path.basename(f.rel)
      if (!imgIndex.has(base)) imgIndex.set(base, f.full)
    }
  }

  const imagesToCopy = []
  for (const q of questions) {
    if (!q.images.length) continue
    // 先把双链图片换成站点路径，再把原文件排进复制队列
    q.body = q.body.replace(WIKI_IMG, (_, name, opt = '') => {
      const base = path.basename(name.trim())
      const found = imgIndex.get(base)
      if (!found) {
        console.warn(`[warn] 图片找不到：${base}（${q.key}）`)
        return `![]()`
      }
      imagesToCopy.push({ from: found, to: path.join(IMG_DEST, q.cat, base) })
      const alt = /^\d+(?:x\d+)?$/.test(opt.trim()) ? '' : opt.trim()
      return `![${alt}](q-assets/${q.cat}/${encodeURIComponent(base).replace(/%20/g, ' ')})`
    })
    // 带尺寸的标准写法 ![](x.png|300) 丢掉宽度
    q.body = q.body.replace(MD_IMG_SIZE, '![')
  }

  // ---------- 4. 写文件 ----------
  const outFiles = []
  for (const q of questions) {
    const fm = [
      '---',
      `title: "${q.title.replace(/"/g, "'")}"`,
      `difficulty: ${q.difficulty}`,
      `tags: [${q.tags.join(', ')}]`,
      `order: ${q.order}`,
      '---',
      '',
    ].join('\n')
    const out = path.join(DEST, q.cat, `${q.slug}.md`)
    outFiles.push(out)
    if (DRY) {
      console.log(`[dry] ${path.relative(ROOT, out)}  <- ${q.srcFile}`)
      continue
    }
    await mkdir(path.dirname(out), { recursive: true })
    await writeFile(out, fm + '\n' + q.body + '\n', 'utf8')
  }

  // ---------- 5. categories.json：只增不删 ----------
  const catFile = path.join(DEST, 'categories.json')
  let existing = []
  if (existsSync(catFile)) {
    try {
      existing = JSON.parse((await readFile(catFile, 'utf8')).replace(/^\uFEFF/, ''))
    } catch {
      console.warn('[warn] categories.json 解析失败，按空列表重建（原文件保留为 .bak）')
      if (!DRY) await copyFile(catFile, catFile + '.bak')
    }
  }

  const merged = [...existing]
  for (const c of catMeta) {
    const hit = merged.find((x) => x.id === c.id)
    if (hit) {
      Object.assign(hit, c.explicit)
    } else {
      merged.push({ id: c.id, title: c.title, desc: c.desc, icon: c.icon, color: c.color })
    }
  }
  if (!DRY) await writeFile(catFile, JSON.stringify(merged, null, 2) + '\n', 'utf8')

  // ---------- 6. 清理上一轮写过、这一轮没了的文件 ----------
  let manifest = { files: [], images: [] }
  if (existsSync(MANIFEST)) {
    try {
      manifest = JSON.parse(await readFile(MANIFEST, 'utf8'))
    } catch {
      /* 坏掉了就当空的 */
    }
  }
  const nowFiles = new Set(outFiles.map((f) => path.resolve(f)))
  const removed = (manifest.files || []).filter((f) => !nowFiles.has(path.resolve(f)))
  if (!DRY) {
    for (const f of removed) await rm(f, { force: true })
  }

  for (const img of imagesToCopy) {
    if (DRY) continue
    await mkdir(path.dirname(img.to), { recursive: true })
    await copyFile(img.from, img.to)
  }

  if (!DRY) {
    await writeFile(
      MANIFEST,
      JSON.stringify(
        { files: outFiles.map((f) => path.relative(ROOT, f).split(path.sep).join('/')), images: [] },
        null,
        2
      ) + '\n',
      'utf8'
    )
  }

  // ---------- 7. 报告 ----------
  console.log(`源：${SRC}`)
  console.log(`同步 ${questions.length} 道题 / ${catMeta.length} 个分类${DRY ? '（dry-run，未写盘）' : ''}`)
  for (const c of catMeta) {
    const n = questions.filter((q) => q.cat === c.id).length
    console.log(`  - ${c.title}（${c.id}）：${n} 题`)
  }
  if (imagesToCopy.length) console.log(`  图片 ${imagesToCopy.length} 张 -> public/q-assets/`)
  if (removed.length) console.log(`  删除 ${removed.length} 个源里已不存在的文件`)
  if (!questions.length) console.log('  （题库是空的，先往 题库/<分类>/ 里丢 md）')
}

main().catch((e) => {
  console.error('同步失败：', e.message)
  process.exit(1)
})
