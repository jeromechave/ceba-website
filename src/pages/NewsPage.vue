<script setup>
// news.html: the list of news; news.html?id=<slug>: one article
import { ref, computed, watchEffect } from 'vue'
import { t, fdate, newsLang } from '@/composables/useLang.js'
import { useSheet } from '@/lib/sheets.js'
import { pageUrl } from '@/site.js'
import NewsCard from '@/components/NewsCard.vue'
import CallsBox from '@/components/CallsBox.vue'

const sheet = useSheet()
const id = new URLSearchParams(location.search).get('id')
// an article opened in another language switches to its translation, when there is one:
// versions are linked by their pair column (fr ↔ en, pt → en), followed in both directions
function versions(slug) {
  const seen = new Set([slug])
  const todo = [slug]
  while (todo.length) {
    const s = todo.pop()
    for (const n of sheet.news) {
      const next = n.slug === s ? n.pair : n.pair === s ? n.slug : ''
      if (next && !seen.has(next)) { seen.add(next); todo.push(next) }
    }
  }
  return sheet.news.filter((n) => seen.has(n.slug))
}
const item = computed(() => {
  if (!id) return null
  const it = sheet.news.find((n) => n.slug === id)
  if (!it || it.lang === newsLang.value) return it
  return versions(it.slug).find((n) => n.lang === newsLang.value) || it
})
watchEffect(() => {
  const it = item.value
  const u = new URL(location.href)
  if (it && it.slug !== u.searchParams.get('id')) { u.searchParams.set('id', it.slug); history.replaceState(null, '', u) }
})
const title = (n) => n.title

// Full text: a body_html cell in the Google Sheet wins; otherwise articles/<slug>.html,
// served bundled by year as public/articles/<year>.json (see scripts/bundle-articles.js)
const fileBody = ref('')
const bodyLoading = ref(false)
watchEffect(async () => {
  const it = item.value
  if (!it || it.body_html || !/^[\w-]+$/.test(it.slug)) return
  bodyLoading.value = true
  try {
    const y = /^\d{4}/.test(it.date) ? it.date.slice(0, 4) : 'other'
    // no-cache: the browser checks for a newer copy (a quick 304 when unchanged), so a
    // cached file from before an update never hides newly added articles
    const r = await fetch(`articles/${y}.json`, { cache: 'no-cache' })
    fileBody.value = r.ok ? ((await r.json())[it.slug] || '') : ''
  } catch { fileBody.value = '' }
  bodyLoading.value = false
})
const body = computed(() => (item.value && item.value.body_html) || fileBody.value)
// the header picture is shown only for articles that have no pictures of their own
const opensWithImage = computed(() => /<img\b/i.test(body.value))

const q = ref('')
const year = ref('')
const shown = ref(24)
const years = computed(() => [...new Set(sheet.news.map((n) => n.date.slice(0, 4)))])
const list = computed(() => {
  const s = q.value.toLowerCase()
  return sheet.news.filter((n) =>
    n.lang === newsLang.value &&
    (!year.value || n.date.startsWith(year.value)) &&
    (!s || (n.title + ' ' + n.summary).toLowerCase().includes(s)))
})
const reset = () => { shown.value = 24 }

watchEffect(() => { document.title = `${item.value ? title(item.value) : t.value.news} – LabEx CEBA` })
</script>

<template>
  <template v-if="id">
    <section class="pagehead"><div class="wrap">
      <div class="crumbs"><a :href="pageUrl('news')">{{ t.news }}</a></div>
      <h1>{{ item ? title(item) : t.news }}</h1>
      <div v-if="item" class="meta" style="color:#fde9dd;margin-top:14px">
        <span>{{ fdate(item.date) }}</span><span v-if="item.lang !== newsLang" class="tag" :class="item.lang">{{ item.lang.toUpperCase() }}</span>
      </div>
    </div></section>
    <div class="wrap sections"><div class="prose">
      <p v-if="sheet.loading" class="loading">{{ t.loading }}</p>
      <p v-else-if="!item" class="callout">{{ t.notFound }}</p>
      <div v-else class="article">
        <img v-if="item.image_url && !opensWithImage" class="article-img" :src="item.image_url" alt="">
        <div v-else-if="!item.image_url && !body && !bodyLoading" class="ph ph-wide" :data-ph="t.articlePh"></div>
        <p v-if="bodyLoading" class="loading">{{ t.loading }}</p>
        <!-- article text: from public/articles/ or from the Google Sheet (only trusted editors should have write access) -->
        <div v-else-if="body" class="article-body" v-html="body"></div>
        <template v-else>
          <p v-if="item.summary" class="lead">{{ item.summary }}…</p>
          <aside v-if="item.url" class="callout">{{ t.origNote }}</aside>
        </template>
        <p style="margin-top:30px;display:flex;gap:12px;flex-wrap:wrap">
          <a class="btn alt" :href="pageUrl('news')">{{ t.back }}</a>
          <a v-if="item.url && !body && !bodyLoading" class="btn" :href="item.url" target="_blank" rel="noopener">{{ t.orig }}</a>
        </p>
      </div>
    </div></div>
  </template>

  <template v-else>
  <section class="pagehead"><div class="wrap"><h1>{{ t.news }}</h1></div></section>
  <div class="wrap sections">
    <CallsBox />
    <div class="tools">
      <input v-model="q" type="search" :placeholder="t.search" :aria-label="t.search" @input="reset">
      <select v-model="year" :aria-label="t.years" @change="reset">
        <option value="">{{ t.years }}</option><option v-for="y in years" :key="y">{{ y }}</option>
      </select>
    </div>
    <p v-if="sheet.loading" class="loading">{{ t.loading }}</p>
    <p v-else-if="sheet.error" class="callout">{{ t.error }}</p>
    <template v-else>
      <div class="count">{{ t.results(list.length) }}</div>
      <div class="grid3"><NewsCard v-for="n in list.slice(0, shown)" :key="n.slug" :item="n" /></div>
      <button v-if="list.length > shown" class="btn loadmore" @click="shown += 24">{{ t.more }}</button>
    </template>
  </div>
  </template>
</template>
