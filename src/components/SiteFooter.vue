<script setup>
import { t } from '@/composables/useLang.js'
import { MENU, pageUrl, SOCIAL } from '@/site.js'
import logo from '@/assets/logo.jpg'
</script>

<template>
  <footer>
    <div class="wrap">
      <div>
        <img class="logo" :src="logo" alt="LabEx CEBA">
        <p>{{ t.tagline }}</p>
      </div>
      <div>
        <h4>{{ t.explore }}</h4>
        <a v-for="m in MENU.slice(1)" :key="m" :href="pageUrl(m)">{{ t[m] }}</a>
        <a :href="pageUrl('legal')">{{ t.legal }}</a>
      </div>
      <div>
        <h4>{{ t.contact }}</h4>
        <p><span v-html="t.address"></span><br>info@labex-ceba.fr</p>
      </div>
      <div>
        <h4>{{ t.follow }}</h4>
        <div class="soc"><a v-for="s in SOCIAL" :key="s[0]" :href="s[2]" target="_blank" rel="noopener" :aria-label="s[0]">{{ s[1] }}</a></div>
      </div>
      <div class="fine"><span>{{ t.anr }}</span><span>{{ t.rights }}</span></div>
    </div>
  </footer>
</template>
