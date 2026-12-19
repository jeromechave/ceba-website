import { reactive } from 'vue'
import { SHEET_TABS, sheetSettings, PUBLICATIONS_SHEET, PHD_SHEET } from '../sheet-layout.js'

const { spreadsheetId, apiKey } = sheetSettings(import.meta.env)
const BASE = import.meta.env.BASE_URL

// Turns a tab's rows (first row = column names) into objects
export function rowsToObjects(values = []) {
  const [head = [], ...rows] = values
  const keys = head.map((h) => String(h).trim())
  return rows
    .filter((r) => r.some((c) => String(c ?? '').trim()))
    .map((r) => Object.fromEntries(keys.map((k, i) => [k, String(r[i] ?? '').trim()])))
}

async function fromGoogle() {
  const tabs = {}
  for (const name of Object.values(SHEET_TABS)) {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(name)}?key=${apiKey}`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Google Sheets: ${name} (${res.status})`)
    tabs[name] = rowsToObjects((await res.json()).values)
  }
  return { tabs, source: 'Google Sheet' }
}

async function fromFile(file) {
  const res = await fetch(BASE + file, { cache: 'no-cache' }) // always check for a newer copy
  if (!res.ok) throw new Error(`${file} (${res.status})`)
  const data = await res.json()
  return { tabs: data.tabs, source: `${file} (${data.savedAt})` }
}

// Live sheet first; then the copy saved at the last build; then the seed content.
async function load() {
  const tries = spreadsheetId && apiKey ? [fromGoogle, () => fromFile('sheet-snapshot.json')] : []
  tries.push(() => fromFile('sheet-seed.json'))
  let last
  for (const t of tries) {
    try {
      const r = await t()
      if (r.source !== 'Google Sheet') console.info('CEBA: content loaded from', r.source)
      return r
    } catch (e) {
      last = e
      console.warn('CEBA:', e.message)
    }
  }
  throw last
}

const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d)
const byDate = (a, b) => b.date.localeCompare(a.date)
// full web addresses, or pictures shipped with the site (img/…)
const safeUrl = (u) => (/^https?:\/\//i.test(u) || /^img\/[\w.-]+$/.test(u) ? u : u ? 'https://' + u : '')

function normalise({ tabs, source }) {
  const T = (k) => tabs[SHEET_TABS[k]] || []
  return {
    source,
    news: T('news')
      .filter((n) => isDate(n.date) && n.title && n.slug)
      .map((n) => ({ ...n, lang: ['en', 'pt'].includes(n.lang) ? n.lang : 'fr', url: safeUrl(n.url), image_url: safeUrl(n.image_url) }))
      .sort(byDate)
  }
}

// Publications: year (or date), title, authors, journal, doi or url, teams, theme, aap, cites
export function normalisePubs(rows = []) {
  return rows
    .map((p) => ({ ...p, year: String(p.year || p.date || '').slice(0, 4) }))
    .filter((p) => /^\d{4}$/.test(p.year) && p.title)
    .map((p) => ({
      ...p,
      teams: String(p.teams || '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean),
      cites: Number(p.cites) || 0,
      aap: String(p.aap) === '1',
      url: p.doi ? 'https://doi.org/' + String(p.doi).replace(/^https?:\/\/(dx\.)?doi\.org\//i, '') : safeUrl(p.url || '')
    }))
    .sort((a, b) => b.year.localeCompare(a.year) || a.title.localeCompare(b.title))
}

const state = reactive({ loading: true, error: '', source: '', news: [] })
let started = false

// Shared, loaded once per page
export function useSheet() {
  if (!started) {
    started = true
    load()
      .then((d) => Object.assign(state, normalise(d)))
      .catch((e) => { state.error = e.message })
      .finally(() => { state.loading = false })
  }
  return state
}

// Minimal CSV parser (quoted fields, doubled quotes, newlines inside quotes)
export function parseCsv(text) {
  const rows = []; let row = []; let f = ''; let q = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++ } else q = false } else f += c
    } else if (c === '"') q = true
    else if (c === ',') { row.push(f); f = '' }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = '' }
    else f += c
  }
  if (f || row.length) { row.push(f); rows.push(row) }
  return rows
}

