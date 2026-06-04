<script setup lang="ts">
import { onMounted } from 'vue'
import { useProducts } from '@/composables/useProducts'

const { products, loading, error, fetchProducts } = useProducts()

onMounted(() => {
  fetchProducts()
})
</script>

<template>
  <section class="page">
    <div class="hero">
      <div>
        <p class="hero__eyebrow">Aplikacja biznesowa B2B</p>
        <h1>Hurtownia sprzętu komputerowego</h1>
        <p class="hero__text">
          Zarządzaj katalogiem produktów IT, stanami magazynowymi i ofertą dla partnerów
          handlowych. Front-end Vue 3 + TypeScript, gotowy pod .NET Web Core API.
        </p>
        <div class="hero__actions">
          <RouterLink :to="{ name: 'products' }" class="btn btn-primary">Przeglądaj produkty</RouterLink>
        </div>
      </div>

      <aside class="hero__stats">
        <div class="stat-card">
          <span class="stat-card__value">{{ loading ? '…' : products.length }}</span>
          <span class="stat-card__label">Produktów w katalogu</span>
        </div>
        <div class="stat-card">
          <span class="stat-card__value">{{ loading ? '…' : products.filter((p) => p.isAvailable).length }}</span>
          <span class="stat-card__label">Dostępnych pozycji</span>
        </div>
      </aside>
    </div>

    <p v-if="error" class="alert alert--error">{{ error.message }}</p>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 1.5rem;
  align-items: center;
}

.hero__eyebrow {
  margin: 0 0 0.5rem;
  color: var(--color-primary);
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.hero h1 {
  margin: 0 0 0.75rem;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  line-height: 1.15;
}

.hero__text {
  margin: 0 0 1.25rem;
  color: var(--color-text-muted);
  max-width: 56ch;
}

.hero__actions {
  display: flex;
  gap: 0.75rem;
}

.hero__stats {
  display: grid;
  gap: 1rem;
}

.stat-card {
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-surface);
}

.stat-card__value {
  display: block;
  font-size: 2rem;
  font-weight: 800;
}

.stat-card__label {
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .hero {
    grid-template-columns: 1fr;
  }
}
</style>
