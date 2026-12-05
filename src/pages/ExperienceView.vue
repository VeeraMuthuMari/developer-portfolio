<template>
  <section class="page-hero editorial-hero">
    <div class="container">
      <span class="page-index">03 / EXPERIENCE</span>
      <h1>Where I build,<br><em>learn & lead.</em></h1>
      <p>Enterprise software experience across backend systems, interfaces and operational data.</p>
    </div>
  </section>
  <section class="section container experience-layout" ref="experienceRef">
    <div class="experience-intro" data-reveal>
      <span class="eyebrow">CAREER JOURNEY</span>
      <h2>Professional<br><em>experience.</em></h2>
    </div>
    <div class="timeline">
      <article v-for="(item, index) in experience" :key="`${item.role}-${item.period}`" class="timeline-item" data-reveal>
        <span class="timeline-year">{{ item.period }}</span>
        <div class="timeline-card">
          <span class="timeline-number">0{{ index + 1 }}</span>
          <h3>{{ item.role }}</h3>
          <h4>{{ item.company }}</h4>
          <p>{{ item.description }}</p>
          <ul><li v-for="point in item.points" :key="point">{{ point }}</li></ul>
        </div>
      </article>
    </div>
  </section>
  <section id="education" class="section education-section" ref="educationRef">
    <div class="container">
      <div data-reveal><span class="eyebrow">ACADEMICS</span><h2 class="education-title">Education.</h2></div>
      <div class="education-list">
        <article v-for="(item, index) in education" :key="item.degree" data-reveal>
          <span>0{{ index + 1 }}</span>
          <div><h3>{{ item.degree }}</h3><p>{{ item.school }}</p></div>
          <time>{{ item.period }}</time>
          <strong>{{ item.status }}</strong>
        </article>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref } from 'vue'
import { education, experience } from '../data/experience'
import { useReveal } from '../composables/useReveal'
const experienceRef = ref(null)
const educationRef = ref(null)
useReveal(experienceRef)
useReveal(educationRef)
</script>