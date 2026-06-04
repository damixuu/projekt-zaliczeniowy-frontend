import apiClient from '@/api/axios'
import type { Product, ProductCreateDto, ProductUpdateDto } from '@/types/product'

/**
 * Serwis API produktów — mapowanie na endpointy .NET Web Core API + EF.
 *
 * Oczekiwane endpointy back-endu:
 *   GET    /api/products          — lista produktów
 *   GET    /api/products/{id}     — pojedynczy produkt
 *   POST   /api/products          — utworzenie
 *   PUT    /api/products/{id}     — aktualizacja
 *   DELETE /api/products/{id}     — usunięcie
 */
export const productsApi = {
  async getAll(): Promise<Product[]> {
    const { data } = await apiClient.get<Product[]>('/products')
    return data
  },

  async getById(id: number): Promise<Product> {
    const { data } = await apiClient.get<Product>(`/products/${id}`)
    return data
  },

  async create(payload: ProductCreateDto): Promise<Product> {
    const { data } = await apiClient.post<Product>('/products', payload)
    return data
  },

  async update(id: number, payload: ProductUpdateDto): Promise<Product> {
    const { data } = await apiClient.put<Product>(`/products/${id}`, payload)
    return data
  },

  async remove(id: number): Promise<void> {
    await apiClient.delete(`/products/${id}`)
  },
}
