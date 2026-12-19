<script setup>
// A page made of sections (About, Research, Training, Contact, Legal notice).
// A bar under the title links to each section; it stays visible while scrolling.
import { computed, onMounted, watchEffect } from 'vue'
import { lang, t } from '@/composables/useLang.js'
import { pageDef, pageContent, currentPage, demote } from '@/site.js'
import PublicationsList from '@/components/PublicationsList.vue'
import PhdList from '@/components/PhdList.vue'

const widgets = { publications: PublicationsList, theses: PhdList }
const def = pageDef(currentPage)
const single = def.sections.length === 1

const sections = computed(() => def.sections.map((id) => {
  const own = pageContent(id, lang.value)
  const c = own || (lang.value === 'pt' && pageContent(id, 'en')) || pageContent(id, 'fr')
  return { id, title: t.value[id] || c?.title || id, html: c ? (single ? c.html : demote(c.html)) : '', fallback: c && !own }
}))
const title = computed(() => (single ? sections.value[0].title : t.value[currentPage]))

watchEffect(() => { document.title = `${title.value} – LabEx CEBA` })
onMounted(() => { if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView() })
</script>

<template>
  <section class="pagehead"><div class="wrap"><h1>{{ title }}</h1></div></section>
  <nav v-if="!single" class="secbar" :aria-label="title">
    <div class="wrap scroll"><a v-for="s in sections" :key="s.id" :href="'#' + s.id">{{ s.title }}</a></div>
  </nav>
  <div class="wrap sections">
    <section v-for="s in sections" :id="s.id" :key="s.id" class="psec">
      <h2 v-if="!single">{{ s.title }}</h2>
      <aside v-if="s.fallback" class="callout">{{ t.fallback }}</aside>
      <div v-if="s.html" class="prose" v-html="s.html"></div>
      <component :is="widgets[s.id]" v-if="widgets[s.id]" />
    </section>
  </div>
</template>
