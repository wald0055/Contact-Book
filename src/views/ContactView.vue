<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { store } from '../store/contacts.js'
import ContactAvatar from '../components/ContactAvatar.vue'
import ConfirmModal from '../components/ConfirmModal.vue'

const route  = useRoute()
const router = useRouter()

const contact       = computed(() => store.getById(route.params.id))
const confirmDelete = ref(false)

function deleteContact() {
  store.delete(route.params.id)
  router.push('/')
}
</script>

<template>
  <div v-if="contact">
    <!-- Back nav -->
    <div class="back-nav">
      <router-link to="/" class="back-link">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        All contacts
      </router-link>
    </div>

    <!-- Hero -->
    <div class="contact-hero">
      <ContactAvatar :contact="contact" size="lg" />
      <div class="hero-name-block">
        <h1 class="hero-name">{{ contact.firstName }} {{ contact.lastName }}</h1>
        <p v-if="contact.company" class="hero-company">{{ contact.company }}</p>
      </div>
      <div class="hero-actions">
        <router-link :to="'/contact/' + contact.id + '/edit'" class="btn btn-secondary">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9.5 1.5a1.414 1.414 0 0 1 2 2L4 11l-3 1 1-3 7.5-7.5z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
          </svg>
          Edit
        </router-link>
        <button class="btn btn-danger" @click="confirmDelete = true">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 3h12M5 3V2h4v1M2 3l1 9h8l1-9" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Delete
        </button>
      </div>
    </div>

    <!-- Details grid -->
    <div class="details-grid">
      <div v-if="contact.email" class="card detail-card">
        <div class="detail-label">Email</div>
        <a :href="'mailto:' + contact.email" class="detail-value link">{{ contact.email }}</a>
      </div>
      <div v-if="contact.phone" class="card detail-card">
        <div class="detail-label">Phone</div>
        <a :href="'tel:' + contact.phone" class="detail-value link">{{ contact.phone }}</a>
      </div>
      <div v-if="contact.company" class="card detail-card">
        <div class="detail-label">Company</div>
        <div class="detail-value">{{ contact.company }}</div>
      </div>
      <div v-if="contact.notes" class="card detail-card wide">
        <div class="detail-label">Notes</div>
        <div class="detail-value notes">{{ contact.notes }}</div>
      </div>
    </div>

    <!-- Delete confirm modal -->
    <ConfirmModal
      v-if="confirmDelete"
      title="Delete Contact?"
      :message="`<strong>${contact.firstName} ${contact.lastName}</strong> will be permanently removed. This cannot be undone.`"
      confirm-label="Yes, delete"
      @confirm="deleteContact"
      @cancel="confirmDelete = false"
    />
  </div>

  <div v-else class="not-found">
    <p>Contact not found.</p>
    <router-link to="/" class="btn btn-secondary" style="margin-top: 1rem">← Back home</router-link>
  </div>
</template>
