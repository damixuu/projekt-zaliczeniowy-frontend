<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '@/types/product'
import {
  getAvailabilityColor,
  getAvailabilityLabel,
  getStockAvailabilityLevel,
  getStockLabel,
} from '@/utils/stockStatus'

const props = defineProps<{
  product: Product
  deleting?: boolean
}>()

const emit = defineEmits<{
  delete: []
}>()

const stockLevel = computed(() => getStockAvailabilityLevel(props.product.stockQuantity))

const cardClasses = computed(() => ({
  'product-card': true,
  'product-card--high-stock': stockLevel.value === 'high',
  'product-card--medium-stock': stockLevel.value === 'medium',
  'product-card--low-stock': stockLevel.value === 'low',
  'product-card--out-of-stock': stockLevel.value === 'unavailable',
}))

const stockLabel = computed(() => getStockLabel(props.product.stockQuantity))

const availabilityLabel = computed(() => getAvailabilityLabel(props.product.stockQuantity))

const badgeClass = computed(() => {
  switch (stockLevel.value) {
    case 'high':
      return 'product-card__badge--high'
    case 'medium':
      return 'product-card__badge--medium'
    case 'low':
      return 'product-card__badge--low'
    default:
      return 'product-card__badge--off'
  }
})

const formattedPrice = computed(() =>
  new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(props.product.price),
)

const cardAccentStyle = computed(() => ({
  borderLeftWidth: '4px',
  borderLeftStyle: 'solid' as const,
  borderLeftColor: getAvailabilityColor(props.product.stockQuantity),
}))
</script>

<template>
  <article :class="cardClasses" :style="cardAccentStyle">
    <header class="product-card__header">
      <span class="product-card__category">{{ product.category }}</span>
      <span class="product-card__badge" :class="badgeClass">
        {{ availabilityLabel }}
      </span>
    </header>

    <h3 class="product-card__title">{{ product.name }}</h3>
    <p class="product-card__meta">{{ product.manufacturer }} · SKU: {{ product.sku }}</p>
    <p class="product-card__price">{{ formattedPrice }}</p>
    <p class="product-card__stock">{{ stockLabel }}</p>

    <footer class="product-card__footer">
      <RouterLink :to="{ name: 'product-detail', params: { id: product.id } }" class="btn btn-secondary btn-sm">
        Szczegóły
      </RouterLink>
      <RouterLink :to="{ name: 'product-edit', params: { id: product.id } }" class="btn btn-primary btn-sm">
        Edytuj
      </RouterLink>
      <button
        type="button"
        class="btn btn-danger btn-sm"
        :disabled="deleting"
        @click="emit('delete')"
      >
        {{ deleting ? 'Usuwanie…' : 'Usuń' }}
      </button>
    </footer>
  </article>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-surface);
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease,
    border-color 0.15s ease;
}

.product-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgb(15 23 42 / 8%);
}

.product-card--out-of-stock {
  opacity: 0.85;
  background: linear-gradient(180deg, rgb(100 116 139 / 6%), transparent);
}

.product-card--low-stock {
  background: linear-gradient(180deg, rgb(220 38 38 / 6%), transparent);
}

.product-card--medium-stock {
  background: linear-gradient(180deg, rgb(217 119 6 / 8%), transparent);
}

.product-card--high-stock {
  background: linear-gradient(180deg, rgb(22 163 74 / 6%), transparent);
}

.product-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.product-card__category {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-primary);
}

.product-card__badge {
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
}

.product-card__badge--high {
  background: rgb(34 197 94 / 15%);
  color: var(--color-success);
}

.product-card__badge--medium {
  background: rgb(217 119 6 / 15%);
  color: var(--color-warning);
}

.product-card__badge--low {
  background: rgb(220 38 38 / 15%);
  color: var(--color-danger);
}

.product-card__badge--off {
  background: rgb(100 116 139 / 15%);
  color: var(--color-text-muted);
}

.product-card__title {
  margin: 0;
  font-size: 1.05rem;
}

.product-card__meta {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.product-card__price {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-text);
}

.product-card__stock {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.product-card__footer {
  display: flex;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.5rem;
}
</style>
