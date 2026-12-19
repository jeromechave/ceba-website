<script setup>
// The homepage tells the story top to bottom, as on ai4forest.eu: what CEBA does,
// who funds it, its missions, its research axes, its units, the latest news.
import { computed, watchEffect } from 'vue'
import { lang, t, newsLang, li } from '@/composables/useLang.js'
import { useSheet } from '@/lib/sheets.js'
import { pageUrl } from '@/site.js'
import { AXES, UNITS, FUNDERS, PARTNERS } from '@/i18n.js'
// picture shown on each research-axis card (files in public/img)
const AXIS_IMG = {"biodecouverte": "news-ranitomeya.webp", "genetique": "card-genetique.webp", "sante-publique": "news-tiques.webp", "ecosysteme": "infra-lianes.webp", "modeliser": "infra-inselberg.webp", "services": "proj-rekabios.webp"}
import NewsCard from '@/components/NewsCard.vue'
import CallsBox from '@/components/CallsBox.vue'

const sheet = useSheet()
const latest = computed(() => sheet.news.filter((n) => n.lang === newsLang.value).slice(0, 3))
watchEffect(() => { document.title = 'LabEx CEBA – ' + t.value.siteName })
</script>

<template>
  <section class="hero">
    <img class="art" :src="'img/hero.webp'" alt="">
    <div class="veil"></div>
    <div class="wrap">
      <h1 v-html="t.heroTitle"></h1>
      <p>{{ t.heroText }}</p>
      <div class="ctas"><a class="btn" :href="pageUrl('research')">{{ t.heroCta }}</a><a class="btn alt" :href="pageUrl('about', 'teams')">{{ t.heroCta2 }}</a></div>
    </div>
  </section>

  <section class="funders"><div class="wrap"><span>{{ t.supported }}</span><img v-for="f in FUNDERS" :key="f[1]" class="funder" :class="f[1]" :src="`img/${f[1]}.webp`" :alt="f[0]" :title="f[0]"></div></section>

  <section class="band"><div class="wrap"><div v-for="s in t.stats" :key="s[1]"><b>{{ s[0] }}</b><span>{{ s[1] }}</span></div></div></section>

  <section class="sec">
    <div class="wrap">
      <CallsBox />
      <div class="head2"><h2>{{ t.missionsTitle }}</h2><p>{{ t.missionsLead }}</p></div>
      <div class="missions">
        <a v-for="m in t.missions" :key="m.title" class="mission" :href="pageUrl(m.id, m.hash)">
          <h3>{{ m.title }}</h3><p>{{ m.text }}</p>
          <div class="chips"><span v-for="x in m.tags" :key="x">{{ x }}</span></div>
        </a>
      </div>
    </div>
  </section>

  <section class="sec soft">
    <div class="wrap">
      <div class="head2"><h2>{{ t.axesTitle }}</h2><p>{{ t.axesLead }}</p></div>
      <div class="foci">
        <a v-for="(a, i) in AXES" :key="a[0]" :href="pageUrl('research', a[0])">
          <img :src="`img/${AXIS_IMG[a[0]]}`" alt="" loading="lazy">
          <span><small>{{ t.axis }} {{ String(i + 1).padStart(2, '0') }}</small>{{ a[1 + li] }}</span>
        </a>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div class="head2"><h2>{{ t.teamsTitle }}</h2><p>{{ t.teamsLead }}</p></div>
      <div class="units"><a v-for="u in UNITS" :key="u[0]" :href="pageUrl('about', u[0])"><b>{{ u[1] }}</b><span>{{ u[2] }}</span></a></div>
    </div>
  </section>

  <section class="sec soft">
    <div class="wrap">
      <div class="sechead"><h2>{{ t.latest }}</h2><a class="more" :href="pageUrl('news')">{{ t.allNews }}</a></div>
      <p v-if="lang === 'pt'" class="note">{{ t.newsNote }}</p>
      <p v-if="sheet.loading" class="loading">{{ t.loading }}</p>
      <div class="grid3 three"><NewsCard v-for="n in latest" :key="n.slug" :item="n" /></div>
    </div>
  </section>

  <section class="sec"><div class="wrap"><h2>{{ t.partners }}</h2><div class="logos"><template v-for="p in PARTNERS" :key="p[0]"><div v-if="p[1]" class="logo"><img :src="`img/logo-${p[1]}.webp`" :alt="p[0]" loading="lazy"></div><div v-else class="ph" :data-ph="p[0]"></div></template></div></div></section>
</template>
