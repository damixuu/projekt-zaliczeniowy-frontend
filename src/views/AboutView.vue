<script setup lang="ts">
const techStack = [
  { label: 'Framework', value: 'Vue 3 (Composition API)' },
  { label: 'Język', value: 'TypeScript' },
  { label: 'Routing', value: 'Vue Router' },
  { label: 'HTTP', value: 'Axios' },
  { label: 'Back-end', value: '.NET Web Core API + Entity Framework' },
] as const

const features = [
  'Szkielet Vue 3 + TypeScript — hurtownia sprzętu komputerowego (aplikacja biznesowa B2B)',
  'Wielostronicowa aplikacja: Start, Produkty, Szczegóły, Edycja, O aplikacji',
  'Axios + przygotowanie pod .NET Web Core API z Entity Framework',
  'GET listy i GET pojedynczego produktu (composables + AJAX)',
  'Composition API, komponenty zwykłe, composables',
  'Binding danych (v-model, props) i binding styli (:class, :style)',
  'FormModal — struktura okna formularza z uniwersalnym slotem',
  'FormInput — synchronizacja pola przez własny v-model',
  'ProductForm — produkt do edycji przekazany przez props',
  'Walidacja formularza w TypeScript',
] as const
</script>

<template>
  <section class="page">
    <h1>O aplikacji</h1>
    <p class="intro">
      Szkielet front-endu hurtowni sprzętu komputerowego — gotowy do podłączenia z back-endem
      opartym na ASP.NET Core Web API z Entity Framework.
    </p>

    <div class="about-grid">
      <section class="about-card">
        <h2>Stack technologiczny</h2>
        <dl>
          <div v-for="item in techStack" :key="item.label">
            <dt>{{ item.label }}</dt>
            <dd>{{ item.value }}</dd>
          </div>
        </dl>
      </section>

      <section class="about-card">
        <h2>Zaimplementowane wymagania</h2>
        <ul>
          <li v-for="feature in features" :key="feature">{{ feature }}</li>
        </ul>
      </section>
    </div>

    <section class="about-card about-card--api">
      <h2>Oczekiwane endpointy API</h2>
      <pre><code>GET    /api/products
GET    /api/products/{id}
POST   /api/products
PUT    /api/products/{id}
DELETE /api/products/{id}</code></pre>
    </section>
  </section>
</template>

<style scoped>
.intro {
  max-width: 70ch;
  color: var(--color-text-muted);
  line-height: 1.6;
}

.about-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin: 1.5rem 0;
}

.about-card {
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-surface);
}

.about-card h2 {
  margin: 0 0 1rem;
  font-size: 1rem;
}

.about-card dl div {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 0.5rem;
  padding: 0.35rem 0;
  border-bottom: 1px solid var(--color-border);
}

.about-card dt {
  color: var(--color-text-muted);
  font-size: 0.85rem;
}

.about-card dd {
  margin: 0;
  font-weight: 600;
}

.about-card ul {
  margin: 0;
  padding-left: 1.2rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.about-card--api pre {
  margin: 0;
  padding: 1rem;
  border-radius: 10px;
  background: #0f172a;
  color: #e2e8f0;
  overflow-x: auto;
  font-size: 0.85rem;
}

@media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
}
</style>
