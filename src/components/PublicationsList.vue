<script setup>
import { ref, computed } from 'vue'
import { t } from '@/composables/useLang.js'
import { usePublications } from '@/lib/sheets.js'
import { UNITS } from '@/i18n.js'

const pubs = usePublications()
const q = ref('')
const year = ref('')
const team = ref('')
const shown = ref(20)
const more = () => { shown.value = 20 }

const unitName = Object.fromEntries(UNITS.map(([id, name]) => [id, name]))
const teams = computed(() => UNITS.filter(([id]) => pubs.list.some((p) => p.teams.includes(id))))
const years = computed(() => [...new Set(pubs.list.map((p) => p.year))].sort().reverse())

const list = computed(() => {
  const words = q.value.toLowerCase().split(/\s+/).filter(Boolean)
  return pubs.list.filter((p) => (!year.value || p.year === year.value) && (!team.value || p.teams.includes(team.value)) &&
    (!words.length || words.every((w) => (p.title + ' ' + p.authors + ' ' + p.journal).toLowerCase().includes(w))))
})

function authors(a) {
  const l = a.split(';').map((s) => s.trim()).filter(Boolean)
  return l.length > 8 ? l.slice(0, 6).join('; ') + '; ' + t.value.pubEtAl(l.length) : l.join('; ')
}
</script>

<template>
  <div class="prose pubsec">
    <p class="note">{{ t.pubNote }}</p>
    <p v-if="pubs.loading" class="loading">{{ t.loading }}</p>
    <p v-else-if="pubs.error" class="callout">{{ t.pubError }}</p>
    <template v-else>
      <div class="tools">
        <input v-model="q" type="search" :placeholder="t.search" :aria-label="t.search" @input="more">
        <select v-model="year" :aria-label="t.years" @change="more"><option value="">{{ t.years }}</option><option v-for="y in years" :key="y">{{ y }}</option></select>
        <select v-model="team" :aria-label="t.pubTeams" @change="more"><option value="">{{ t.pubTeams }}</option><option v-for="[id, name] in teams" :key="id" :value="id">{{ name }}</option></select>
      </div>
      <div class="count">{{ t.results(list.length) }}</div>
      <ol class="publist">
        <li v-for="p in list.slice(0, shown)" :key="p.year + p.title">
          <span class="py">{{ p.year }}</span>
          <div>
            <a v-if="p.url" :href="p.url" target="_blank" rel="noopener" class="pt">{{ p.title }}</a><b v-else class="pt">{{ p.title }}</b>
            <div class="pa">{{ authors(p.authors) }}</div>
            <div v-if="p.journal" class="pm"><em>{{ p.journal }}</em></div>
            <div v-if="p.teams.length" class="chips">
              <span v-for="id in p.teams" :key="id" class="tm" @click="team = id; more()">{{ unitName[id] || id }}</span>
            </div>
          </div>
        </li>
      </ol>
      <button v-if="list.length > shown" class="btn loadmore" @click="shown += 30">{{ t.more }}</button>
    </template>
  </div>
</template>
