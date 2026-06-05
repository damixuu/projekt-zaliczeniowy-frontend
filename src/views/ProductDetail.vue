<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { productsApi } from '@/api/productsApi'
import { useProduct } from '@/composables/useProduct'
import { useRouteProductId } from '@/composables/useRouteProductId'
import type { ApiError } from '@/types/product'
import { getAvailabilityColor, getAvailabilityLabel } from '@/utils/stockStatus'

const props = defineProps<{ id: string }>()
const router = useRouter()
const productId = useRouteProductId(props.id)

const { product, loading, error, fetchProduct } = useProduct()

const deleting = ref(false)
const deleteError = ref<string | null>(null)

const availabilityStyle = computed(() => {
  if (!product.value) return {}
  return {
    color: getAvailabilityColor(product.value.stockQuantity),
    fontWeight: '700',
  }
})

const availabilityLabel = computed(() => {
  if (!product.value) return ''
  return getAvailabilityLabel(product.value.stockQuantity)
})

const formattedPrice = computed(() => {
  if (!product.value) return ''
  return new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(product.value.price)
})

onMounted(async () => {
  if (productId.value) {
    await fetchProduct(productId.value)
  }
})

async function handleDelete(): Promise<void> {
  if (!product.value) return

  const confirmed = window.confirm(
    `Czy na pewno usunąć produkt „${product.value.name}" (SKU: ${product.value.sku})?`,
  )
  if (!confirmed) return

  deleting.value = true
  deleteError.value = null

  try {
    await productsApi.remove(product.value.id)
    await router.push({ name: 'products' })
  } catch (err) {
    deleteError.value = (err as ApiError).message ?? 'Nie udało się usunąć produktu'
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <section class="page">
    <RouterLink :to="{ name: 'products' }" class="back-link">&larr; Wróć do listy</RouterLink>

    <div v-if="loading" class="state-box">Ładowanie produktu…</div>
    <p v-else-if="error" class="alert alert--error">{{ error.message }}</p>
    <p v-else-if="deleteError" class="alert alert--error">{{ deleteError }}</p>
    <p v-else-if="!product" class="state-box">Nie znaleziono produktu.</p>

    <article v-else class="detail-card">
      <header class="detail-card__header">
        <div>
          <span class="detail-card__category">{{ product.category }}</span>
          <h1>{{ product.name }}</h1>
          <p class="detail-card__meta">{{ product.manufacturer }} · SKU: {{ product.sku }}</p>
        </div>
        <div class="detail-card__actions">
          <RouterLink :to="{ name: 'product-edit', params: { id: product.id } }" class="btn btn-primary">
            Edytuj
          </RouterLink>
          <button type="button" class="btn btn-danger" :disabled="deleting" @click="handleDelete">
            {{ deleting ? 'Usuwanie…' : 'Usuń' }}
          </button>
        </div>
      </header>

      <dl class="detail-grid">
        <div>
          <dt>Cena</dt>
          <dd>{{ formattedPrice }}</dd>
        </div>
        <div>
          <dt>Stan magazynowy</dt>
          <dd>{{ product.stockQuantity }} szt.</dd>
        </div>
        <div>
          <dt>Dostępność magazynowa</dt>
          <dd :style="availabilityStyle">
            {{ availabilityLabel }}
          </dd>
        </div>
        <div>
          <dt>W ofercie</dt>
          <dd>{{ product.isAvailable ? 'Tak' : 'Nie' }}</dd>
        </div>
      </dl>

      <section class="detail-description">
        <h2>Opis</h2>
        <p>{{ product.description }}</p>
      </section>
    </article>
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

.state-box {
  padding: 2rem;
  border: 1px dashed var(--color-border);
  border-radius: 14px;
  text-align: center;
  color: var(--color-text-muted);
}

.detail-card {
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-surface);
}

.detail-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.detail-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.detail-card__category {
  display: inline-block;
  margin-bottom: 0.5rem;
  color: var(--color-primary);
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
}

.detail-card h1 {
  margin: 0 0 0.35rem;
}

.detail-card__meta {
  margin: 0;
  color: var(--color-text-muted);
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1rem;
  margin: 0 0 1.5rem;
}

.detail-grid dt {
  margin-bottom: 0.25rem;
  color: var(--color-text-muted);
  font-size: 0.85rem;
}

.detail-grid dd {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
}

.detail-description h2 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
}

.detail-description p {
  margin: 0;
  color: var(--color-text-muted);
  line-height: 1.6;
}

@media (max-width: 768px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
