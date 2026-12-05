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
      <article v-for="(project, index) in projects" :key="project.number" class="featured-project" :class="{ 'featured-primary': index === 0 }" data-project>
        <div class="featured-copy" data-project-copy>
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
        <div class="featured-visual" :class="project.accent" data-project-visual aria-hidden="true">
          <div class="project-scene" :class="`scene-${project.visual}`">
            <div class="scene-heading"><span class="scene-mark"><i :class="`mdi ${project.icon}`"></i></span><span>{{ project.category }}</span><b> / {{ project.number }}</b></div>
            <template v-if="project.visual === 'procurement-portal'">
              <p class="scene-title">Procurement workspace</p>
              <div class="procurement-app">
                <aside class="procurement-nav">
                  <span class="procurement-nav-brand"><i class="mdi mdi-domain"></i></span>
                  <span class="procurement-nav-item is-active"><i class="mdi mdi-view-dashboard-outline"></i>Overview</span>
                  <span class="procurement-nav-item"><i class="mdi mdi-file-document-multiple-outline"></i>Orders</span>
                  <span class="procurement-nav-item"><i class="mdi mdi-account-multiple-outline"></i>Vendors</span>
                  <span class="procurement-nav-item"><i class="mdi mdi-view-list-outline"></i>Catalogue</span>
                </aside>
                <div class="procurement-main">
                  <div class="procurement-toolbar"><span>PORTAL / OVERVIEW</span><span class="procurement-user"><i class="mdi mdi-account-circle-outline"></i> PURCHASE TEAM</span></div>
                  <div class="procurement-page-title"><b>Vendor &amp; order portal</b><small>Centralized procurement workspace</small></div>
                  <div class="procurement-list">
                    <div class="procurement-list-head"><span>PORTAL MODULE</span><span>FUNCTION</span></div>
                    <div><span><i class="mdi mdi-file-document-check-outline"></i>Order management</span><b>Requests &amp; delivery</b></div>
                    <div><span><i class="mdi mdi-account-multiple-check-outline"></i>Vendor network</span><b>Provision &amp; approvals</b></div>
                    <div><span><i class="mdi mdi-view-list-outline"></i>Jewellery catalogue</span><b>Items &amp; management</b></div>
                    <div><span><i class="mdi mdi-bell-outline"></i>Team dashboard</span><b>Alerts &amp; status</b></div>
                  </div>
                </div>
              </div>
              <div class="scene-footer"><span>B2B VENDOR PORTAL</span><b>Orders · vendors · approvals</b></div>
            </template>
            <template v-else-if="project.visual === 'inventory'">
              <p class="scene-title">Stock overview</p>
              <div class="inventory-summary"><div><span>WAREHOUSE</span><i class="mdi mdi-warehouse"></i><b>Multi-location</b></div><div><span>TRACKING</span><i class="mdi mdi-qrcode-scan"></i><b>QR enabled</b></div></div>
              <div class="inventory-rows"><span><i></i> Items available <b></b></span><span><i></i> Reorder monitoring <b></b></span><span><i></i> Stock movement <b></b></span></div>
            </template>
            <template v-else-if="project.visual === 'monitoring'">
              <div class="monitoring-label"><span><i></i> LIVE MONITORING</span><b><i class="mdi mdi-water-outline"></i> Energy &amp; water</b></div>
              <svg class="monitor-chart" viewBox="0 0 500 190" preserveAspectRatio="none">
                <path class="chart-gridline" d="M0 35H500 M0 82H500 M0 129H500 M0 176H500" />
                <path class="chart-line chart-line-one" d="M0 130 C35 120 40 95 75 101 S115 145 150 102 S195 84 225 91 S260 128 290 74 S330 93 360 70 S405 90 435 45 S470 60 500 28" />
                <path class="chart-line chart-line-two" d="M0 158 C40 155 45 132 85 143 S130 162 165 130 S215 139 250 122 S300 145 335 111 S375 128 410 96 S455 110 500 82" />
              </svg>
              <div class="chart-axis"><span>Meter data</span><span>Live readings</span></div>
            </template>
            <template v-else-if="project.visual === 'erp-dashboard'">
              <p class="scene-title">Dyeing ERP dashboard</p>
              <div class="erp-workspace">
                <aside class="erp-sidebar">
                  <span class="erp-sidebar-logo"><i class="mdi mdi-domain"></i></span>
                  <span class="erp-sidebar-item is-active"><i class="mdi mdi-view-dashboard-outline"></i></span>
                  <span class="erp-sidebar-item"><i class="mdi mdi-flask-outline"></i></span>
                  <span class="erp-sidebar-item"><i class="mdi mdi-clipboard-text-outline"></i></span>
                  <span class="erp-sidebar-item"><i class="mdi mdi-chart-box-outline"></i></span>
                </aside>
                <div class="erp-content">
                  <div class="erp-toolbar"><span>ERP / Workspace</span><span class="erp-user"><i class="mdi mdi-account-circle-outline"></i> ADMIN</span></div>
                  <div class="erp-dashboard-title"><b>Operations overview</b><small>Application modules</small></div>
                  <div class="erp-modules">
                    <div class="erp-module"><span class="erp-module-icon"><i class="mdi mdi-flask-outline"></i></span><span><small>FORMULATION</small><b>Recipe management</b></span></div>
                    <div class="erp-module"><span class="erp-module-icon"><i class="mdi mdi-layers-outline"></i></span><span><small>OPERATIONS</small><b>Batch tracking</b></span></div>
                    <div class="erp-module"><span class="erp-module-icon"><i class="mdi mdi-check-decagram-outline"></i></span><span><small>QUALITY</small><b>Reports &amp; checks</b></span></div>
                    <div class="erp-module"><span class="erp-module-icon"><i class="mdi mdi-package-variant-closed"></i></span><span><small>INVENTORY</small><b>Stock control</b></span></div>
                  </div>
                  <div class="erp-app-status"><i></i><span>Application modules</span><b>04 AREAS</b></div>
                </div>
              </div>
              <div class="scene-footer"><span>WEB APPLICATION</span><b>Operations · data · reporting</b></div>
            </template>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
<script setup>
import { ref } from 'vue'
import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'
gsap.registerPlugin(ScrollTrigger)
const projectsRef = ref(null)
let projectContext
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const root = projectsRef.value
  if (!root) return

  projectContext = gsap.context(() => {
    root.querySelectorAll('[data-project]').forEach((project, index) => {
      const visual = project.querySelector('[data-project-visual]')
      const preview = project.querySelector('.project-scene')
      const copyItems = project.querySelectorAll('.featured-index, .featured-company, h2, .featured-description, .featured-responsibilities, .featured-stack')

      gsap.fromTo(copyItems,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: .62,
          stagger: .075,
          ease: 'power3.out',
          immediateRender: false,
          onComplete: () => gsap.set(copyItems, { clearProps: 'transform,opacity' }),
          scrollTrigger: { trigger: project, start: 'top 80%', once: true }
        }
      )
      gsap.fromTo(visual,
        { x: index % 2 === 0 ? 34 : -34, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: .9,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: project, start: 'top 80%', once: true }
        }
      )
      if (preview) {
        gsap.fromTo(preview,
          { scale: .92, y: 18 },
          {
            scale: 1,
            y: 0,
            duration: .9,
            ease: 'power3.out',
            immediateRender: false,
            onComplete: () => gsap.set(preview, { clearProps: 'transform' }),
            scrollTrigger: { trigger: project, start: 'top 76%', once: true }
          }
        )
      }
    })
  }, root)
})
onUnmounted(() => projectContext?.revert())
</script>