import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, getErrorMessage } from '@/lib/axios'
import { queryKeys } from '@/lib/react-query'
import { useAuthStore } from '@/stores/auth.store'
import { useToast } from '@/hooks/use-toast'
import type { 
  AuthResponse, 
  LoginRequest, 
  RegisterRequest,
  User 
} from './api.types'

// ==================== API Functions ====================

const authApi = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', data)
    return response.data
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/register', data)
    return response.data
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout')
  },

  getMe: async (): Promise<User> => {
    const response = await apiClient.get<User>('/auth/me')
    return response.data
  },

  refreshToken: async (refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> => {
    const response = await apiClient.post('/auth/refresh', { refreshToken })
    return response.data
  },
}

// ==================== React Query Hooks ====================

// Get current user
export function useCurrentUser() {
  const { isAuthenticated } = useAuthStore()

  return useQuery({
    queryKey: queryKeys.auth.me(),
    queryFn: authApi.getMe,
    enabled: isAuthenticated,
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

// Login mutation
export function useLogin() {
  const queryClient = useQueryClient()
  const { login } = useAuthStore()
  const { toast } = useToast()

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      // Store auth data
      login(data.user, data.accessToken, data.refreshToken)
      
      // Invalidate and refetch user data
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.all })
      
      toast({
        title: 'Đăng nhập thành công',
        description: `Chào mừng ${data.user.name}!`,
      })
    },
    onError: (error) => {
      toast({
        title: 'Đăng nhập thất bại',
        description: getErrorMessage(error),
        variant: 'destructive',
      })
    },
  })
}

// Register mutation
export function useRegister() {
  const queryClient = useQueryClient()
  const { login } = useAuthStore()
  const { toast } = useToast()

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      // Store auth data
      login(data.user, data.accessToken, data.refreshToken)
      
      // Invalidate and refetch user data
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.all })
      
      toast({
        title: 'Đăng ký thành công',
        description: 'Tài khoản của bạn đã được tạo!',
      })
    },
    onError: (error) => {
      toast({
        title: 'Đăng ký thất bại',
        description: getErrorMessage(error),
        variant: 'destructive',
      })
    },
  })
}

// Logout mutation
export function useLogout() {
  const queryClient = useQueryClient()
  const { logout } = useAuthStore()
  const { toast } = useToast()

  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      // Clear auth state
      logout()
      
      // Clear all queries
      queryClient.clear()
      
      toast({
        title: 'Đăng xuất thành công',
        description: 'Hẹn gặp lại bạn!',
      })
    },
    onError: () => {
      // Still logout even if API fails
      logout()
      queryClient.clear()
    },
  })
}
