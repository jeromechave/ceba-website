// Bundles the article texts (articles/<slug>.html) into one file per year
// (public/articles/<year>.json = { slug: html }), so the site serves ~15 files
// instead of hundreds. The year comes from the news list (public/sheet-seed.json).
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync } from 'node:fs'

const seed = JSON.parse(readFileSync('public/sheet-seed.json', 'utf8'))
const year = Object.fromEntries((seed.tabs.News || []).map((n) => [n.slug, String(n.date || '').slice(0, 4)]))
const out = {}
for (const f of readdirSync('articles').filter((f) => f.endsWith('.html'))) {
  const slug = f.slice(0, -5)
  const y = /^\d{4}$/.test(year[slug] || '') ? year[slug] : 'other'
  ;(out[y] ||= {})[slug] = readFileSync(`articles/${f}`, 'utf8')
}
if (existsSync('public/articles')) rmSync('public/articles', { recursive: true })
mkdirSync('public/articles')
for (const [y, items] of Object.entries(out)) writeFileSync(`public/articles/${y}.json`, JSON.stringify(items))
console.log(`articles: ${Object.values(out).reduce((n, o) => n + Object.keys(o).length, 0)} texts in ${Object.keys(out).length} files`)
