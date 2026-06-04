import { reactive, ref, watch, type Ref } from 'vue'
import {
  hasValidationErrors,
  validateProductForm,
  type ValidationErrors,
} from '@/utils/validation'
import type { ProductCreateDto } from '@/types/product'

interface UseProductFormOptions {
  initialData: ProductCreateDto
}

interface UseProductFormReturn {
  formData: ProductCreateDto
  errors: Ref<ValidationErrors<ProductCreateDto>>
  isValid: Ref<boolean>
  validate: () => boolean
  reset: () => void
}

/**
 * Composable walidacji formularza produktu (TypeScript).
 */
export function useProductForm(options: UseProductFormOptions): UseProductFormReturn {
  const formData = reactive<ProductCreateDto>({ ...options.initialData })
  const errors = ref<ValidationErrors<ProductCreateDto>>({})
  const isValid = ref(false)

  function validate(): boolean {
    errors.value = validateProductForm(formData)
    isValid.value = !hasValidationErrors(errors.value)
    return isValid.value
  }

  function reset(): void {
    Object.assign(formData, options.initialData)
    errors.value = {}
    isValid.value = false
  }

  watch(
    formData,
    () => {
      if (Object.keys(errors.value).length > 0) {
        validate()
      }
    },
    { deep: true },
  )

  return {
    formData,
    errors,
    isValid,
    validate,
    reset,
  }
}
