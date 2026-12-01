import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({ html: true, linkify: true })

export function slugify(s) {
  return String(s)
    .trim()
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// 给标题加 id，并顺手收集 h2/h3 作为右侧目录
md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
  const level = Number(tokens[idx].tag.slice(1))
  const text = tokens[idx + 1]?.content ?? ''
  const id = slugify(text)
  tokens[idx].attrSet('id', id)
  if ((level === 2 || level === 3) && env.toc) {
    env.toc.push({ level, text, id })
  }
  return self.renderToken(tokens, idx, options)
}

export function renderMarkdown(body) {
  const env = { toc: [] }
  const html = md.render(body, env)
  return { html, toc: env.toc }
}
