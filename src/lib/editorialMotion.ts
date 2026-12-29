import { onBeforeUnmount, onMounted, nextTick, watch, type Ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { animate } from 'animejs'

gsap.registerPlugin(ScrollTrigger)
const motionPreference = () => window.matchMedia('(prefers-reduced-motion: reduce)')

/** A single animation ticker for scroll; native touch scrolling stays native. */
export function useSmoothScroll() {
  let lenis: Lenis | undefined
  let media: MediaQueryList | undefined
  const tick = (time: number) => lenis?.raf(time * 1000)
  function stop() {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = undefined
  }
  function start() {
    stop()
    if (media?.matches) return
    lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false, lerp: 0.095, anchors: { offset: -20 }, prevent: node => node instanceof HTMLElement && (node.matches('dialog, textarea, select, [data-lenis-prevent]')) })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
  }
  onMounted(() => {
    media = motionPreference()
    start()
    media.addEventListener('change', start)
  })
  onBeforeUnmount(() => {
    media?.removeEventListener('change', start)
    stop()
  })
}

/** Scoped GSAP timelines, re-created when the gallery changes. */
export function useEditorialMotion(root: Ref<HTMLElement | null>, key?: () => unknown, home = false) {
  let media: gsap.MatchMedia | undefined
  let currentRoot: HTMLElement | null = null
  let frame = 0
  function refresh() {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => ScrollTrigger.refresh())
  }
  function clean() {
    cancelAnimationFrame(frame)
    currentRoot?.removeEventListener('load', refresh, true)
    currentRoot = null
    media?.revert()
    media = undefined
  }
  function setup() {
    clean()
    const el = root.value
    if (!el) return
    currentRoot = el
    el.addEventListener('load', refresh, true)
    media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      if (home && window.scrollY < 80 && !location.hash) {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
        intro.fromTo(el.querySelector('.wordmark'), { y: 16, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.75 })
        intro.fromTo(el.querySelector('.featured'), { clipPath: 'inset(7% 7% 7% 7%)', opacity: 0.75 }, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.95 }, 0.1)
        intro.fromTo(el.querySelectorAll('.cover-bottom > span'), { y: 18, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.75, stagger: 0.09 }, 0.25)
      }
      // Reveal photographs as they enter; no pinned sections or hidden content.
      el.querySelectorAll<HTMLElement>('.collection-img, .gallery-photo button').forEach(frameEl => {
        const img = frameEl.querySelector('img')
        if (!img) return
        gsap.fromTo(frameEl, { clipPath: 'inset(3% 0% 3% 0%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.out', duration: 0.75,
          scrollTrigger: { trigger: frameEl, start: 'top 94%', once: true }
        })
        gsap.fromTo(img, { scale: 1.065, yPercent: 1.4 }, {
          scale: 1, yPercent: 0, ease: 'none',
          scrollTrigger: { trigger: frameEl, start: 'top bottom', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true }
        })
      })
      const headings = el.querySelectorAll<HTMLElement>('.portfolio-intro h2, .about-grid h2, .contact-lead h2, .gallery-head h1')
      headings.forEach(heading => gsap.fromTo(heading, { y: 18, opacity: 0.76 }, {
        y: 0, opacity: 1, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: heading, start: 'top 90%', once: true }
      }))
      refresh()
    }, el)
  }
  onMounted(setup)
  if (key) watch(key, async () => { await nextTick(); setup() })
  onBeforeUnmount(clean)
}

/** Anime.js handles only click-driven motion, leaving scroll transforms to GSAP. */
export function usePhotoTransition() {
  let animation: ReturnType<typeof animate> | undefined
  let request = 0
  async function play(target: () => HTMLElement | null, direction = 1) {
    const id = ++request
    animation?.revert()
    await nextTick()
    const node = target()
    if (!node || id !== request || motionPreference().matches) return
    if (node instanceof HTMLImageElement) {
      try { await node.decode() } catch { return }
    }
    if (id !== request || motionPreference().matches) return
    animation = animate(node, {
      opacity: [0.35, 1], translateX: [direction * 14, 0],
      duration: 480, ease: 'outCubic',
      onComplete: () => { node.style.removeProperty('opacity'); node.style.removeProperty('transform'); node.style.removeProperty('translate') }
    })
  }
  function clear() { request++; animation?.revert(); animation = undefined }
  let media: MediaQueryList | undefined
  onMounted(() => { media = motionPreference(); media.addEventListener('change', clear) })
  onBeforeUnmount(() => { media?.removeEventListener('change', clear); clear() })
  return { play, clear }
}
