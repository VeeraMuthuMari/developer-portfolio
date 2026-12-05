<template>
  <section class="page-hero editorial-hero">
    <div class="container">
      <span class="page-index">04 / WORK</span>
      <h1>Selected<br><em>projects.</em></h1>
      <p>Enterprise applications shaped around orders, inventory, monitoring and production operations.</p>
    </div>
  </section>
  <section class="section projects-section" ref="projectsRef">
    <div class="container">
      <article v-for="(project, index) in projects" :key="project.number" class="featured-project" :class="{ 'featured-primary': index === 0 }" data-reveal>
        <div class="featured-copy">
          <span class="featured-index">/ {{ project.number }}</span>
          <p class="featured-company">{{ project.category }}</p>
          <h2>{{ project.name }}</h2>
          <p class="featured-description">{{ project.description }}</p>
          <div class="featured-responsibilities">
            <span>Responsibilities</span>
            <ul><li v-for="point in project.highlights" :key="point">{{ point }}</li></ul>
          </div>
          <div class="featured-stack"><span v-for="tech in project.stack" :key="tech">{{ tech }}</span></div>
        </div>
        <div class="featured-visual" :class="project.accent" aria-hidden="true">
          <div class="browser-shell">
            <div class="browser-bar"><b></b><b></b><b></b><span>{{ project.category }}</span></div>
            <div class="browser-body">
              <aside><i v-for="n in 5" :key="n"></i></aside>
              <main>
                <div class="preview-heading"><span></span><button></button></div>
                <div class="preview-metrics"><i v-for="n in 3" :key="n"></i></div>
                <div class="preview-table"><b v-for="n in 5" :key="n"></b></div>
              </main>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
<script setup>
import { ref } from 'vue'
import { projects } from '../data/projects'
import { useReveal } from '../composables/useReveal'
const projectsRef = ref(null)
useReveal(projectsRef)
</script>