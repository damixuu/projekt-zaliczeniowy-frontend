import { computed } from 'vue'
import { useRoute } from 'vue-router'

export function useRouteProductId(propId?: string) {
  const route = useRoute()

  return computed(() => {
    const raw = propId ?? (route.params.id as string | undefined)
    const parsed = Number(raw)
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null
  })
}
