<script setup>
import { lang, t, fdate } from '@/composables/useLang.js'
import { OPEN_CALLS } from '@/calls.js'
import { pageUrl } from '@/site.js'
</script>

<template>
  <aside class="calls">
    <h3>{{ t.calls }}</h3>
    <ul v-if="OPEN_CALLS.length">
      <li v-for="c in OPEN_CALLS" :key="c.url">
        <a :href="c.url">{{ c[lang] || c.en }}</a>
        <span v-if="c.deadline"> · {{ t.callsDeadline }} : {{ fdate(c.deadline) }}</span>
      </li>
    </ul>
    <p v-else>{{ t.callsNone }}</p>
    <a class="more" :href="pageUrl('research', 'annuels')">{{ t.callsSee }}</a>
  </aside>
</template>
