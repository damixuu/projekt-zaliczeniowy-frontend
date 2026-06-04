import axios, { type AxiosError, type AxiosInstance } from 'axios'
import type { ApiError } from '@/types/product'

const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 15000,
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    const apiError: ApiError = {
      message:
        error.response?.data?.message ??
        error.message ??
        'Wystąpił nieoczekiwany błąd podczas komunikacji z serwerem',
      statusCode: error.response?.status,
      errors: error.response?.data?.errors,
    }

    return Promise.reject(apiError)
  },
)

export default apiClient
