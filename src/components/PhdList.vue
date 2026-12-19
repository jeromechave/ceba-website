<script setup>
import { computed } from 'vue'
import { t } from '@/composables/useLang.js'
import { usePhdStudents } from '@/lib/sheets.js'

const phd = usePhdStudents()
const years = computed(() => [...new Set(phd.list.map((p) => p.y0))].sort((a, b) => b - a))
const minYear = computed(() => Math.min(...years.value))
const span = (p) => (p.y1 && p.y1 !== p.y0 ? `${p.y0}–${p.y1}` : String(p.y0))
</script>

<template>
  <div class="prose">
    <h2 id="phd">{{ t.phdTitle }}</h2>
    <p v-if="phd.loading" class="loading">{{ t.loading }}</p>
    <p v-else-if="phd.error" class="callout">{{ t.phdError }}</p>
    <template v-else>
      <p>{{ t.phdIntro(phd.list.length, minYear) }}</p>
      <div class="phd">
        <section v-for="y in years" :key="y" class="phd-year">
          <h3><span class="vh">{{ t.phdStart }} </span>{{ y }}<template v-if="y === minYear"> {{ t.phdOrBefore }}</template></h3>
          <ul>
            <li v-for="p in phd.list.filter((x) => x.y0 === y)" :key="p.last + p.first + y">
              <b>{{ p.first }} {{ p.last }}</b> <span class="pm">{{ [p.units, span(p)].filter(Boolean).join(' · ') }}</span>
            </li>
          </ul>
        </section>
      </div>
      <p class="note">{{ t.phdSource }}</p>
    </template>
  </div>
</template>
