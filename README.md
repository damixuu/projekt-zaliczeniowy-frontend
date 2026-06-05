# Hurtownia Sprzętu Komputerowego

Szkielet aplikacji front-end Vue 3 + TypeScript dla hurtowni sprzętu komputerowego (B2B).

## Uruchomienie (kolejność E2E)

1. **Back-end** — w katalogu `HurtowniaApi` uruchom API (np. `dotnet run`).  
   Domyślnie: `https://localhost:7001` (certyfikat deweloperski — zaakceptuj ostrzeżenie przeglądarki przy bezpośrednim teście API).

2. **Front-end** — w tym katalogu:

```bash
npm install
npm run dev
```

Aplikacja domyślnie startuje pod adresem `http://localhost:5173`.  
Proxy Vite przekierowuje `/api` na back-end — dane z API ładują się na `/produkty` oraz widokach szczegółów/edycji (wymagany uruchomiony back-end).

## Konfiguracja API (.NET Web Core)

W pliku `.env`:

```
VITE_API_BASE_URL=/api
```

Proxy w `vite.config.ts` przekierowuje `/api` na `https://localhost:7001` (domyślny port ASP.NET Core).

### Oczekiwane endpointy back-endu

| Metoda | Endpoint | Opis |
|--------|----------|------|
| GET | `/api/products` | Lista produktów |
| GET | `/api/products/{id}` | Pojedynczy produkt |
| POST | `/api/products` | Utworzenie produktu |
| PUT | `/api/products/{id}` | Aktualizacja produktu |
| DELETE | `/api/products/{id}` | Usunięcie produktu |

### Przykładowy model C# (EF)

```csharp
public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string Manufacturer { get; set; } = string.Empty;
    public string Sku { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public int StockQuantity { get; set; }
    public string Description { get; set; } = string.Empty;
    public bool IsAvailable { get; set; }
}
```

## Struktura projektu

```
src/
├── api/              # Axios + serwisy API
├── assets/           # Style globalne
├── components/
│   ├── forms/        # FormModal, FormInput (v-model)
│   ├── layout/       # Nagłówek, layout
│   └── products/     # ProductCard, ProductList, ProductForm
├── composables/      # useProducts, useProduct, useProductForm
├── router/           # Vue Router — widoki wielostronicowe
├── types/            # Interfejsy TypeScript
├── utils/            # Walidacja
└── views/            # Strony: Start, Produkty, Szczegóły, Edycja, O aplikacji
```

## Wymagania projektowe (checklista zaliczeniowa)

| Wymaganie | Realizacja w projekcie |
|-----------|------------------------|
| Szkielet front-end Vue 3 | `src/`, Vite, `package.json` |
| Temat: aplikacja biznesowa | Widok startowy B2B, katalog, edycja oferty |
| Tematyka: hurtownia sprzętu komputerowego | Produkty IT (CPU, RAM, GPU…), kategorie w `types/product.ts` |
| Kilka stron / widoków | `HomeView`, `ProductsView`, `ProductDetailView`, `ProductEditView`, `AboutView` |
| Podłączenie pod .NET Web Core API + EF (Axios) | `src/api/axios.ts`, `productsApi.ts`, proxy w `vite.config.ts` |
| Pobranie listy (GET) | `productsApi.getAll()` → `useProducts` / `fetchProducts()` |
| Pobranie pojedynczego elementu (GET) | `productsApi.getById()` → `useProduct` / `fetchProduct(id)` |
| AJAX pobierający dane | Composables wywołują Axios asynchronicznie przy `onMounted` |
| **Composition API** | Wszystkie komponenty: `<script setup lang="ts">` |
| **Komponenty zwykłe** | `components/forms`, `components/products`, `components/layout` |
| **Composables** | `useProducts`, `useProduct`, `useProductForm` |
| **Binding danych** | `v-model` w `FormInput` / `ProductForm`, `:product`, `:products` |
| **Binding styli** | `:class` i `:style` w `ProductCard`, `:style` w `ProductDetailView` |
| Okno formularza — uniwersalny slot | `FormModal.vue` — `<slot />` na treść, `<slot name="footer">` |
| Własny `v-model` pola formularza | `FormInput.vue` — `modelValue` / `update:modelValue` |
| Produkt do edycji przez props | `ProductForm.vue` — prop `product`, `ProductEditView` |
| **TypeScript** + walidacja | `types/product.ts`, `utils/validation.ts`, `useProductForm` |

## Skrypty

```bash
npm run dev        # serwer deweloperski
npm run build      # build produkcyjny
npm run preview    # podgląd buildu
npm run type-check # sprawdzenie typów
```
