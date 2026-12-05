<template>
  <header class="topbar">
    <div class="container nav-wrap">
      <RouterLink class="brand" to="/" @click="closeMenu"><span class="brand-mark">V</span><span>VEERA<span class="brand-dot">.</span></span></RouterLink>
      <button class="menu-toggle" :aria-expanded="open" aria-label="Toggle navigation" @click="open = !open"><i :class="open ? 'mdi mdi-close' : 'mdi mdi-menu'"></i></button>
      <nav :class="{ 'nav-open': open }">
        <RouterLink v-for="item in items" :key="item.to" :to="item.to" :exact="item.to === '/'" @click="closeMenu">{{ item.label }}</RouterLink>
        <button class="theme-toggle" type="button" :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`" @click="toggleTheme">
          <i :class="theme === 'dark' ? 'mdi mdi-weather-sunny' : 'mdi mdi-weather-night'"></i>
          <span>{{ theme === 'dark' ? 'Light' : 'Dark' }}</span>
        </button>
        <a class="nav-resume" :href="profile.resume" target="_blank" rel="noreferrer">Resume <i class="mdi mdi-arrow-down"></i></a>
      </nav>
    </div>
    <div class="scroll-progress"><span :style="{ width: `${scrollProgress}%` }"></span></div>
  </header>
</template>
<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { profile } from '../data/profile'
const open = ref(false)
const savedTheme = localStorage.getItem('portfolio-theme')
const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
const theme = ref(savedTheme || (systemPrefersLight ? 'light' : 'dark'))
document.documentElement.dataset.theme = theme.value
let themeTimer
const systemThemeQuery = window.matchMedia('(prefers-color-scheme: light)')
const followSystemTheme = (event) => {
  if (localStorage.getItem('portfolio-theme')) return
  theme.value = event.matches ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme.value
}
const toggleTheme = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.classList.add('theme-transitioning')
  document.documentElement.dataset.theme = theme.value
  localStorage.setItem('portfolio-theme', theme.value)
  clearTimeout(themeTimer)
  themeTimer = setTimeout(() => document.documentElement.classList.remove('theme-transitioning'), 650)
  gsap.fromTo('.theme-toggle i',
    { rotate: -100, scale: .75, opacity: .2 },
    { rotate: 0, scale: 1, opacity: 1, duration: .48, ease: 'back.out(2)' }
  )
}
const scrollProgress = ref(0)
const updateScroll = () => {
  const height = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = height > 0 ? Math.min(100, (window.scrollY / height) * 100) : 0
  document.querySelector('.topbar')?.classList.toggle('is-scrolled', window.scrollY > 24)
}
const items = [
  { label: 'Home', to: '/' }, { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' }, { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' }, { label: 'Services', to: '/services' }
]
const closeMenu = () => { open.value = false }
onMounted(() => {
  window.addEventListener('scroll', updateScroll, { passive: true })
  systemThemeQuery.addEventListener?.('change', followSystemTheme)
  gsap.from('.topbar', { y: -24, opacity: 0, duration: .72, ease: 'power3.out' })
  gsap.from('nav>a, .theme-toggle, .nav-resume', {
    y: -8,
    opacity: 0,
    duration: .48,
    stagger: .055,
    delay: .18,
    ease: 'power2.out',
    clearProps: 'transform,opacity'
  })
})
onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll)
  systemThemeQuery.removeEventListener?.('change', followSystemTheme)
  clearTimeout(themeTimer)
})
</script>