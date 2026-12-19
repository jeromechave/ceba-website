<script setup>
import { currentPage } from '@/site.js'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import HomePage from '@/pages/HomePage.vue'
import NewsPage from '@/pages/NewsPage.vue'
import SectionPage from '@/pages/SectionPage.vue'

// Home and News have their own layout; every other page is a column of sections
const special = { index: HomePage, news: NewsPage }
const Page = special[currentPage] || SectionPage
</script>

<template>
  <SiteHeader />
  <main><component :is="Page" /></main>
  <SiteFooter />
</template>
