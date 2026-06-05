<script setup lang="ts">
import ProductCard from '@/components/products/ProductCard.vue'
import type { Product } from '@/types/product'

defineProps<{
  products: Product[]
  loading?: boolean
  deletingId?: number | null
}>()

const emit = defineEmits<{
  delete: [product: Product]
}>()
</script>

<template>
  <div v-if="loading" class="product-list product-list--loading">
    <p>Ładowanie produktów…</p>
  </div>

  <div v-else-if="products.length === 0" class="product-list product-list--empty">
    <p>Brak produktów do wyświetlenia.</p>
  </div>

  <div v-else class="product-list">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      :deleting="deletingId === product.id"
      @delete="emit('delete', product)"
    />
  </div>
</template>

<style scoped>
.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}

.product-list--loading,
.product-list--empty {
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
