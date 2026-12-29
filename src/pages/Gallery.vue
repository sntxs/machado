<script setup lang="ts">
import {computed,ref,watch,nextTick} from 'vue'
import {useRoute} from 'vue-router'
import {collections,legacySlugs,whatsapp} from '../lib/portfolio'
import {useEditorialMotion,usePhotoTransition} from '../lib/editorialMotion'
const pageRoot=ref<HTMLElement|null>(null)
const enlargedImage=ref<HTMLImageElement|null>(null)
const transition=usePhotoTransition()
const route=useRoute()
useEditorialMotion(pageRoot,()=>route.params.slug)
const collection=computed(()=>collections.find(c=>c.slug===(legacySlugs[String(route.params.slug)]||route.params.slug)))
const nextCollection=computed(()=>{const i=collections.findIndex(c=>c.slug===collection.value?.slug);return collections[(i+1)%collections.length]!})
const dialog=ref<HTMLDialogElement|null>(null)
const index=ref(0)
const photo=computed(()=>collection.value?.photos[index.value])
let trigger:HTMLElement|null=null
async function openPhoto(n:number,e:MouseEvent){index.value=n;trigger=e.currentTarget as HTMLElement;await nextTick();dialog.value?.showModal(); void transition.play(()=>enlargedImage.value)}
function move(n:number){if(collection.value){index.value=(index.value+n+collection.value.photos.length)%collection.value.photos.length; void transition.play(()=>enlargedImage.value,n)}}
function close(){dialog.value?.close()}
function onClose(){transition.clear();trigger?.focus();trigger=null}
watch(()=>route.params.slug,()=>{close();index.value=0})
</script>
<template>
<main id="main" class="gallery wrap" ref="pageRoot">
  <RouterLink class="back-link" :to="{name:'home',hash:'#portfolio'}">← Todas as coleções</RouterLink>
  <template v-if="collection">
    <div class="gallery-head"><h1>{{collection.title}}<span>.</span></h1><div><p>{{collection.description}}</p><span class="micro">{{String(collection.photos.length).padStart(2,'0')}} IMAGENS</span></div></div>
    <p v-if="collection.photos.some(img=>img.stock)" class="preview-note">As imagens identificadas como referência são ilustrativas.</p>
    <div class="gallery-layout">
      <figure v-for="(img,i) in collection.photos" :key="img.src" :class="'gallery-photo gallery-photo-'+(i+1)"><button @click="openPhoto(i,$event)" :aria-label="'Ampliar: '+img.alt"><img :src="img.src" :alt="img.alt" :width="img.width" :height="img.height" :loading="i===0?'eager':'lazy'"></button><figcaption>{{String(i+1).padStart(2,'0')}} / {{img.stock?'Imagem de referência':'Imagem do acervo do site'}}</figcaption></figure>
    </div>
    <dialog data-lenis-prevent ref="dialog" class="lightbox" @close="onClose" @click.self="close" @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)" aria-label="Visualização de fotografia">
      <div class="lightbox-inner"><button class="lightbox-close" autofocus @click="close" aria-label="Fechar imagem">×</button><img ref="enlargedImage" v-if="photo" :src="photo.src" :alt="photo.alt"><div class="lightbox-controls"><button @click="move(-1)" :disabled="collection.photos.length<2" aria-label="Imagem anterior">←</button><span>{{index+1}} / {{collection.photos.length}}</span><button @click="move(1)" :disabled="collection.photos.length<2" aria-label="Próxima imagem">→</button></div></div>
    </dialog>
    <div class="gallery-end"><a :href="whatsapp" target="_blank" rel="noopener noreferrer">Consultar disponibilidade →</a><RouterLink :to="{name:'gallery',params:{slug:nextCollection.slug}}">Próxima coleção: {{nextCollection.title}} →</RouterLink></div>
  </template>
  <template v-else><h1>Galeria não encontrada.</h1><p>Volte ao portfólio e escolha outra coleção.</p></template>
</main>
</template>
