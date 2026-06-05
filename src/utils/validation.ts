import type { ProductCreateDto } from '@/types/product'
import { PRODUCT_CATEGORIES } from '@/types/product'

export type ValidationErrors<T> = Partial<Record<keyof T, string>>

const MAX_NAME_LENGTH = 200
const MAX_MANUFACTURER_LENGTH = 100
const MAX_DESCRIPTION_LENGTH = 2000

export function validateProductForm(data: ProductCreateDto): ValidationErrors<ProductCreateDto> {
  const errors: ValidationErrors<ProductCreateDto> = {}

  if (!data.name.trim()) {
    errors.name = 'Nazwa produktu jest wymagana'
  } else if (data.name.trim().length < 3) {
    errors.name = 'Nazwa musi mieć co najmniej 3 znaki'
  } else if (data.name.trim().length > MAX_NAME_LENGTH) {
    errors.name = `Nazwa może mieć maksymalnie ${MAX_NAME_LENGTH} znaków`
  }

  if (!data.manufacturer.trim()) {
    errors.manufacturer = 'Producent jest wymagany'
  } else if (data.manufacturer.trim().length > MAX_MANUFACTURER_LENGTH) {
    errors.manufacturer = `Producent może mieć maksymalnie ${MAX_MANUFACTURER_LENGTH} znaków`
  }

  if (!data.sku.trim()) {
    errors.sku = 'SKU jest wymagane'
  } else if (!/^[A-Z0-9-]{3,20}$/i.test(data.sku)) {
    errors.sku = 'SKU: 3-20 znaków alfanumerycznych lub myślnik'
  }

  if (!PRODUCT_CATEGORIES.includes(data.category)) {
    errors.category = 'Wybierz poprawną kategorię'
  }

  if (data.price <= 0) {
    errors.price = 'Cena musi być większa od zera'
  }

  if (data.stockQuantity < 0) {
    errors.stockQuantity = 'Stan magazynowy nie może być ujemny'
  }

  if (!data.description.trim()) {
    errors.description = 'Opis jest wymagany'
  } else if (data.description.trim().length > MAX_DESCRIPTION_LENGTH) {
    errors.description = `Opis może mieć maksymalnie ${MAX_DESCRIPTION_LENGTH} znaków`
  }

  return errors
}

export function hasValidationErrors<T extends object>(errors: ValidationErrors<T>): boolean {
  return Object.keys(errors).length > 0
}

export function mapApiErrorsToForm<T extends object>(
  apiErrors: Record<string, string[]>,
): ValidationErrors<T> {
  const mapped: ValidationErrors<T> = {}

  for (const [key, messages] of Object.entries(apiErrors)) {
    if (messages?.length) {
      mapped[key as keyof T] = messages[0]
    }
  }

  return mapped
}
