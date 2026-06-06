<script setup lang="ts">
import { onMounted, ref } from 'vue'
import FormModal from '@/components/forms/FormModal.vue'
import ProductForm from '@/components/products/ProductForm.vue'
import ProductListFiltered from '@/components/products/ProductListFiltered.vue'
import { productsApi } from '@/api/productsApi'
import { useProducts } from '@/composables/useProducts'
import { PRODUCT_CATEGORIES, type ApiError, type Product, type ProductCategory, type ProductCreateDto } from '@/types/product'
import { toast } from 'vue3-toastify'

const { products, loading, error, fetchProducts } = useProducts()

const showCreateModal = ref(false)
const saving = ref(false)
const saveError = ref<string | null>(null)
const deleteError = ref<string | null>(null)
const deletingId = ref<number | null>(null)
const productFormRef = ref<InstanceType<typeof ProductForm> | null>(null)
const selectedCategory = ref<ProductCategory | ''>('')

onMounted(() => {
  fetchProducts()
})

function openCreateModal(): void {
  saveError.value = null
  showCreateModal.value = true
}

function closeCreateModal(): void {
  showCreateModal.value = false
  productFormRef.value?.resetForm()
}

async function handleCreate(payload: ProductCreateDto): Promise<void> {
  saving.value = true
  saveError.value = null

  try {
    await productsApi.create(payload)
    toast.success('Produkt został dodany')
    closeCreateModal()
    await fetchProducts()
  } catch (err) {
    const apiErr = err as ApiError
    if (apiErr.errors) {
      productFormRef.value?.setServerErrors(apiErr.errors)
    }
    saveError.value = apiErr.message ?? 'Nie udało się dodać produktu'
  } finally {
    saving.value = false
  }
}

function submitCreateForm(): void {
  productFormRef.value?.handleSubmit()
}

async function handleDelete(product: Product): Promise<void> {
  const confirmed = window.confirm(
    `Czy na pewno usunąć produkt „${product.name}" (SKU: ${product.sku})?`,
  )
  if (!confirmed) return

  deletingId.value = product.id
  deleteError.value = null

  try {
    await productsApi.remove(product.id)
    toast.success('Produkt został usunięty')
    await fetchProducts()
  } catch (err) {
    deleteError.value = (err as ApiError).message ?? 'Nie udało się usunąć produktu'
  } finally {
    deletingId.value = null
  }
}
</script>

<template>
  <section class="page">
    <header class="page-header">
      <div>
        <h1>Katalog produktów</h1>
        <p class="page-header__subtitle">Katalog z API - dodawanie w oknie modalnym</p>
      </div>

      <div class="page-header__actions">
        <label class="category-filter">
          <span class="category-filter__label">Kategoria</span>
          <select v-model="selectedCategory" class="category-filter__select">
            <option value="">Wszystkie</option>
            <option v-for="category in PRODUCT_CATEGORIES" :key="category" :value="category">
              {{ category }}
            </option>
          </select>
        </label>

        <button type="button" class="btn btn-primary" @click="openCreateModal">Dodaj produkt</button>
      </div>
    </header>

    <p v-if="error" class="alert alert--error">{{ error.message }}</p>
    <p v-if="saveError" class="alert alert--error">{{ saveError }}</p>
    <p v-if="deleteError" class="alert alert--error">{{ deleteError }}</p>

    <ProductListFiltered
      :products="products"
      :category="selectedCategory"
      :loading="loading"
      :deleting-id="deletingId"
      @delete="handleDelete"
    />

    <FormModal
      :visible="showCreateModal"
      title="Nowy produkt"
      subtitle="Dodaj pozycję do katalogu hurtowni"
      :loading="saving"
      @close="closeCreateModal"
    >
      <ProductForm ref="productFormRef" @submit="handleCreate" />

      <template #footer>
        <button type="button" class="btn btn-secondary" :disabled="saving" @click="closeCreateModal">
          Anuluj
        </button>
        <button
          type="button"
          class="btn btn-primary"
          :disabled="saving || !productFormRef?.isValid"
          @click="submitCreateForm"
        >
          {{ saving ? 'Zapisywanie…' : 'Zapisz' }}
        </button>
      </template>
    </FormModal>
  </section>
</template>

<style scoped>
.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.page-header h1 {
  margin: 0 0 0.35rem;
}

.page-header__subtitle {
  margin: 0;
  color: var(--color-text-muted);
}

.page-header__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 0.75rem;
}

.category-filter {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 200px;
}

.category-filter__label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-text-muted);
}

.category-filter__select {
  padding: 0.65rem 0.85rem;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  cursor: pointer;
}

.category-filter__select:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgb(37 99 235 / 15%);
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
  }

  .page-header__actions {
    width: 100%;
  }

  .category-filter {
    flex: 1;
  }
}
</style>
