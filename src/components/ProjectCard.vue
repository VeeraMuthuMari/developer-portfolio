<template>
  <article class="project-card">
    <svg class="about-border-track" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <rect x=".7" y=".7" width="98.6" height="98.6" rx=".7" pathLength="1000" />
    </svg>
    <div class="project-visual" :class="project.accent">
      <span class="project-number">/{{ project.number }}</span>
      <div class="project-preview" aria-hidden="true">
        <div class="preview-bar"><b></b><b></b><b></b></div>
        <div class="preview-layout">
          <div class="preview-side"></div>
          <div class="preview-main">
            <span></span><span></span><span></span>
            <div class="preview-chart"><i></i><i></i><i></i><i></i><i></i></div>
          </div>
        </div>
      </div>
      <span class="visual-caption">{{ project.category }}</span>
    </div>
    <div class="project-body">
      <div class="project-title"><h3>{{ project.name }}</h3><RouterLink to="/projects" class="project-arrow" aria-label="View project details"><i class="mdi mdi-arrow-top-right"></i></RouterLink></div>
      <p>{{ project.description }}</p>
      <div class="tag-list"><span v-for="tag in project.stack" :key="tag">{{ tag }}</span></div>
      <ul class="project-highlights"><li v-for="point in project.highlights" :key="point">{{ point }}</li></ul>
    </div>
  </article>
</template>
<script setup>
defineProps({ project: { type: Object, required: true } })
</script>