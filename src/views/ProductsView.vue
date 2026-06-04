<script setup lang="ts">
import { onMounted, ref } from 'vue'
import FormModal from '@/components/forms/FormModal.vue'
import ProductForm from '@/components/products/ProductForm.vue'
import ProductList from '@/components/products/ProductList.vue'
import { productsApi } from '@/api/productsApi'
import { useProducts } from '@/composables/useProducts'
import type { ProductCreateDto } from '@/types/product'

const { products, loading, error, fetchProducts } = useProducts()

const showCreateModal = ref(false)
const saving = ref(false)
const saveError = ref<string | null>(null)
const productFormRef = ref<InstanceType<typeof ProductForm> | null>(null)

onMounted(() => {
  fetchProducts()
})

function openCreateModal(): void {
  saveError.value = null
  showCreateModal.value = true
}

function closeCreateModal(): void {
  showCreateModal.value = false
}

async function handleCreate(payload: ProductCreateDto): Promise<void> {
  saving.value = true
  saveError.value = null

  try {
    await productsApi.create(payload)
    closeCreateModal()
    await fetchProducts()
  } catch (err) {
    saveError.value = (err as { message?: string }).message ?? 'Nie udało się dodać produktu'
  } finally {
    saving.value = false
  }
}

function submitCreateForm(): void {
  productFormRef.value?.handleSubmit()
}
</script>

<template>
  <section class="page">
    <header class="page-header">
      <div>
        <h1>Katalog produktów</h1>
        <p class="page-header__subtitle">Lista produktów pobierana z API (GET /api/products)</p>
      </div>
      <button type="button" class="btn btn-primary" @click="openCreateModal">Dodaj produkt</button>
    </header>

    <p v-if="error" class="alert alert--error">{{ error.message }}</p>
    <p v-if="saveError" class="alert alert--error">{{ saveError }}</p>

    <ProductList :products="products" :loading="loading" />

    <FormModal
      :visible="showCreateModal"
      title="Nowy produkt"
      subtitle="Dodaj pozycję do katalogu hurtowni"
      :loading="saving"
      @close="closeCreateModal"
      @submit="submitCreateForm"
    >
      <ProductForm ref="productFormRef" @submit="handleCreate" />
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
</style>
