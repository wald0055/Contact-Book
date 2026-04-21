<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store/contacts.js'
import ContactAvatar from '../components/ContactAvatar.vue'

const router = useRouter()
const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return store.getAll()
  return store.getAll().filter(c =>
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(q)
  )
})

const grouped = computed(() => {
  const map = {}
  for (const c of filtered.value) {
    const letter = c.lastName[0]?.toUpperCase() || '#'
    if (!map[letter]) map[letter] = []
    map[letter].push(c)
  }
  return Object.keys(map).sort().map(letter => ({ letter, contacts: map[letter] }))
})
</script>

<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Your Contacts</h1>
      <p class="page-subtitle">
        {{ store.contacts.length }} {{ store.contacts.length === 1 ? 'person' : 'people' }} in your book
      </p>
    </div>

    <!-- Search -->
    <div class="search-bar">
      <svg class="search-icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" stroke-width="1.5"/>
        <path d="m12 12 3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
      <input
        v-model="query"
        class="search-input"
        type="text"
        placeholder="Search by name…"
        autocomplete="off"
        spellcheck="false"
      />
      <button v-if="query" class="search-clear" @click="query = ''" aria-label="Clear search">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </button>
    </div>

    <!-- Empty state -->
    <div v-if="grouped.length === 0" class="empty-state">
      <div class="empty-icon">🔍</div>
      <p class="empty-title">No contacts found</p>
      <p class="empty-sub">
        Try a different name, or
        <router-link to="/new">add a new contact</router-link>.
      </p>
    </div>

    <!-- Grouped list -->
    <div v-else>
      <div v-for="group in grouped" :key="group.letter" class="letter-group">
        <div class="letter-divider">{{ group.letter }}</div>
        <div v-for="c in group.contacts" :key="c.id" class="card contact-card">
          <div class="contact-row" @click="router.push('/contact/' + c.id)">
            <ContactAvatar :contact="c" size="md" />
            <div class="contact-info">
              <span class="contact-name">{{ c.firstName }} {{ c.lastName }}</span>
              <span class="contact-meta">{{ c.company || c.email }}</span>
            </div>
            <svg class="chevron" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 3l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
