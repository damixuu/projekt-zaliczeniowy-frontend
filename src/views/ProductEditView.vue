<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductForm from '@/components/products/ProductForm.vue'
import { productsApi } from '@/api/productsApi'
import { useProduct } from '@/composables/useProduct'
import type { ProductCreateDto } from '@/types/product'

const route = useRoute()
const router = useRouter()
const productId = computed(() => Number(route.params.id))

const { product, loading, error, fetchProduct } = useProduct()

const saving = ref(false)
const saveError = ref<string | null>(null)
const saveSuccess = ref(false)
const productFormRef = ref<InstanceType<typeof ProductForm> | null>(null)

onMounted(async () => {
  if (!Number.isNaN(productId.value)) {
    await fetchProduct(productId.value)
  }
})

async function handleUpdate(payload: ProductCreateDto): Promise<void> {
  if (!product.value) return

  saving.value = true
  saveError.value = null
  saveSuccess.value = false

  try {
    await productsApi.update(product.value.id, payload)
    saveSuccess.value = true
    await fetchProduct(product.value.id)
  } catch (err) {
    saveError.value = (err as { message?: string }).message ?? 'Nie udało się zaktualizować produktu'
  } finally {
    saving.value = false
  }
}

function handleCancel(): void {
  router.push({ name: 'product-detail', params: { id: productId.value } })
}

function submitForm(): void {
  productFormRef.value?.handleSubmit()
}
</script>

<template>
  <section class="page">
    <RouterLink :to="{ name: 'product-detail', params: { id: productId } }" class="back-link">
      &larr; Wróć do szczegółów
    </RouterLink>

    <header class="page-header">
      <div>
        <h1>Edycja produktu</h1>
        <p class="page-header__subtitle">Produkt przekazany do edycji poprzez props (PUT /api/products/{id})</p>
      </div>
    </header>

    <div v-if="loading" class="state-box">Ładowanie produktu…</div>
    <p v-else-if="error" class="alert alert--error">{{ error.message }}</p>
    <p v-else-if="!product" class="state-box">Nie znaleziono produktu do edycji.</p>

    <template v-else>
      <p v-if="saveError" class="alert alert--error">{{ saveError }}</p>
      <p v-if="saveSuccess" class="alert alert--success">Produkt został zaktualizowany.</p>

      <div class="edit-card">
        <ProductForm ref="productFormRef" :product="product" @submit="handleUpdate" />

        <footer class="edit-card__footer">
          <button type="button" class="btn btn-secondary" :disabled="saving" @click="handleCancel">
            Anuluj
          </button>
          <button type="button" class="btn btn-primary" :disabled="saving" @click="submitForm">
            {{ saving ? 'Zapisywanie…' : 'Zapisz zmiany' }}
          </button>
        </footer>
      </div>
    </template>
  </section>
</template>

<style scoped>
.back-link {
  display: inline-block;
  margin-bottom: 1rem;
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 600;
}

.page-header h1 {
  margin: 0 0 0.35rem;
}

.page-header__subtitle {
  margin: 0;
  color: var(--color-text-muted);
}

.state-box {
  padding: 2rem;
  border: 1px dashed var(--color-border);
  border-radius: 14px;
  text-align: center;
  color: var(--color-text-muted);
}

.edit-card {
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-surface);
}

.edit-card__footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-border);
}
</style>
