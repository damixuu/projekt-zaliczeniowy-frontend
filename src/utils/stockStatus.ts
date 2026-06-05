export type StockAvailabilityLevel = 'unavailable' | 'low' | 'medium' | 'high'

export function getStockAvailabilityLevel(stockQuantity: number): StockAvailabilityLevel {
  if (stockQuantity <= 0) return 'unavailable'
  if (stockQuantity < 5) return 'low'
  if (stockQuantity < 10) return 'medium'
  return 'high'
}

export function getAvailabilityLabel(stockQuantity: number): string {
  switch (getStockAvailabilityLevel(stockQuantity)) {
    case 'unavailable':
      return 'Niedostępny'
    case 'low':
      return 'Mała ilość'
    case 'medium':
      return 'Średnia ilość'
    case 'high':
      return 'Dostępny'
  }
}

export function getAvailabilityColor(stockQuantity: number): string {
  switch (getStockAvailabilityLevel(stockQuantity)) {
    case 'unavailable':
      return 'var(--color-text-muted)'
    case 'low':
      return 'var(--color-danger)'
    case 'medium':
      return 'var(--color-warning)'
    case 'high':
      return 'var(--color-success)'
  }
}

export function isProductInStock(stockQuantity: number): boolean {
  return stockQuantity > 0
}

export function getStockLabel(stockQuantity: number): string {
  if (stockQuantity <= 0) return 'Brak na stanie'
  if (stockQuantity < 5) return `Mała ilość: ${stockQuantity} szt.`
  if (stockQuantity < 10) return `Średnia ilość: ${stockQuantity} szt.`
  return `Na stanie: ${stockQuantity} szt.`
}
