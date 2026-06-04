<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
</script>

<template>
  <div class="app-layout">
    <AppHeader />
    <main class="app-layout__main">
      <slot />
    </main>
    <footer class="app-layout__footer">
      <p>&copy; {{ new Date().getFullYear() }} Hurtownia Sprzętu Komputerowego — aplikacja biznesowa Vue 3</p>
    </footer>
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
}

.app-layout__main {
  flex: 1;
  width: min(100%, 1200px);
  margin: 0 auto;
  padding: 1.5rem 1.25rem 2.5rem;
}

.app-layout__footer {
  padding: 1rem 1.25rem;
  border-top: 1px solid var(--color-border);
  text-align: center;
  color: var(--color-text-muted);
  font-size: 0.85rem;
}
</style>
