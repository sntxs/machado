<script setup lang="ts">
import { computed, ref, reactive } from 'vue'
import {collections, portrait, whatsapp,instagram} from '../lib/portfolio'
import {useEditorialMotion,usePhotoTransition} from '../lib/editorialMotion'
const pageRoot=ref<HTMLElement|null>(null)
const featuredImage=ref<HTMLImageElement|null>(null)
useEditorialMotion(pageRoot, undefined, true)
const transition=usePhotoTransition()
const slides=[{photo:portrait,collection:'ensaios',name:'Ensaios & retratos'},...collections.filter(c=>c.slug!=='ensaios').map(c=>({photo:c.cover,collection:c.slug,name:c.title}))]
const selected=ref(0)
const active=computed(()=>slides[selected.value]!)
function change(delta:number){selected.value=(selected.value+delta+slides.length)%slides.length; void transition.play(()=>featuredImage.value,delta)}
const form=reactive({name:'',email:'',service:'',message:''})
const contactUrl=computed(()=>whatsapp+'?text='+encodeURIComponent('Olá, Machado Fotografia e Eventos!\nNome: '+form.name+'\nE-mail: '+form.email+'\nServiço: '+form.service+'\nMensagem: '+form.message))
function contact(){window.open(contactUrl.value,'_blank','noopener,noreferrer')}
</script>
<template>
  <main id="main" ref="pageRoot">
    <section id="inicio" class="cover wrap">
      <header class="cover-head">
        <h1 class="wordmark">MACHADO<span>.</span></h1>
        <nav aria-label="Menu principal">
          <a href="#portfolio">Portfólio</a><a href="#about">Sobre</a><a href="#contact">Contato →</a>
        </nav>
      </header>
      <div class="cover-middle">
        <div class="cover-aside"><span class="micro">CAMPO GRANDE / MS</span><p>Fotografia em família.<br>Três gerações.</p></div>
        <figure class="featured">
          <RouterLink :to="{name:'gallery',params:{slug:active.collection}}" :aria-label="'Abrir galeria de '+active.name">
            <img ref="featuredImage" :src="active.photo.src" :alt="active.photo.alt" width="1800" height="1200" fetchpriority="high">
          </RouterLink>
          <figcaption class="featured-caption"><span>{{ active.name }}<span v-if="active.photo.stock" class="muted"> · imagem de referência</span></span><span>{{ String(selected+1).padStart(2,'0') }} / 0{{ slides.length }}</span></figcaption>
        </figure>
        <div class="cover-controls"><span class="micro">SELEÇÃO / 0{{ slides.length }}</span><div class="arrow-pair"><button aria-label="Foto anterior" @click="change(-1)">←</button><button aria-label="Próxima foto" @click="change(1)">→</button></div></div>
      </div>
      <div class="cover-bottom"><span>FOTOGRAFIA</span><span>& EVENTOS</span></div>
      <div class="cover-foot"><a href="#portfolio">Explorar portfólio ↓</a><span>Estúdio familiar em Campo Grande</span></div>
    </section>
    <section class="portfolio wrap" id="portfolio">
      <div class="section-line"><span>01 — PORTFÓLIO</span><span>COLEÇÕES</span></div>
      <div class="portfolio-intro"><h2>O que<br>fotografamos.</h2><p>Do primeiro olhar aos grandes encontros.<br>Escolha uma coleção para explorar.</p></div>
      <div class="editorial-grid">
        <RouterLink v-for="(col,i) in collections" :key="col.slug" :class="'collection collection-'+(i+1)" :to="{name:'gallery',params:{slug:col.slug}}">
          <div class="collection-img"><img :src="col.cover.src" :alt="col.cover.alt" :width="col.cover.width" :height="col.cover.height" loading="lazy"></div>
          <div class="collection-caption"><div><span class="micro">0{{i+1}} / COLEÇÃO</span><h3>{{col.title}}</h3><p>{{col.description}}</p><span v-if="col.cover.stock" class="stock-label">Imagem de referência</span></div><span class="collection-arrow" aria-hidden="true">→</span></div>
        </RouterLink>
        <aside class="grid-note"><div class="rule"></div><p>Um trabalho feito de encontros, luz e histórias.</p><a href="#contact">Vamos conversar →</a></aside>
      </div>
      <p class="preview-note">As imagens identificadas como referência são ilustrativas.</p>
    </section>
    <section id="about" class="about wrap">
      <div class="section-line"><span>02 — O ESTÚDIO</span><span>TRÊS GERAÇÕES</span></div>
      <div class="about-grid">
        <div><span class="micro">UMA HISTÓRIA DE FAMÍLIA</span><h2>De família<br>para famílias<span>.</span></h2></div>
        <div class="history"><p>A fotografia faz parte da família Machado há três gerações. A trajetória de Jr. Machado começou no final dos anos 80, inspirado pelo pai. Em 1991, iniciou sua carreira independente.</p><p>Hoje, a família divide o cuidado e a experiência nos eventos. Pai, filha e esposa fazem parte dessa história, construída ao longo de mais de 30 anos.</p><a href="#contact">Conheça nosso trabalho de perto →</a></div>
      </div>
      <div class="service-list"><span class="micro">NOSSOS SERVIÇOS</span><div><span>Casamentos</span><span>Festas de 15 anos</span><span>Ensaios e retratos</span><span>Gestantes e famílias</span><span>Cerimonial</span><span>Eventos corporativos</span></div></div>
    </section>
    <section id="contact" class="contact wrap">
      <div class="section-line"><span>03 — CONTATO</span><span>CAMPO GRANDE / MS</span></div>
      <div class="contact-grid">
        <div class="contact-lead"><h2>Conte-nos<br>sobre seu<br>evento<span>.</span></h2><p>Atendimento por agendamento.</p><a :href="whatsapp" target="_blank" rel="noopener noreferrer">(67) 99280-3728 →</a><a :href="instagram" target="_blank" rel="noopener noreferrer">Instagram →</a></div>
        <form @submit.prevent="contact">
          <label for="name">Seu nome</label><input id="name" v-model.trim="form.name" required autocomplete="name" placeholder="Nome completo">
          <label for="email">Seu e-mail</label><input id="email" type="email" v-model.trim="form.email" required autocomplete="email" placeholder="voce@email.com">
          <label for="service">Qual é o evento?</label><select id="service" v-model="form.service" required><option value="" disabled>Selecione</option><option>Casamento</option><option>15 anos</option><option>Ensaio fotográfico</option><option>Cerimonial</option><option>Evento corporativo</option><option>Outro</option></select>
          <label for="message">Conte um pouco sobre ele</label><textarea id="message" v-model.trim="form.message" required rows="3" placeholder="Data, local e o que você imagina..."></textarea>
          <button type="submit" class="submit">Continuar no WhatsApp <span>→</span></button><p class="form-note">Abre o WhatsApp com a mensagem pronta para você revisar e enviar.</p>
        </form>
      </div>
    </section>
  </main>
</template>
