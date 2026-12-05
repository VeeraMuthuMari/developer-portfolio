<template>
  <section class="page-hero editorial-hero">
    <div class="container">
      <span class="page-index">01 / ABOUT</span>
      <h1>Engineering with<br><em>purpose.</em></h1>
      <p>.NET developer focused on clear systems, practical architecture and dependable user experiences.</p>
    </div>
  </section>
  <section class="section container about-layout" ref="aboutRef">
    <button
      class="about-visual"
      :class="{ 'is-flipped': isProfileFlipped }"
      type="button"
      :aria-pressed="isProfileFlipped"
      :aria-label="isProfileFlipped ? 'Show profile initials' : 'Show technical profile details'"
      data-reveal
      @click="isProfileFlipped = !isProfileFlipped"
    >
      <svg class="about-border-track" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <rect x=".7" y=".7" width="98.6" height="98.6" rx=".7" pathLength="1000" />
      </svg>
      <span class="about-flipper">
        <span class="about-face about-front">
          <span class="about-visual-label">PROFILE / 2026</span>
          <span class="about-experience-badge"><b>3+</b><small>YEARS<br>EXPERIENCE</small></span>
          <span class="about-monogram">VS<span>.</span></span>
          <span class="about-profile-role">.NET FULL STACK DEVELOPER</span>
          <span class="about-caption"><span>BASED IN</span><strong>Coimbatore, Tamil Nadu</strong></span>
          <span class="about-flip-hint"><i class="mdi mdi-rotate-3d-variant"></i> Tap to explore</span>
        </span>
        <span class="about-face about-back">
          <span class="about-visual-label">SPECIALIZATION / 2026</span>
          <span class="about-back-title">Building<br><em>reliable systems.</em></span>
          <span class="about-tech-list">
            <span><b>01</b> .NET &amp; C#</span>
            <span><b>02</b> Vue.js</span>
            <span><b>03</b> PostgreSQL</span>
          </span>
          <span class="about-flip-hint"><i class="mdi mdi-rotate-3d-variant"></i> Tap to return</span>
        </span>
      </span>
    </button>
    <div class="about-copy" data-reveal>
      <span class="eyebrow">MY INTRODUCTION</span>
      <h2>Hello, I'm<br><em>Veeramuthumari.</em></h2>
      <p>I am a .NET software developer with 3+ years of experience building and maintaining enterprise web applications across ERP, inventory, real-time monitoring and order management systems.</p>
      <p>I specialize in C#, ASP.NET, .NET Core, REST APIs, Vue.js and relational databases. I care about readable code, practical architecture, reliable reporting and thoughtful collaboration.</p>
      <div class="about-specialties">
        <div><span>01</span><strong>Backend engineering</strong><small>APIs, workflows and data access</small></div>
        <div><span>02</span><strong>Full-stack delivery</strong><small>Vue.js interfaces backed by .NET</small></div>
        <div><span>03</span><strong>Enterprise systems</strong><small>ERP and operational reporting</small></div>
      </div>
      <a class="btn btn-primary" href="/resume/Veeramuthumari_S_Resume.pdf" download>Download résumé <i class="mdi mdi-download"></i></a>
    </div>
  </section>
</template>
<script setup>
import { ref } from 'vue'
import { useReveal } from '../composables/useReveal'
const aboutRef = ref(null)
const isProfileFlipped = ref(false)
useReveal(aboutRef)
</script>