import categoriesJson from '../content/categories.json'
import { parseFrontmatter } from './frontmatter'
import { renderMarkdown } from './markdown'

// content/<分类>/<文件名>.md —— 一个 md 就是一道题
const files = import.meta.glob('/content/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export const questions = Object.entries(files)
  .map(([path, raw]) => {
    const m = /^\/content\/([^/]+)\/(.+)\.md$/.exec(path)
    if (!m) return null
    const [, category, slug] = m
    const { data, body } = parseFrontmatter(raw)
    const { html, toc } = renderMarkdown(body)
    return {
      id: `${category}/${slug}`,
      category,
      slug,
      title: data.title || slug,
      difficulty: data.difficulty || '中等',
      tags: Array.isArray(data.tags) ? data.tags : [],
      order: Number(data.order) || 0,
      html,
      toc,
    }
  })
  .filter(Boolean)
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'zh'))

// 分类内的题号：按 order 排完再数，筛选时也不会错位
const counters = {}
for (const q of questions) {
  counters[q.category] = (counters[q.category] || 0) + 1
  q.no = counters[q.category]
}

export const categories = categoriesJson.map((c) => ({
  ...c,
  count: questions.filter((q) => q.category === c.id).length,
}))

export const total = questions.length

export function categoryById(id) {
  return categories.find((c) => c.id === id)
}

export function questionsOf(category) {
  return questions.filter((q) => q.category === category)
}

export function questionById(category, slug) {
  return questions.find((q) => q.category === category && q.slug === slug)
}

export function randomQuestion() {
  return questions[Math.floor(Math.random() * questions.length)]
}
