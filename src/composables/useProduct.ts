import { ref, type Ref } from 'vue'
import { productsApi } from '@/api/productsApi'
import type { ApiError, Product } from '@/types/product'
import { toUserMessage } from '@/utils/apiError'

interface UseProductReturn {
  product: Ref<Product | null>
  loading: Ref<boolean>
  error: Ref<ApiError | null>
  fetchProduct: (id: number) => Promise<void>
}

/**
 * Composable do pobierania pojedynczego produktu (AJAX / Axios).
 */
export function useProduct(): UseProductReturn {
  const product = ref<Product | null>(null)
  const loading = ref(false)
  const error = ref<ApiError | null>(null)

  async function fetchProduct(id: number): Promise<void> {
    loading.value = true
    error.value = null

    try {
      product.value = await productsApi.getById(id)
    } catch (err) {
      const apiErr = err as ApiError
      error.value = { ...apiErr, message: toUserMessage(err, 'Nie znaleziono produktu.') }
      product.value = null
    } finally {
      loading.value = false
    }
  }

  return {
    product,
    loading,
    error,
    fetchProduct,
  }
}
