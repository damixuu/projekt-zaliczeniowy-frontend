# HEXON — Hurtownia Sprzętu Komputerowego

Aplikacja front-end Vue 3 + TypeScript dla hurtowni sprzętu komputerowego (B2B).

## Uruchomienie (kolejność E2E)

1. **Back-end** — w katalogu `HurtowniaApi` uruchom API:
   ```bash
   dotnet run --launch-profile https
   ```
   Domyślnie: `http://localhost:5001` (HTTP) oraz `https://localhost:7001` (HTTPS).

2. **Front-end** — w tym katalogu:

```bash
npm install
npm run dev
```

Aplikacja startuje pod adresem `http://localhost:5173`.  
Proxy Vite przekierowuje `/api` na `http://localhost:5001` — dane z API ładują się na `/produkty` oraz widokach szczegółów/edycji (wymagany uruchomiony back-end).

## Konfiguracja API

W pliku `.env`:

```
VITE_API_BASE_URL=/api
```

Proxy w `vite.config.ts` przekierowuje `/api` na `http://localhost:5001`.

### Endpointy back-endu

| Metoda | Endpoint | Opis |
|--------|----------|------|
| GET | `/api/products` | Lista produktów |
| GET | `/api/products/{id}` | Pojedynczy produkt |
| POST | `/api/products` | Utworzenie produktu |
| PUT | `/api/products/{id}` | Aktualizacja produktu |
| DELETE | `/api/products/{id}` | Usunięcie produktu |

## Struktura projektu

```
src/
├── api/              # Axios + serwisy API
├── assets/           # Style globalne
├── components/
│   ├── forms/        # FormModal, FormInput (v-model)
│   ├── layout/       # AppHeader, AppLayout
│   └── products/     # ProductCard, ProductList, ProductListFiltered, ProductForm
├── composables/      # useProducts, useProduct, useProductForm, useRouteProductId
├── router/           # Vue Router
├── types/            # Interfejsy TypeScript
├── utils/            # Walidacja, apiError, stockStatus
└── views/            # Home, Products, ProductDetail, ProductEdit, About
```

## Widoki i trasy

| Trasa | Widok | Opis |
|-------|-------|------|
| `/` | `Home.vue` | Start, liczniki katalogu |
| `/produkty` | `Products.vue` | Katalog z filtrem kategorii i CRUD |
| `/produkty/:id` | `ProductDetail.vue` | Szczegóły produktu |
| `/produkty/:id/edycja` | `ProductEdit.vue` | Edycja produktu |
| `/o-firmie` | `About.vue` | O firmie HEXON |
| `/o-aplikacji` | — | Przekierowanie na `/o-firmie` |

## Skrypty

```bash
npm run dev        # serwer deweloperski
npm run build      # build produkcyjny
npm run preview    # podgląd buildu
npm run type-check # sprawdzenie typów
```
