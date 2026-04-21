<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { store } from '../store/contacts.js'
import ContactForm from '../components/ContactForm.vue'

const route   = useRoute()
const router  = useRouter()
const contact = computed(() => store.getById(route.params.id))

function handleSubmit(data) {
  store.update(route.params.id, data)
  router.push('/contact/' + route.params.id)
}
</script>

<template>
  <div v-if="contact">
    <div class="back-nav">
      <router-link :to="'/contact/' + contact.id" class="back-link">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Back to contact
      </router-link>
    </div>
    <h1 class="page-title">Edit Contact</h1>
    <p class="page-subtitle">Updating details for {{ contact.firstName }} {{ contact.lastName }}.</p>
    <ContactForm
      :initial="contact"
      :cancel-href="'#/contact/' + contact.id"
      submit-label="Save Changes"
      @submit="handleSubmit"
    />
  </div>
  <div v-else class="not-found">
    <p>Contact not found.</p>
    <router-link to="/" class="btn btn-secondary" style="margin-top: 1rem">← Back home</router-link>
  </div>
</template>