const TEAM_COLS = ['amap', 'biogeco', 'crbe', 'ecofog', 'icsn', 'ipg', 'isem', 'lc2s', 'leeisa', 'mivegec', 'silva', 'tbip']

// Rows of the publications spreadsheet (headers as in tab ALL) -> list used by the site
function fromPublicationsTab(values) {
  return normalisePubs(rowsToObjects(values).map((r) => {
    const k = Object.fromEntries(Object.entries(r).map(([h, v]) => [h.toLowerCase(), v]))
    return {
      year: String(k.year || '').replace(/\.0$/, ''),
      title: k.title, authors: k.authors || '', journal: k.journal || '', doi: k.doi || '',
      teams: TEAM_COLS.filter((t) => ['1', '1.0', 'true'].includes(String(k[t] || '').toLowerCase())).join(',')
    }
  }))
}

const pubs = reactive({ loading: true, error: '', list: [] })
let pubsStarted = false
export function usePublications() {
  if (!pubsStarted) {
    pubsStarted = true
    const id = import.meta.env.VITE_PUBS_SHEET_ID || PUBLICATIONS_SHEET.id
    const gid = import.meta.env.VITE_PUBS_GID || PUBLICATIONS_SHEET.gid
    const url = (tq) => `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&headers=1&gid=${gid}` + (tq ? '&tq=' + encodeURIComponent(tq) : '')
    const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error('Google Sheet (' + r.status + ')'); return r.text() }
    get(url(PUBLICATIONS_SHEET.query))
      .catch(() => get(url('')))
      .then((text) => {
        const list = fromPublicationsTab(parseCsv(text))
        if (!list.length) throw new Error('Google Sheet: no publications found')
        pubs.list = list
      })
      .catch((e) => { pubs.error = e.message })
      .finally(() => { pubs.loading = false })
  }
  return pubs
}

// PhD students, from the Personnel timeline tab
const fold = (x) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
const UNIT_NAMES = { ecofog: 'EcoFoG', biogeco: 'BioGeCo' }
export function normalisePhd(values) {
  const rows = rowsToObjects(values).map((r) => Object.fromEntries(Object.entries(r).map(([h, v]) => [fold(h), String(v ?? '').trim()])))
  const yr = (v) => parseInt(String(v).replace(/\.0$/, ''), 10) || 0
  return rows
    .filter((r) => r.nom && (fold(r['statut 2012–2023']) === 'doctorant' || fold(r['categorie anr']) === 'doctorant'))
    .map((r) => ({
      first: r.prenom || '', last: r.nom,
      y0: yr(r['premiere annee']), y1: yr(r['derniere annee']),
      units: (r['unites (toutes)'] || '').split(';').map((u) => u.trim()).filter(Boolean).map((u) => UNIT_NAMES[u.toLowerCase()] || u).join(', ')
    }))
    .filter((p) => p.y0)
    .sort((a, b) => b.y0 - a.y0 || fold(a.last).localeCompare(fold(b.last)) || fold(a.first).localeCompare(fold(b.first)))
}

const phd = reactive({ loading: true, error: '', list: [] })
let phdStarted = false
export function usePhdStudents() {
  if (!phdStarted) {
    phdStarted = true
    const id = import.meta.env.VITE_PHD_SHEET_ID || PHD_SHEET.id
    const gid = import.meta.env.VITE_PHD_GID || PHD_SHEET.gid
    const tab = gid ? `gid=${gid}` : `sheet=${encodeURIComponent(PHD_SHEET.sheet)}`
    const url = (tq) => `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&headers=1&${tab}` + (tq ? '&tq=' + encodeURIComponent(tq) : '')
    const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error('Google Sheet (' + r.status + ')'); return r.text() }
    get(url(PHD_SHEET.query))
      .catch(() => get(url('')))
      .then((text) => {
        const list = normalisePhd(parseCsv(text))
        if (!list.length) throw new Error('Google Sheet: no PhD students found')
        phd.list = list
      })
      .catch((e) => { phd.error = e.message })
      .finally(() => { phd.loading = false })
  }
  return phd
}
