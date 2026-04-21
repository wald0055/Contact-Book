<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <header class="app-header">
    <router-link to="/" class="wordmark">
      <span class="wordmark-text">Contact Book</span>
    </router-link>
    <router-link to="/new" class="btn-add">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M7 1v12M1 7h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <span class="btn-add-text">New Contact</span>
    </router-link>
  </header>

  <main class="app-main">
    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
</template>
