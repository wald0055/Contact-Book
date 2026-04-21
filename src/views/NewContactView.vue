<script setup>
import { useRouter } from 'vue-router'
import { store } from '../store/contacts.js'
import ContactForm from '../components/ContactForm.vue'

const router = useRouter()

function handleSubmit(data) {
  const contact = store.add(data)
  router.push('/contact/' + contact.id)
}
</script>

<template>
  <div>
    <div class="back-nav">
      <router-link to="/" class="back-link">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        All contacts
      </router-link>
    </div>
    <h1 class="page-title">New Contact</h1>
    <p class="page-subtitle">Fill in the details below to add someone to your book.</p>
    <ContactForm cancel-href="#/" submit-label="Save Contact" @submit="handleSubmit" />
  </div>
</template>
