<script setup lang="ts">
import { computed } from 'vue'
import ProductList from '@/components/products/ProductList.vue'
import type { Product, ProductCategory } from '@/types/product'

const props = defineProps<{
  products: Product[]
  category?: ProductCategory | ''
  loading?: boolean
  deletingId?: number | null
}>()

const emit = defineEmits<{
  delete: [product: Product]
}>()

const filteredProducts = computed(() => {
  if (!props.category) return props.products
  return props.products.filter((product) => product.category === props.category)
})

const isFiltered = computed(() => Boolean(props.category))
</script>

<template>
  <ProductList
    v-if="!isFiltered || loading || filteredProducts.length > 0"
    :products="filteredProducts"
    :loading="loading"
    :deleting-id="deletingId"
    @delete="emit('delete', $event)"
  />

  <div v-else-if="isFiltered" class="product-list-filtered__empty">
    <p>Brak produktów w kategorii „{{ category }}”.</p>
  </div>
</template>

<style scoped>
.product-list-filtered__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  padding: 2rem;
  border: 1px dashed var(--color-border);
  border-radius: 14px;
  color: var(--color-text-muted);
}
</style>
