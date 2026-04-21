<script setup>
const props = defineProps({
  title: String,
  message: String,
  confirmLabel: { type: String, default: 'Confirm' },
})
const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <Teleport to="body">
    <div class="modal-overlay" @click.self="emit('cancel')">
      <div class="modal">
        <h2 class="modal-title">{{ title }}</h2>
        <p class="modal-body" v-html="message"></p>
        <div class="modal-actions">
          <button class="btn btn-secondary" @click="emit('cancel')">Cancel</button>
          <button class="btn btn-danger" @click="emit('confirm')">{{ confirmLabel }}</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
