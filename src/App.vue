<script setup lang="ts">
import { computed } from 'vue'
import {useRoute} from 'vue-router'
import { useSmoothScroll } from './lib/editorialMotion'
useSmoothScroll()
import {instagram,whatsapp} from './lib/portfolio'
const route=useRoute()
const home=computed(()=>route.name==='home')
</script>
<template>
  <a class="skip" href="#main">Ir para o conteúdo</a>
  <header v-if="!home" class="inner-header">
    <RouterLink class="small-brand" to="/">MACHADO<span>.</span></RouterLink>
    <nav aria-label="Menu principal">
      <RouterLink :to="{name:'home',hash:'#portfolio'}">Portfólio</RouterLink>
      <RouterLink :to="{name:'home',hash:'#about'}">Sobre</RouterLink>
      <RouterLink :to="{name:'home',hash:'#contact'}">Contato →</RouterLink>
    </nav>
  </header>
  <RouterView/>
  <footer class="site-footer wrap">
    <div class="footer-top">
      <div><p class="micro">MACHADO · FOTOGRAFIA & EVENTOS</p><p>Campo Grande, Mato Grosso do Sul</p></div>
      <div class="footer-links"><a :href="instagram" target="_blank" rel="noopener noreferrer">Instagram →</a><a :href="whatsapp" target="_blank" rel="noopener noreferrer">WhatsApp →</a><a href="mailto:djrmachado.junior@gmail.com">E-mail →</a></div>
    </div>
    <div class="footer-mark">MACHADO<span>.</span></div>
    <div class="footer-bottom"><span>© Machado Fotografia e Eventos</span><span>Imagens de referência identificadas</span></div>
  </footer>
</template>
