<template>
  <section class="page-hero editorial-hero">
    <div class="container">
      <span class="page-index">02 / SKILLS</span>
      <h1>Technologies for building<br><em>reliable software.</em></h1>
      <p>Backend services, modern interfaces, databases and reporting tools I use to deliver complete business applications.</p>
    </div>
  </section>

  <section class="section container skills-section" ref="skillsRef">
    <SectionHeading
      eyebrow="CORE CAPABILITIES"
      title="My development"
      accent="toolkit."
      description="A focused overview of the technologies and practices I use in production projects."
    />

    <div class="skills-grid">
      <article
        v-for="(group, index) in skillGroups"
        :key="group.title"
        class="skill-card"
        :style="{ '--card-delay': `${index * 90}ms` }"
        data-reveal
      >
        <div class="skill-card-head">
          <span class="skill-icon"><i :class="`mdi ${group.icon}`"></i></span>
          <span class="skill-index">0{{ index + 1 }}</span>
        </div>
        <h3>{{ group.title }}</h3>
        <p>{{ group.description }}</p>
        <div class="skill-tags">
          <span v-for="skill in group.skills" :key="skill">{{ skill }}</span>
        </div>
      </article>
    </div>
  </section>

  <section class="section section-muted">
    <div class="container process-row">
      <div>
        <span class="eyebrow">HOW I WORK</span>
        <h2>Good software is built with <em>good habits.</em></h2>
      </div>
      <div class="process-list">
        <div><b>01</b><span><strong>Understand</strong><small>Clarify the problem, users and technical constraints.</small></span></div>
        <div><b>02</b><span><strong>Build</strong><small>Use maintainable code and practical architecture.</small></span></div>
        <div><b>03</b><span><strong>Refine</strong><small>Test edge cases, improve performance and deliver carefully.</small></span></div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref } from 'vue'
import { skillGroups } from '../data/skills'
import SectionHeading from '../components/SectionHeading.vue'
import { useReveal } from '../composables/useReveal'
const skillsRef = ref(null)
useReveal(skillsRef)
</script>