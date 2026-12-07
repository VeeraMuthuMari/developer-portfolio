<template>
  <header ref="topbar" class="topbar">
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
    <div class="scroll-progress"><span ref="progressBar"></span></div>
  </header>
</template>
<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { profile } from '../data/profile'
const open = ref(false)
const topbar = ref(null)
const progressBar = ref(null)
const savedTheme = localStorage.getItem('portfolio-theme')
const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches
const initialTheme = document.documentElement.dataset.theme
const theme = ref(
  initialTheme === 'light' || initialTheme === 'dark'
    ? initialTheme
    : savedTheme === 'light' || savedTheme === 'dark'
      ? savedTheme
      : systemPrefersLight ? 'light' : 'dark'
)
const applyTheme = (value) => {
  document.documentElement.dataset.theme = value
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', value === 'light' ? '#f5f3ee' : '#10151d')
}
applyTheme(theme.value)
let themeTimer
const systemThemeQuery = window.matchMedia('(prefers-color-scheme: light)')
const followSystemTheme = (event) => {
  if (localStorage.getItem('portfolio-theme')) return
  theme.value = event.matches ? 'light' : 'dark'
  applyTheme(theme.value)
}
const toggleTheme = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.classList.add('theme-transitioning')
  applyTheme(theme.value)
  localStorage.setItem('portfolio-theme', theme.value)
  clearTimeout(themeTimer)
  themeTimer = setTimeout(() => document.documentElement.classList.remove('theme-transitioning'), 650)
  gsap.fromTo('.theme-toggle i',
    { rotate: -100, scale: .75, opacity: .2 },
    { rotate: 0, scale: 1, opacity: 1, duration: .48, ease: 'back.out(2)' }
  )
}
let scrollFrame = 0
const updateScroll = () => {
  if (scrollFrame) return
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0
    const scrollY = window.scrollY
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
    const progress = scrollableHeight > 0 ? Math.min(1, scrollY / scrollableHeight) : 0
    progressBar.value?.style.setProperty('transform', `scaleX(${progress})`)
    topbar.value?.classList.toggle('is-scrolled', scrollY > 24)
  })
}
const items = [
  { label: 'Home', to: '/' }, { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' }, { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' }, { label: 'Services', to: '/services' }
]
const closeMenu = () => { open.value = false }
onMounted(() => {
  window.addEventListener('scroll', updateScroll, { passive: true })
  window.addEventListener('resize', updateScroll, { passive: true })
  updateScroll()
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
  window.removeEventListener('resize', updateScroll)
  cancelAnimationFrame(scrollFrame)
  systemThemeQuery.removeEventListener?.('change', followSystemTheme)
  clearTimeout(themeTimer)
})
</script>