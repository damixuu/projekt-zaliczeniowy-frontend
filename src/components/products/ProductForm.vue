<script setup lang="ts">
import { computed, watch } from 'vue'
import FormInput from '@/components/forms/FormInput.vue'
import { useProductForm } from '@/composables/useProductForm'
import {
  createEmptyProduct,
  PRODUCT_CATEGORIES,
  productToCreateDto,
  type Product,
  type ProductCreateDto,
} from '@/types/product'

const props = withDefaults(
  defineProps<{
    product?: Product | null
  }>(),
  {
    product: null,
  },
)

const emit = defineEmits<{
  submit: [payload: ProductCreateDto]
}>()

const isEditMode = computed(() => props.product !== null && props.product !== undefined)

const { formData, errors, isValid, validate, reset, setServerErrors } = useProductForm({
  initialData: props.product ? productToCreateDto(props.product) : createEmptyProduct(),
})

watch(
  () => props.product,
  (product) => {
    reset(product ? productToCreateDto(product) : createEmptyProduct())
  },
)

watch(
  () => formData.stockQuantity,
  (quantity) => {
    if (quantity <= 0) {
      formData.isAvailable = false
    }
  },
)

function handleSubmit(): void {
  if (validate()) {
    emit('submit', { ...formData })
  }
}

function resetForm(): void {
  const nextData = props.product ? productToCreateDto(props.product) : createEmptyProduct()
  reset(nextData)
}

defineExpose({ handleSubmit, resetForm, setServerErrors, isValid })
</script>

<template>
  <form class="product-form" @submit.prevent="handleSubmit">
    <FormInput
      v-model="formData.name"
      label="Nazwa produktu"
      placeholder="np. Intel Core i7-14700K"
      :error="errors.name"
      required
    />

    <div class="form-row">
      <label class="form-field">
        <span class="form-label">Kategoria <span class="form-required">*</span></span>
        <select v-model="formData.category" class="form-select" :class="{ 'form-select--error': errors.category }">
          <option v-for="category in PRODUCT_CATEGORIES" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
        <span v-if="errors.category" class="form-error">{{ errors.category }}</span>
      </label>

      <FormInput
        v-model="formData.manufacturer"
        label="Producent"
        placeholder="np. Intel"
        :error="errors.manufacturer"
        required
      />
    </div>

    <div class="form-row">
      <FormInput
        v-model="formData.sku"
        label="SKU"
        placeholder="np. CPU-I7-14700K"
        :error="errors.sku"
        required
      />

      <FormInput
        v-model="formData.price"
        type="number"
        label="Cena (PLN)"
        :min="0"
        :step="0.01"
        :error="errors.price"
        required
      />
    </div>

    <FormInput
      v-model="formData.stockQuantity"
      type="number"
      label="Stan magazynowy"
      :min="0"
      :error="errors.stockQuantity"
      required
    />

    <label class="form-field">
      <span class="form-label">Opis <span class="form-required">*</span></span>
      <textarea
        v-model="formData.description"
        class="form-textarea"
        :class="{ 'form-textarea--error': errors.description }"
        rows="4"
        placeholder="Krótki opis produktu…"
      />
      <span v-if="errors.description" class="form-error">{{ errors.description }}</span>
    </label>

    <label class="form-checkbox" :class="{ 'form-checkbox--disabled': formData.stockQuantity <= 0 }">
      <input
        v-model="formData.isAvailable"
        type="checkbox"
        :disabled="formData.stockQuantity <= 0"
      />
      <span>
        Produkt dostępny w ofercie
        <span v-if="formData.stockQuantity <= 0" class="form-checkbox__hint">
          (wymaga stanu magazynowego &gt; 0)
        </span>
      </span>
    </label>

    <p v-if="isEditMode" class="form-hint">
      Edycja produktu ID: <strong>{{ product?.id }}</strong>
    </p>
  </form>
</template>

<style scoped>
.product-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-label {
  font-size: 0.875rem;
  font-weight: 600;
}

.form-required {
  color: var(--color-danger);
}

.form-select,
.form-textarea {
  width: 100%;
  padding: 0.65rem 0.85rem;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
}

.form-select--error,
.form-textarea--error {
  border-color: var(--color-danger);
}

.form-checkbox {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.form-checkbox--disabled {
  color: var(--color-text-muted);
}

.form-checkbox__hint {
  font-size: 0.8rem;
}

.form-error {
  font-size: 0.8rem;
  color: var(--color-danger);
}

.form-hint {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

@media (max-width: 640px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
