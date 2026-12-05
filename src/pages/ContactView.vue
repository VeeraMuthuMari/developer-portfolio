<template>
  <section class="page-hero editorial-hero contact-hero"><div class="container"><span class="page-index">07 / CONTACT</span><h1>HAVE A PROJECT<br><em>IN MIND?</em></h1><p>LET'S CONNECT.</p></div></section>
  <section class="section container contact-layout" ref="contactRef">
    <div class="contact-info" data-reveal>
      <span class="eyebrow">CONTACT DETAILS</span>
      <a class="contact-method contact-email" :href="`mailto:${profile.email}`">
        <span><small>EMAIL</small><strong>{{ profile.email }}</strong></span><i class="mdi mdi-arrow-top-right"></i>
      </a>
      <a class="contact-method" :href="`tel:+91${profile.phone}`"><span><small>PHONE</small><strong>{{ profile.phone }}</strong></span><i class="mdi mdi-arrow-top-right"></i></a>
      <div class="contact-method"><span><small>LOCATION</small><strong>Coimbatore, Tamil Nadu, India</strong></span></div>
      <a class="contact-method" :href="profile.linkedin" target="_blank" rel="noreferrer"><span><small>LINKEDIN</small><strong>veera-muthu-mari</strong></span><i class="mdi mdi-arrow-top-right"></i></a>
    </div>
    <form class="contact-form" @submit.prevent="submitForm" data-reveal>
      <span class="eyebrow">SEND A MESSAGE</span>
      <label>Your name<input v-model.trim="form.name" required placeholder="Enter your name"></label>
      <label>Email address<input v-model.trim="form.email" type="email" required placeholder="you@example.com"></label>
      <label>Subject<input v-model.trim="form.subject" required placeholder="Project or opportunity"></label>
      <label>Message<textarea v-model.trim="form.message" rows="5" required placeholder="Tell me a little about it..."></textarea></label>
      <button class="btn btn-primary" type="submit">Open email app <i class="mdi mdi-send"></i></button>
    </form>
  </section>
</template>
<script setup>
import { reactive, ref } from 'vue'
import { profile } from '../data/profile'
import { useReveal } from '../composables/useReveal'
const contactRef = ref(null)
useReveal(contactRef)
const form = reactive({ name: '', email: '', subject: '', message: '' })
const submitForm = () => {
  const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
}
</script>