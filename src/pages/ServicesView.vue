<template>
  <section class="page-hero editorial-hero"><div class="container"><span class="page-index">06 / SERVICES</span><h1>Engineering<br><em>capabilities.</em></h1><p>Focused backend, frontend and data capabilities for complete business systems.</p></div></section>
  <section class="section container" ref="servicesRef"><SectionHeading eyebrow="MY CAPABILITIES" title="How I can" accent="help." description="A selection of development areas I work with. Scope and availability can be discussed for each project." /><div class="services-grid"><article v-for="(service, index) in services" :key="service.title" class="service-card" data-reveal><span class="service-number">0{{ index + 1 }}</span><div class="service-icon"><i :class="`mdi ${service.icon}`"></i></div><h3>{{ service.title }}</h3><p>{{ service.description }}</p><div class="service-line"></div></article></div></section>
  <section class="cta-band"><div class="container cta-inner"><div><span class="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let's create something <em>useful.</em></h2></div><RouterLink to="/contact" class="btn btn-primary">Start a conversation <i class="mdi mdi-arrow-top-right"></i></RouterLink></div></section>
</template>
<script setup>
import { ref } from 'vue'
import SectionHeading from '../components/SectionHeading.vue'
import { useReveal } from '../composables/useReveal'
const servicesRef = ref(null)
useReveal(servicesRef)
const services = [
  { icon: 'mdi-api', title: '.NET API development', description: 'Building REST APIs with C#, ASP.NET and .NET Core for order, vendor and business workflows.' },
  { icon: 'mdi-database-cog-outline', title: 'Database solutions', description: 'Working with PostgreSQL and SQL Server using Dapper, migrations and optimized queries.' },
  { icon: 'mdi-web', title: 'Vue.js development', description: 'Creating responsive interfaces for dashboards, order tracking, monitoring and operational tools.' },
  { icon: 'mdi-chart-areaspline', title: 'Reporting & analytics', description: 'Delivering Crystal Reports, DevExpress reports, Plotly charts and SVG dashboards.' }
]
</script>