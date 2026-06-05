import { reactive, ref, watch, type Ref } from 'vue'
import {
  hasValidationErrors,
  mapApiErrorsToForm,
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
  reset: (data?: ProductCreateDto) => void
  setServerErrors: (apiErrors?: Record<string, string[]>) => void
}

/**
 * Composable walidacji formularza produktu (TypeScript).
 */
export function useProductForm(options: UseProductFormOptions): UseProductFormReturn {
  const formData = reactive<ProductCreateDto>({ ...options.initialData })
  const errors = ref<ValidationErrors<ProductCreateDto>>({})
  const isValid = ref(!hasValidationErrors(validateProductForm(formData)))

  function validate(): boolean {
    errors.value = validateProductForm(formData)
    isValid.value = !hasValidationErrors(errors.value)
    return isValid.value
  }

  function reset(data?: ProductCreateDto): void {
    Object.assign(formData, { ...(data ?? options.initialData) })
    errors.value = {}
    isValid.value = !hasValidationErrors(validateProductForm(formData))
  }

  function setServerErrors(apiErrors?: Record<string, string[]>): void {
    if (!apiErrors) return
    errors.value = { ...errors.value, ...mapApiErrorsToForm<ProductCreateDto>(apiErrors) }
    isValid.value = false
  }

  watch(
    formData,
    () => {
      const fieldErrors = validateProductForm(formData)
      isValid.value = !hasValidationErrors(fieldErrors)
      if (Object.keys(errors.value).length > 0) {
        errors.value = fieldErrors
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
    setServerErrors,
  }
}
