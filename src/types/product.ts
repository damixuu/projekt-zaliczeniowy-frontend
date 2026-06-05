export interface Product {
  id: number
  name: string
  category: ProductCategory
  manufacturer: string
  sku: string
  price: number
  stockQuantity: number
  description: string
  isAvailable: boolean
}

export type ProductCategory =
  | 'Procesory'
  | 'Płyty główne'
  | 'Karty graficzne'
  | 'Pamięć RAM'
  | 'Dyski'
  | 'Obudowy'
  | 'Zasilacze'
  | 'Monitory'
  | 'Akcesoria'

export interface ProductCreateDto {
  name: string
  category: ProductCategory
  manufacturer: string
  sku: string
  price: number
  stockQuantity: number
  description: string
  isAvailable: boolean
}

export type ProductUpdateDto = ProductCreateDto

export interface ApiError {
  message: string
  statusCode?: number
  errors?: Record<string, string[]>
}

/** Ta sama lista co HurtowniaApi/Validation/ProductCategories.cs */
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Procesory',
  'Płyty główne',
  'Karty graficzne',
  'Pamięć RAM',
  'Dyski',
  'Obudowy',
  'Zasilacze',
  'Monitory',
  'Akcesoria',
]

export function createEmptyProduct(): ProductCreateDto {
  return {
    name: '',
    category: 'Procesory',
    manufacturer: '',
    sku: '',
    price: 0,
    stockQuantity: 0,
    description: '',
    isAvailable: true,
  }
}

export function productToCreateDto(product: Product): ProductCreateDto {
  return {
    name: product.name,
    category: product.category,
    manufacturer: product.manufacturer,
    sku: product.sku,
    price: product.price,
    stockQuantity: product.stockQuantity,
    description: product.description,
    isAvailable: product.isAvailable,
  }
}
