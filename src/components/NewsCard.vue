<script setup>
import { fdate, lang } from '@/composables/useLang.js'
defineProps({ item: Object })
</script>

<template>
  <a class="ncard" :href="`news.html?id=${item.slug}`">
    <img v-if="item.image_url" :src="item.image_url" alt="" loading="lazy">
    <div v-else class="ph" data-ph=""></div>
    <div class="t">
      <div class="meta"><span>{{ fdate(item.date) }}</span><span class="tag" :class="item.lang">{{ item.lang.toUpperCase() }}</span></div>
      <h3>{{ (lang === 'pt' && item.title_pt) || item.title }}</h3>
      <p v-if="item.summary">{{ item.summary }}</p>
    </div>
  </a>
</template>
