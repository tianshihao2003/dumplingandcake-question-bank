// 加题时最容易漏字段、写错分类，跑一次 npm run check 就能发现
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseFrontmatter } from '../src/frontmatter.js'

const ROOT = 'content'
const DIFFS = ['简单', '中等', '困难']

const categories = JSON.parse(readFileSync(join(ROOT, 'categories.json'), 'utf8'))
const ids = new Set(categories.map((c) => c.id))

const errors = []
let count = 0

for (const dir of readdirSync(ROOT, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue
  if (!ids.has(dir.name)) errors.push(`未知分类目录：content/${dir.name}/（需要在 categories.json 里注册）`)

  for (const f of readdirSync(join(ROOT, dir.name))) {
    if (!f.endsWith('.md')) continue
    const file = `content/${dir.name}/${f}`
    count++
    const { data, body } = parseFrontmatter(readFileSync(join(ROOT, dir.name, f), 'utf8'))

    if (!data.title) errors.push(`${file}: 缺 title`)
    if (!DIFFS.includes(data.difficulty)) errors.push(`${file}: difficulty 必须是 ${DIFFS.join('/')}，现在是 "${data.difficulty}"`)
    if (!Array.isArray(data.tags) || !data.tags.length) errors.push(`${file}: tags 要写成 [标签1, 标签2]`)
    if (!body.trim()) errors.push(`${file}: 正文是空的`)
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} 个问题：\n` + errors.map((e) => '  - ' + e).join('\n'))
  process.exit(1)
}
console.log(`✓ ${count} 道题，${categories.length} 个分类，字段都正常`)
