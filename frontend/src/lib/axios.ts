import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/stores/auth.store'

// API Base URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

// Create axios instance
export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

// Request interceptor - Add auth token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().token
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - Handle errors globally
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config
    
    // Handle 401 Unauthorized - Token expired
    if (error.response?.status === 401) {
      const authStore = useAuthStore.getState()
      
      // Try to refresh token
      if (authStore.refreshToken && originalRequest) {
        try {
          const response = await axios.post(`${API_URL}/auth/refresh`, {
            refreshToken: authStore.refreshToken,
          })
          
          const { accessToken, refreshToken } = response.data
          
          // Update tokens in store
          authStore.setTokens(accessToken, refreshToken)
          
          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`
          return apiClient(originalRequest)
        } catch {
          // Refresh failed - logout user
          authStore.logout()
          window.location.href = '/login'
        }
      } else {
        // No refresh token - logout user
        authStore.logout()
        window.location.href = '/login'
      }
    }
    
    return Promise.reject(error)
  }
)

// API Error type
export interface ApiError {
  message: string
  statusCode: number
  error?: string
}

// Helper to extract error message
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message || 'An error occurred'
  }
  if (error instanceof Error) {
    return error.message
  }
  return 'An unexpected error occurred'
}
