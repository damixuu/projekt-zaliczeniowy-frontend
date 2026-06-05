<script setup lang="ts">
const contactDetails = [
  { label: 'Telefon', value: '(000-000-000)', href: 'tel:000000000' },
  { label: 'E-mail', value: 'test@gmail.com', href: 'mailto:test@gmail.com' },
  { label: 'Godziny pracy', value: 'pon.-pt. 8:00-16:00', href: undefined },
  { label: 'Obsługa B2B', value: 'wsparcie dla partnerów handlowych', href: undefined },
] as const

const strengths = [
  'Ponad 500 aktywnych partnerów w całej Polsce',
  'Szybka realizacja zamówień i przejrzyste stany magazynowe',
  'Konkurencyjne ceny i stała dostępność popularnych kategorii IT',
  'Wieloletnie relacje z producentami i dystrybutorami',
] as const
</script>

<template>
  <section class="page">
    <h1>O firmie</h1>

    <div class="about-hero">
      <p class="intro">
        <strong>HEXON</strong> to hurtownia sprzętu komputerowego działająca w modelu B2B. Od lat
        wspieramy sklepy, integratorów i firmy IT w zaopatrzeniu - od podzespołów PC po akcesoria
        biurowe. Nasz katalog online ułatwia przeglądanie oferty, sprawdzanie dostępności i zarządzanie
        asortymentem w jednym miejscu.
      </p>

      <figure class="about-hero__figure">
        <img
          src="/about-company.jpg"
          alt="Magazyn hurtowni HEXON ze sprzętem komputerowym"
          class="about-hero__image"
        />
      </figure>
    </div>

    <div class="about-grid">
      <section class="about-card">
        <h2>Nasza historia</h2>
        <p class="about-card__text">
          Firmę założyliśmy w 2010 roku jako niewielki punkt komputerowy w centrum miasta. Z czasem
          rozwinęliśmy się w hurtownię obsługującą partnerów w całym kraju - dziś HEXON łączy
          doświadczenie zespołu z nowoczesnymi narzędziami logistycznymi i cyfrowym katalogiem
          produktów.
        </p>
        <p class="about-card__text">
          Stawiamy na stabilne dostawy, uczciwe warunki współpracy i rozwój oferty wraz z trendami
          rynku IT - od procesorów i kart graficznych po monitory i zasilacze.
        </p>
      </section>

      <section class="about-card">
        <h2>Zadowoleni klienci</h2>
        <p class="about-card__text">
          Zaufanie partnerów to dla nas priorytet. Regularnie zbieramy opinie i dostosowujemy
          procesy do oczekiwań firm, z którymi współpracujemy - w ostatniej ankiecie
          <strong>94% klientów</strong> oceniło współpracę z HEXON pozytywnie, a wielu partnerów
          poleca nas dalej w branży.
        </p>
        <ul class="about-card__list">
          <li v-for="item in strengths" :key="item">{{ item }}</li>
        </ul>
      </section>
    </div>

    <section class="about-card">
      <h2>Kontakt</h2>
      <dl class="contact-list">
        <div v-for="item in contactDetails" :key="item.label">
          <dt>{{ item.label }}</dt>
          <dd>
            <a v-if="item.href" :href="item.href" class="contact-link">{{ item.value }}</a>
            <span v-else>{{ item.value }}</span>
          </dd>
        </div>
      </dl>
    </section>

    <section class="about-card about-card--support">
      <h2>Wsparcie aplikacji</h2>
      <p class="about-card__text">
        W razie problemów z aplikacją prosimy o kontakt pod numerem:
        <a href="tel:000000000" class="contact-link">(000-000-000)</a>
        lub mailowo na
        <a href="mailto:test@gmail.com" class="contact-link">test@gmail.com</a>.
      </p>
    </section>
  </section>
</template>

<style scoped>
.intro {
  margin: 0;
  color: var(--color-text-muted);
  line-height: 1.65;
}

.about-hero {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 1.5rem;
  align-items: center;
  margin-bottom: 1.5rem;
}

.about-hero__figure {
  margin: 0;
}

.about-hero__image {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 260px;
  max-height: 320px;
  object-fit: cover;
  border-radius: 16px;
  border: 1px solid var(--color-border);
  box-shadow: 0 16px 32px rgb(15 23 42 / 10%);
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

.about-card__text {
  margin: 0 0 0.85rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

.about-card__text:last-child {
  margin-bottom: 0;
}

.about-card__list {
  margin: 0;
  padding-left: 1.2rem;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.contact-list div {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 0.5rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.contact-list div:last-child {
  border-bottom: none;
}

.contact-list dt {
  color: var(--color-text-muted);
  font-size: 0.85rem;
}

.contact-list dd {
  margin: 0;
  font-weight: 600;
}

.contact-link {
  color: var(--color-primary);
  text-decoration: none;
}

.contact-link:hover {
  text-decoration: underline;
}

.about-card--support {
  margin-top: 1rem;
  background: rgb(37 99 235 / 6%);
  border-color: rgb(37 99 235 / 20%);
}

.about-card--support .about-card__text {
  margin: 0;
}

@media (max-width: 768px) {
  .about-hero {
    grid-template-columns: 1fr;
  }

  .about-hero__image {
    min-height: 220px;
    max-height: none;
  }

  .about-grid {
    grid-template-columns: 1fr;
  }

  .contact-list div {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>
