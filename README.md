# LabEx CEBA website

Source of the LabEx CEBA website (Centre d’étude de la biodiversité amazonienne), in
French, English and Brazilian Portuguese. Built with [Vue 3](https://vuejs.org) and [Vite](https://vite.dev):
one HTML file per page, page texts kept as plain HTML files, news articles as one HTML
file each, and the lists that change often (news, publications, PhD students) read from
Google Sheets.

## Running locally

Node 20.19 or later (22 recommended; `nvm use` reads `.nvmrc`).

```
npm install
npm run dev        # http://localhost:5173
```

- `npm run build` builds the site into `dist/` (relative paths: works from any folder,
  e.g. GitHub Pages).
- `npm run build:www` builds for the root of a server (`VITE_BASE=/`), e.g. to upload
  `dist/` to www.labex-ceba.fr.
- `npm run preview` serves the last build at http://localhost:4173/.

## Publishing on GitHub Pages

1. Push this folder to the `main` branch of a GitHub repository.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` builds and publishes the site (`.github/workflows/deploy.yml`).

## Where things are

| What | Where |
| --- | --- |
| Pages and their sections | `src/site.js` (`PAGES`, `MENU`) |
| Section texts | `src/content/fr/`, `src/content/en/`, `src/content/pt/` – one `<section>.html` per language (first line `<!--title: …-->`) |
| Homepage (banner, figures, missions, axes, units, news, partners) | `src/pages/HomePage.vue`, texts in `src/i18n.js` |
| Interface labels, research units, partners, funders | `src/i18n.js` |
| Other pages | `src/pages/SectionPage.vue`; news list and articles `src/pages/NewsPage.vue` |
| Header, footer, news card, calls box, publications, PhD list | `src/components/` |
| Open calls for proposals (box on homepage and News) | `src/calls.js` |
| Styles (white and rust brown) | `src/styles/main.css` |
| News articles | `articles/<slug>.html` |
| News list (date, language, title, picture) | `public/sheet-seed.json`, or the Google Sheet below |
| Pictures | `public/img/` (articles: `public/img/articles/`) |
| Downloadable documents | `public/docs/` |

## Languages

The FR · EN · PT switch in the top bar applies to every page and is remembered by the
browser. A link can force a language with `?lang=fr`, `?lang=en` or `?lang=pt`. On a first
visit the browser’s language is used. Interface labels and page texts exist in all three
languages; when changing a text, change it in all three. News articles exist in all three
languages too, and each language lists only its own news. A page text missing in
Portuguese falls back to English.

## News

Each news item is a row in the News list and a file `articles/<slug>.html`:

- Row: `date` (YYYY-MM-DD), `lang` (fr/en/pt), `slug` (letters, digits, hyphens; the address
  is `news.html?id=<slug>`), `title`, `pair` (slug of the same article in another language:
  French ↔ English, Portuguese → English; the language buttons then switch to it), `summary`, `image_url` (`img/<file>` or a full web
  address), `url` (optional link to an external page), `body_html` (optional: replaces the
  article file).
- File: the article text in plain HTML. `npm run dev` / `npm run build` bundle the files by
  year into `public/articles/<year>.json`.

A translated article starts with `<p class="trnote">Translated from French.</p>` (or
`Traduit de l’anglais.`, `Traduzido do francês.`, `Traduzido do inglês.`). To add a news
item, add one row per language (three rows, linked by `pair`) and one file per row.

The list comes from `public/sheet-seed.json` unless a Google Sheet is configured: create a
sheet with a tab `News`, import `sheet-templates/News.csv`, format the `date` column as
plain text, share it as “Anyone with the link → Viewer”, create a Google Sheets API key,
and set `VITE_SHEET_ID` and `VITE_SHEETS_API_KEY` in `.env.local` (and as GitHub Actions
variables). Each build then saves a copy in `public/sheet-snapshot.json`, used if Google
Sheets cannot be reached. Only trusted editors should have write access, since
`body_html` is shown as HTML.

## Publications and PhD students

Both are read live, when the page opens, from the CEBA data Google Sheet (it must be
shared as “Anyone with the link can view”):

- **Publications** (Research page): tab `ALL`; columns title, authors, journal, year, DOI
  and the 0/1 team columns. Settings: `PUBLICATIONS_SHEET` in `src/sheet-layout.js`, or
  `VITE_PUBS_SHEET_ID` / `VITE_PUBS_GID`.
- **PhD students** (Training page): tab `Personnel timeline`; only Nom, Prénom, status,
  first and last year and units are requested, for rows whose status is “doctorant”.
  Settings: `PHD_SHEET` in `src/sheet-layout.js`, or `VITE_PHD_SHEET_ID` / `VITE_PHD_GID`.

To add a paper or a student, add a row to the sheet. Note that everything in a shared tab
is readable by anyone with the link, not only the columns the site uses: keep staff
details that should stay private in a separate, unshared sheet.

## Pictures and documents

Put pictures in `public/img/` (names with letters, digits and hyphens; WebP, at most about
1600 px wide) and refer to them as `img/<file>`. Partner and team logos are
`public/img/logo-<id>.webp` and `public/img/unit-<id>.webp`, listed in `src/i18n.js`.
Downloadable files go in `public/docs/` and are linked as `docs/<file>`.

## Personal data

The site shows no named person’s email address or phone number (GDPR). Contact goes
through info@labex-ceba.fr. Keep it that way in pages, articles and documents. Videos are
embedded from YouTube, Dailymotion or Vimeo only.
