<template>
  <section class="page-hero editorial-hero">
    <div class="container">
      <span class="page-index">01 / ABOUT</span>
      <h1>Engineering with<br><em>purpose.</em></h1>
      <p>.NET developer focused on clear systems, practical architecture and dependable user experiences.</p>
    </div>
  </section>
  <section class="section container about-layout" ref="aboutRef">
    <div class="about-visual" data-reveal>
      <span class="about-visual-label">PROFILE / 2026</span>
      <div class="about-monogram">VS<span>.</span></div>
      <div class="about-caption"><span>BASED IN</span><strong>Coimbatore, Tamil Nadu</strong></div>
    </div>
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
useReveal(aboutRef)
</script>