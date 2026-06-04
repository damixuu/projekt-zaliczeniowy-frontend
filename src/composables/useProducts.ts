import { ref, type Ref } from 'vue'
import { productsApi } from '@/api/productsApi'
import type { ApiError, Product } from '@/types/product'

interface UseProductsReturn {
  products: Ref<Product[]>
  loading: Ref<boolean>
  error: Ref<ApiError | null>
  fetchProducts: () => Promise<void>
}

/**
 * Composable do pobierania listy produktów (AJAX / Axios).
 */
export function useProducts(): UseProductsReturn {
  const products = ref<Product[]>([])
  const loading = ref(false)
  const error = ref<ApiError | null>(null)

  async function fetchProducts(): Promise<void> {
    loading.value = true
    error.value = null

    try {
      products.value = await productsApi.getAll()
    } catch (err) {
      error.value = err as ApiError
      products.value = []
    } finally {
      loading.value = false
    }
  }

  return {
    products,
    loading,
    error,
    fetchProducts,
  }
}
