// Google Sheet used as the site's CMS. Shared by the site (src/lib/sheets.js) and by
// the build script (scripts/snapshot-sheet.js).
//
// Set the spreadsheet id and API key in .env.local (or as GitHub repository
// variables, see README):
//   VITE_SHEET_ID=1AbC...        (the long id in the sheet's address)
//   VITE_SHEETS_API_KEY=AIza...  (a Google Sheets API key)
// Without them the site uses public/sheet-seed.json, a copy of the content of the
// previous labex-ceba.fr website.

// Tab names in the spreadsheet. The first row of each tab holds the column names
// below; extra columns are ignored, the order does not matter.
export const SHEET_TABS = {
  news: 'News'
}

export const SHEET_COLUMNS = {
  // date: YYYY-MM-DD · lang: fr or en · slug: short id used in the address
  // (news.html?id=<slug>), letters, digits and hyphens · body_html: full text of
  // the article (HTML, optional; otherwise the summary and a link to url are shown)
  // title_pt: Portuguese title (optional) · pair: slug of the same article in the
  // other language (optional; the language buttons then switch to it)
  news: ['date', 'lang', 'slug', 'title', 'title_pt', 'pair', 'summary', 'image_url', 'url', 'body_html'],
}

export function sheetSettings(env) {
  return {
    spreadsheetId: env.VITE_SHEET_ID || '',
    apiKey: env.VITE_SHEETS_API_KEY || ''
  }
}

// Publications list: read at page load from this Google Sheet (it must be shared as
// "Anyone with the link can view"). Columns used, by their header in row 1: title, authors,
// journal, year, DOI, and one 0/1 column per team (amap, biogeco, LC2S, ecofog, crbe, Silva,
// Tbip, icsn, ipg, isem, leeisa, mivegec). Other columns are ignored.
// Override with VITE_PUBS_SHEET_ID / VITE_PUBS_GID if the list moves to another sheet.
export const PUBLICATIONS_SHEET = {
  id: '10PlndugPRoqs72VPCKkbzHyd0ui_Gl-G',
  gid: '166379662',
  // only these columns are downloaded (letters of the ALL tab)
  query: 'select A,B,C,D,G,H,I,J,K,L,M,N,O,P,Q,R,U'
}

// PhD students list (Training page): read at page load from the "Personnel timeline" tab of
// the same spreadsheet. Only name, status, first/last year and units are downloaded.
// Rows count as PhD students when "Statut 2012–2023" or "Catégorie ANR" is "doctorant".
// Override with VITE_PHD_SHEET_ID / VITE_PHD_GID (the tab's gid) if needed.
export const PHD_SHEET = {
  id: '10PlndugPRoqs72VPCKkbzHyd0ui_Gl-G',
  sheet: 'Personnel timeline',
  gid: '',
  // A Nom, B Prénom, D Statut 2012–2023, G Catégorie ANR, V Première année, W Dernière année, Y Unités (toutes)
  query: "select A,B,D,G,V,W,Y where D='doctorant' or G='doctorant'"
}
