<template>
  <div class="site-shell">
    <Navbar />
    <main><router-view /></main>
    <Footer />
  </div>
</template>
<script setup>
import { nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import gsap from 'gsap'
import Navbar from '../components/Navbar.vue'
import Footer from '../components/Footer.vue'
const route = useRoute()
watch(() => route.fullPath, async () => {
  await nextTick()
  requestAnimationFrame(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const target = document.querySelector('.page-hero, .hero-section')
    if (!target) return
    const elements = target.querySelectorAll('.page-index, .page-hero h1, .page-hero>div>p, .hero-eyebrow, .hero-name, .hero-role, .hero-description, .hero-actions')
    if (!elements.length) return
    gsap.fromTo(elements,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: .68, stagger: .07, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity' }
    )
  })
}, { immediate: true })
</script>