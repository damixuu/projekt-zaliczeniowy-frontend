<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useProducts } from '@/composables/useProducts'

const { products, loading, error, fetchProducts } = useProducts()

const now = ref(new Date())
let clockTimer: ReturnType<typeof setInterval> | undefined

const totalProducts = computed(() => products.value.length)
const availableProducts = computed(() => products.value.filter((p) => p.stockQuantity > 0).length)

const formattedDate = computed(() =>
  new Intl.DateTimeFormat('pl-PL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now.value),
)

const formattedTime = computed(() =>
  new Intl.DateTimeFormat('pl-PL', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(now.value),
)

onMounted(() => {
  fetchProducts()
  clockTimer = setInterval(() => {
    now.value = new Date()
  }, 1000)
})

onUnmounted(() => {
  if (clockTimer) clearInterval(clockTimer)
})
</script>

<template>
  <section class="page home">
    <div class="home__intro">
      <img src="/hexon-logo.png" alt="HEXON - Hurtownia sprzętu komputerowego" class="home__logo" />

      <p class="home__eyebrow">Hurtownia sprzętu komputerowego</p>
      <h1 class="home__title">HEXON</h1>
      <p class="home__text">
        Profesjonalna hurtownia B2B - katalog produktów IT, stany magazynowe i obsługa partnerów
        handlowych w jednym miejscu.
      </p>

      <RouterLink :to="{ name: 'products' }" class="btn btn-primary">Przeglądaj produkty</RouterLink>
    </div>

    <div class="home__boxes">
      <article class="info-box">
        <h2 class="info-box__title">Katalog produktów</h2>
        <div v-if="loading" class="info-box__state">Ładowanie danych…</div>
        <p v-else-if="error" class="info-box__state info-box__state--error">{{ error.message }}</p>
        <div v-else class="info-box__stats">
          <div class="info-box__stat">
            <span class="info-box__value">{{ totalProducts }}</span>
            <span class="info-box__label">Produktów w katalogu</span>
          </div>
          <div class="info-box__stat">
            <span class="info-box__value info-box__value--accent">{{ availableProducts }}</span>
            <span class="info-box__label">Dostępnych</span>
          </div>
        </div>
      </article>

      <article class="info-box">
        <h2 class="info-box__title">Data i godzina</h2>
        <div class="info-box__datetime">
          <span class="info-box__date">{{ formattedDate }}</span>
          <span class="info-box__time">{{ formattedTime }}</span>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.5rem;
  padding-top: 1rem;
}

.home__intro {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 640px;
}

.home__logo {
  width: min(100%, 280px);
  height: auto;
  margin-bottom: 1.5rem;
}

.home__eyebrow {
  margin: 0 0 0.35rem;
  color: var(--color-primary);
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.home__title {
  margin: 0 0 0.75rem;
  font-size: clamp(2rem, 5vw, 2.75rem);
  line-height: 1.1;
  letter-spacing: 0.04em;
}

.home__text {
  margin: 0 0 1.5rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

.home__boxes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  width: min(100%, 720px);
}

.info-box {
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-surface);
  text-align: center;
}

.info-box__title {
  margin: 0 0 1.25rem;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-box__stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.info-box__stat {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.info-box__value {
  font-size: 2rem;
  font-weight: 800;
  line-height: 1;
  color: var(--color-text);
}

.info-box__value--accent {
  color: var(--color-primary);
}

.info-box__label {
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.info-box__state {
  color: var(--color-text-muted);
  font-size: 0.95rem;
}

.info-box__state--error {
  color: var(--color-danger);
}

.info-box__datetime {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.info-box__date {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text);
  text-transform: capitalize;
}

.info-box__time {
  font-size: 2rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--color-primary);
  line-height: 1;
}

@media (max-width: 640px) {
  .home__boxes {
    grid-template-columns: 1fr;
  }

  .info-box__stats {
    grid-template-columns: 1fr;
  }
}
</style>
