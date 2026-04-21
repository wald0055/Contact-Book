<script setup>
import { avatarColor, initials } from '../store/contacts.js'

const props = defineProps({
  contact: { type: Object, required: true },
  size: { type: String, default: 'md' }, // sm | md | lg
})

const sizes = { sm: '36px', md: '44px', lg: '72px' }
const fontSizes = { sm: '0.75rem', md: '0.875rem', lg: '1.5rem' }
</script>

<template>
  <div
    class="avatar"
    :style="{
      background: avatarColor(contact),
      width: sizes[size],
      height: sizes[size],
      fontSize: fontSizes[size],
    }"
  >
    {{ initials(contact) }}
  </div>
</template>

<style scoped>
.avatar {
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  flex-shrink: 0;
  letter-spacing: 0.02em;
}
</style>
