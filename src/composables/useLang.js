import { ref, computed, watch } from 'vue'
import { LABELS } from '../i18n.js'

export const LANGS = ['fr', 'en', 'pt']

// Language: ?lang=fr|en|pt in the address, else the last choice, else the browser's
function initial() {
  const q = new URLSearchParams(location.search).get('lang')
  if (LANGS.includes(q)) return q
  try {
    const s = localStorage.getItem('ceba-lang')
    if (LANGS.includes(s)) return s
  } catch { /* storage unavailable */ }
  const n = (navigator.language || 'fr').toLowerCase()
  return n.startsWith('fr') ? 'fr' : n.startsWith('pt') ? 'pt' : 'en'
}

export const lang = ref(initial())
export const t = computed(() => LABELS[lang.value])
// News exist in French and English only: the Portuguese site shows the English ones
export const newsLang = computed(() => (lang.value === 'pt' ? 'en' : lang.value))
// Index of a language in [fr, en, pt] tuples
export const li = computed(() => LANGS.indexOf(lang.value))

watch(lang, (l) => {
  document.documentElement.lang = l === 'pt' ? 'pt-BR' : l
  try { localStorage.setItem('ceba-lang', l) } catch { /* ignore */ }
  const u = new URL(location.href)
  if (u.searchParams.has('lang')) { u.searchParams.set('lang', l); history.replaceState(null, '', u) }
}, { immediate: true })

export const fdate = (d, l = lang.value) => {
  const [y, m, dd] = d.split('-').map(Number)
  return new Date(y, m - 1, dd).toLocaleDateString(({ fr: 'fr-FR', en: 'en-GB', pt: 'pt-BR' })[l] || 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
