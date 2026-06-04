<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue: string | number
    label: string
    type?: 'text' | 'number' | 'email' | 'password'
    placeholder?: string
    error?: string
    required?: boolean
    min?: number
    step?: number
  }>(),
  {
    type: 'text',
    required: false,
    step: 1,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

/** Własny v-model — synchronizacja pola formularza z komponentem nadrzędnym */
const localValue = computed({
  get: () => props.modelValue,
  set: (value: string | number) => emit('update:modelValue', value),
})

const inputClasses = computed(() => ({
  'form-input': true,
  'form-input--error': Boolean(props.error),
  'form-input--required': props.required,
}))
</script>

<template>
  <label class="form-field">
    <span class="form-label">
      {{ label }}
      <span v-if="required" class="form-required">*</span>
    </span>

    <input
      v-model="localValue"
      :type="type"
      :placeholder="placeholder"
      :min="min"
      :step="step"
      :class="inputClasses"
      :aria-invalid="Boolean(error)"
      :aria-describedby="error ? `${label}-error` : undefined"
    />

    <span v-if="error" :id="`${label}-error`" class="form-error">{{ error }}</span>
  </label>
</template>

<style scoped>
.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text);
}

.form-required {
  color: var(--color-danger);
}

.form-input {
  width: 100%;
  padding: 0.65rem 0.85rem;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgb(37 99 235 / 15%);
}

.form-input--error {
  border-color: var(--color-danger);
}

.form-error {
  font-size: 0.8rem;
  color: var(--color-danger);
}
</style>
