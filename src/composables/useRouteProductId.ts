import { computed } from 'vue'
import { useRoute } from 'vue-router'

/** Parsuje ID produktu z props routera (props: true) lub z route.params. */
export function useRouteProductId(propId?: string) {
  const route = useRoute()

  return computed(() => {
    const raw = propId ?? (route.params.id as string | undefined)
    const parsed = Number(raw)
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null
  })
}
