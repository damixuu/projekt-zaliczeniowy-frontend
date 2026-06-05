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
        <img src="/hexon-logo.png" alt="HEXON" class="app-header__logo" />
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
  padding: 0.65rem 1.25rem;
}

.app-header__brand {
  display: flex;
  align-items: center;
  color: inherit;
  text-decoration: none;
}

.app-header__logo {
  height: 44px;
  width: auto;
  display: block;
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
