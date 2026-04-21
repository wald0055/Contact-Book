<script setup>
import { reactive } from 'vue'

const props = defineProps({
  initial: { type: Object, default: () => ({}) },
  submitLabel: { type: String, default: 'Save Contact' },
  cancelHref: { type: String, default: '/' },
})

const emit = defineEmits(['submit'])

const form = reactive({
  firstName: props.initial.firstName || '',
  lastName:  props.initial.lastName  || '',
  email:     props.initial.email     || '',
  phone:     props.initial.phone     || '',
  company:   props.initial.company   || '',
  notes:     props.initial.notes     || '',
})

const errors = reactive({})

function validate() {
  delete errors.firstName
  delete errors.lastName
  delete errors.email
  if (!form.firstName.trim()) errors.firstName = 'First name is required.'
  if (!form.lastName.trim())  errors.lastName  = 'Last name is required.'
  if (!form.email.trim())     errors.email     = 'Email is required.'
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Please enter a valid email.'
  return Object.keys(errors).length === 0
}

function submit() {
  if (!validate()) return
  emit('submit', { ...form })
}
</script>

<template>
  <div class="card form-card">
    <form @submit.prevent="submit" novalidate>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">First Name <span class="required">*</span></label>
          <input v-model="form.firstName" class="form-input" :class="{ error: errors.firstName }" type="text" placeholder="Eleanor" autocomplete="given-name" />
          <span v-if="errors.firstName" class="error-msg">{{ errors.firstName }}</span>
        </div>
        <div class="form-group">
          <label class="form-label">Last Name <span class="required">*</span></label>
          <input v-model="form.lastName" class="form-input" :class="{ error: errors.lastName }" type="text" placeholder="Ashworth" autocomplete="family-name" />
          <span v-if="errors.lastName" class="error-msg">{{ errors.lastName }}</span>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Email <span class="required">*</span></label>
        <input v-model="form.email" class="form-input" :class="{ error: errors.email }" type="email" placeholder="eleanor@example.com" autocomplete="email" />
        <span v-if="errors.email" class="error-msg">{{ errors.email }}</span>
      </div>

      <div class="form-group">
        <label class="form-label">Phone</label>
        <input v-model="form.phone" class="form-input" type="tel" placeholder="+1 (613) 555-0100" autocomplete="tel" />
      </div>

      <div class="form-group">
        <label class="form-label">Company</label>
        <input v-model="form.company" class="form-input" type="text" placeholder="Acme Corp" autocomplete="organization" />
      </div>

      <div class="form-group" style="margin-bottom: 0">
        <label class="form-label">Notes</label>
        <textarea v-model="form.notes" class="form-textarea" placeholder="How you met, reminders, etc."></textarea>
      </div>

      <div class="form-footer">
        <a :href="cancelHref" class="btn btn-secondary">Cancel</a>
        <button type="submit" class="btn btn-primary">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7l3.5 3.5L12 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          {{ submitLabel }}
        </button>
      </div>
    </form>
  </div>
</template>
