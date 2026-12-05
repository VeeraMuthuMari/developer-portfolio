<template>
  <section class="hero-section">
    <div class="hero-grid container" ref="heroRef">
      <div class="hero-copy" data-hero-copy>
        <p class="hero-eyebrow"><span>01</span> HELLO, I'M</p>
        <h1><span class="hero-name">VEERAMUTHUMARI <span class="hero-name-accent">S.</span></span></h1>
        <p class="hero-role">.NET FULL STACK <span>DEVELOPER</span></p>
        <p class="hero-description">Building scalable applications and meaningful digital experiences through engineering and creativity.</p>
        <div class="hero-actions">
          <RouterLink to="/projects" class="btn btn-primary magnetic">Explore my work <i class="mdi mdi-arrow-right"></i></RouterLink>
          <a class="btn btn-secondary" :href="profile.resume" target="_blank" rel="noreferrer">Download resume <i class="mdi mdi-download"></i></a>
        </div>
        <div class="hero-stats"><div><strong>3+</strong><span>Years Experience</span></div><div><strong>.NET</strong><span>Core</span></div><div><strong>Vue</strong><span>JS</span></div><div><strong>SQL</strong><span>PostgreSQL</span></div></div>
      </div>
      <div class="hero-visual" data-hero-visual>
        <div class="hero-grid-lines"></div>
        <div class="hero-monogram">VS</div>
        <div class="hero-code-card">
          <svg class="about-border-track" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <rect x=".7" y=".7" width="98.6" height="98.6" rx=".7" pathLength="1000" />
          </svg>
          <div class="code-card-top"><span>portfolio.core</span><i class="mdi mdi-code-tags"></i></div>
          <div class="code-row"><b>01</b><code><em>public sealed class</em> Developer</code></div>
          <div class="code-row"><b>02</b><code>{</code></div>
          <div class="code-row"><b>03</b><code>&nbsp;&nbsp;<em>string</em> Stack =&gt; <span>".NET + Vue.js";</span></code></div>
          <div class="code-row"><b>04</b><code>&nbsp;&nbsp;<em>string</em> Focus =&gt; <span>"Scale + Quality";</span></code></div>
          <div class="code-row"><b>05</b><code>}</code></div>
        </div>
        <div class="hero-status"><span></span> Available for opportunities</div>
      </div>
    </div>
    <div class="hero-scroll"><span>SCROLL</span><i></i></div>
  </section>
  <section class="intro-strip" ref="introRef">
    <div class="container intro-inner" data-reveal><span class="intro-index">02</span><p>Enterprise engineering across <strong>.NET systems</strong>, <strong>Vue.js interfaces</strong> and <strong>data-driven applications</strong>.</p><RouterLink to="/about" class="text-link">About me <i class="mdi mdi-arrow-right"></i></RouterLink></div>
  </section>
  <section class="section container home-projects" ref="projectsRef">
    <div data-reveal><SectionHeading eyebrow="SELECTED WORK" title="Featured" accent="projects." description="Enterprise applications built around real operational challenges." /></div>
    <div class="project-grid"><ProjectCard v-for="(project, index) in projects.slice(0, 3)" :key="project.number" :project="project" :style="{ '--delay': `${index * 90}ms` }" /></div>
    <div class="center-action" data-reveal><RouterLink to="/projects" class="btn btn-secondary">View all projects <i class="mdi mdi-arrow-right"></i></RouterLink></div>
  </section>
</template>
<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'
import { profile } from '../data/profile'
import SectionHeading from '../components/SectionHeading.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { useReveal } from '../composables/useReveal'

const heroRef = ref(null)
const introRef = ref(null)
const projectsRef = ref(null)
let context
gsap.registerPlugin(ScrollTrigger)
useReveal(introRef)
useReveal(projectsRef)
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const root = heroRef.value
  if (!root) return
  context = gsap.context(() => {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.hero-eyebrow', { y: 18, opacity: 0, duration: .55 })
      .from('.hero-name', { y: 60, opacity: 0, duration: .85, stagger: .12 }, '-=.35')
      .from('.hero-role', { y: 20, opacity: 0, duration: .55 }, '-=.45')
      .from('.hero-description, .hero-actions, .hero-stats', { y: 24, opacity: 0, duration: .65, stagger: .09 }, '-=.35')
      .from('[data-hero-visual]', { x: 45, opacity: 0, duration: 1 }, '-=.8')
    gsap.fromTo('[data-hero-visual]',
      { y: 0 },
      {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: root.closest('.hero-section') || root,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      }
    )
  }, root)
})
onUnmounted(() => context?.revert())
</script>