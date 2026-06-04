<script setup lang="ts">
import { RouterLink } from 'vue-router'

const navLinks = [
  { name: 'home', label: 'Start' },
  { name: 'products', label: 'Produkty' },
  { name: 'about', label: 'O aplikacji' },
] as const
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner">
      <RouterLink to="/" class="app-header__brand">
        <span class="app-header__logo">PC</span>
        <div>
          <strong>Hurtownia IT</strong>
          <small>Sprzęt komputerowy B2B</small>
        </div>
      </RouterLink>

      <nav class="app-header__nav">
        <RouterLink
          v-for="link in navLinks"
          :key="link.name"
          :to="{ name: link.name }"
          class="app-header__link"
          active-class="app-header__link--active"
        >
          {{ link.label }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid var(--color-border);
  background: rgb(255 255 255 / 92%);
  backdrop-filter: blur(8px);
}

.app-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.85rem 1.25rem;
}

.app-header__brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: inherit;
  text-decoration: none;
}

.app-header__brand small {
  display: block;
  color: var(--color-text-muted);
  font-size: 0.75rem;
}

.app-header__logo {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--color-primary), #1d4ed8);
  color: #fff;
  font-weight: 800;
}

.app-header__nav {
  display: flex;
  gap: 0.35rem;
}

.app-header__link {
  padding: 0.5rem 0.85rem;
  border-radius: 999px;
  color: var(--color-text-muted);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
}

.app-header__link--active,
.app-header__link:hover {
  color: var(--color-primary);
  background: rgb(37 99 235 / 8%);
}
</style>
