import type { ApiError } from '@/types/product'

export function toUserMessage(err: unknown, notFoundMessage = 'Nie znaleziono zasobu.'): string {
  const api = err as ApiError

  if (api.statusCode === 404) return notFoundMessage
  if (!api.statusCode && api.message?.includes('Network')) {
    return 'Brak połączenia z API. Uruchom back-end: dotnet run w katalogu HurtowniaApi.'
  }
  if (!api.statusCode) {
    return 'Serwer API jest niedostępny. Uruchom back-end i odśwież stronę.'
  }

  return api.message ?? 'Wystąpił błąd podczas komunikacji z serwerem.'
}
