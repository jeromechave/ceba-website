// The site has few pages, as on ai4forest.eu: each menu entry is one page, and a page
// is a column of sections. A section's text is in src/content/<lang>/<section>.html;
// sections marked with a component (publications) are drawn by Vue.
export const PAGES = [
  { id: 'index' },
  { id: 'about', sections: ['presentation', 'governance', 'teams', 'society', 'resources'] },
  { id: 'research', sections: ['science', 'projects', 'infrastructures', 'publications'] },
  { id: 'training', sections: ['theses', 'thematic-schools'] },
  { id: 'news' },
  { id: 'contact', sections: ['contact'] },
  { id: 'legal', sections: ['legal'] }
]
// Main menu, left to right. Legal notice is in the footer.
export const MENU = ['index', 'about', 'research', 'training', 'news', 'contact']

export const pageUrl = (id, hash = '') => `${id}.html${hash ? '#' + hash : ''}`
export const currentPage = document.getElementById('app')?.dataset.page || 'index'
export const pageDef = (id) => PAGES.find((p) => p.id === id)

export const SOCIAL = [
  ['Instagram', 'IG', 'https://www.instagram.com/cebalabex/'],
  ['X / Twitter', 'X', 'https://twitter.com/CebaLabex'],
  ['YouTube', 'YT', 'https://www.youtube.com/channel/UCWDYFBfnNJIu5ChtAMrkwlA']
]

// Texts: src/content/<lang>/<id>.html, first line <!--title: ...-->
const files = import.meta.glob('./content/*/*.html', { query: '?raw', import: 'default', eager: true })
export function pageContent(id, lang) {
  const raw = files[`./content/${lang}/${id}.html`]
  if (raw == null) return null
  const m = raw.match(/^<!--title: (.*?)-->\n?/)
  return { title: m ? m[1].replace(/&amp;/g, '&') : id, html: m ? raw.slice(m[0].length) : raw }
}

// Inside a section, the text's own headings move one level down (h2 → h3, h3 → h4)
export const demote = (html) => html.replace(/<(\/?)h3\b/g, '<$1h4').replace(/<(\/?)h2\b/g, '<$1h3')
