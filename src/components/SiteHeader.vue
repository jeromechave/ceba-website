<script setup>
import { ref } from 'vue'
import { lang, t } from '@/composables/useLang.js'
import { MENU, pageUrl, currentPage } from '@/site.js'
import logo from '@/assets/logo.jpg'

const open = ref(false)
</script>

<template>
  <div class="util">
    <div class="wrap">
      <div class="lang" role="group" aria-label="Langue / Language / Idioma">
        <button :aria-pressed="lang === 'fr'" @click="lang = 'fr'">FR</button>
        <button :aria-pressed="lang === 'en'" @click="lang = 'en'">EN</button>
        <button :aria-pressed="lang === 'pt'" @click="lang = 'pt'" lang="pt-BR" title="Português (Brasil)">PT</button>
      </div>
    </div>
  </div>
  <header class="top">
    <div class="wrap">
      <a class="brand" :href="pageUrl('index')">
        <img class="logo" :src="logo" alt="LabEx CEBA – Centre d’étude de la biodiversité amazonienne">
      </a>
      <button class="burger" :aria-label="t.menu" :aria-expanded="open" @click="open = !open">☰</button>
      <nav class="main" :class="{ show: open }" aria-label="Navigation">
        <ul>
          <li v-for="m in MENU" :key="m">
            <a :href="pageUrl(m)" :class="{ on: m === currentPage }" :aria-current="m === currentPage ? 'page' : null">{{ t[m] }}</a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
