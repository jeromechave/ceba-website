// Saves the Google Sheet's content in public/sheet-snapshot.json before each build.
// The published site uses it only if Google Sheets cannot be reached.
// Without VITE_SHEET_ID / VITE_SHEETS_API_KEY (in .env.local or the environment)
// it does nothing and the site keeps using public/sheet-seed.json.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { SHEET_TABS, sheetSettings } from '../src/sheet-layout.js'

const env = { ...process.env }
if (existsSync('.env.local')) {
  for (const line of readFileSync('.env.local', 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m && !(m[1] in env)) env[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
}
const { spreadsheetId, apiKey } = sheetSettings(env)
if (!spreadsheetId || !apiKey) {
  console.log('snapshot-sheet: no sheet configured, the site uses public/sheet-seed.json')
  process.exit(0)
}

const headers = { Referer: env.VITE_SITE_URL || 'https://www.labex-ceba.fr/' }
try {
  const tabs = {}
  for (const name of Object.values(SHEET_TABS)) {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(name)}?key=${apiKey}`
    const res = await fetch(url, { headers })
    if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`)
    const [head = [], ...rows] = (await res.json()).values || []
    tabs[name] = rows
      .filter((r) => r.some((c) => String(c ?? '').trim()))
      .map((r) => Object.fromEntries(head.map((h, i) => [String(h).trim(), String(r[i] ?? '').trim()])))
  }
  writeFileSync('public/sheet-snapshot.json', JSON.stringify({ savedAt: new Date().toISOString().slice(0, 10), tabs }))
  console.log('snapshot-sheet: saved public/sheet-snapshot.json')
} catch (e) {
  console.warn('snapshot-sheet: could not read the sheet, keeping the previous copy:', e.message)
}
