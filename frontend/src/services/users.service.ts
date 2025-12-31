import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient, getErrorMessage } from '@/lib/axios'
import { queryKeys } from '@/lib/react-query'
import { useToast } from '@/hooks/use-toast'
import type { 
  User, 
  CreateUserRequest, 
  UpdateUserRequest,
  PaginatedResponse 
} from './api.types'

// Query params for user list
interface UserListParams {
  page?: number
  limit?: number
  search?: string
  role?: string
  status?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

// ==================== API Functions ====================

const usersApi = {
  getUsers: async (params: UserListParams = {}): Promise<PaginatedResponse<User>> => {
    const response = await apiClient.get<PaginatedResponse<User>>('/users', { params })
    return response.data
  },

  getUserById: async (id: string): Promise<User> => {
    const response = await apiClient.get<User>(`/users/${id}`)
    return response.data
  },

  createUser: async (data: CreateUserRequest): Promise<User> => {
    const response = await apiClient.post<User>('/users', data)
    return response.data
  },

  updateUser: async ({ id, data }: { id: string; data: UpdateUserRequest }): Promise<User> => {
    const response = await apiClient.patch<User>(`/users/${id}`, data)
    return response.data
  },

  deleteUser: async (id: string): Promise<void> => {
    await apiClient.delete(`/users/${id}`)
  },
}

// ==================== React Query Hooks ====================

// Get users list with pagination and filters
export function useUsers(params: UserListParams = {}) {
  return useQuery({
    queryKey: queryKeys.users.list(params),
    queryFn: () => usersApi.getUsers(params),
    placeholderData: (previousData) => previousData, // Keep previous data while fetching
  })
}

// Get single user by ID
export function useUser(id: string) {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () => usersApi.getUserById(id),
    enabled: !!id,
  })
}

// Create user mutation
export function useCreateUser() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: usersApi.createUser,
    onSuccess: (newUser) => {
      // Invalidate users list to refetch
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() })
      
      toast({
        title: 'Tạo user thành công',
        description: `User ${newUser.name} đã được tạo!`,
      })
    },
    onError: (error) => {
      toast({
        title: 'Tạo user thất bại',
        description: getErrorMessage(error),
        variant: 'destructive',
      })
    },
  })
}

// Update user mutation
export function useUpdateUser() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: usersApi.updateUser,
    onSuccess: (updatedUser) => {
      // Update cache for this specific user
      queryClient.setQueryData(queryKeys.users.detail(updatedUser.id), updatedUser)
      
      // Invalidate users list
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() })
      
      toast({
        title: 'Cập nhật thành công',
        description: `User ${updatedUser.name} đã được cập nhật!`,
      })
    },
    onError: (error) => {
      toast({
        title: 'Cập nhật thất bại',
        description: getErrorMessage(error),
        variant: 'destructive',
      })
    },
  })
}

// Delete user mutation
export function useDeleteUser() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: usersApi.deleteUser,
    onSuccess: (_, deletedId) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: queryKeys.users.detail(deletedId) })
      
      // Invalidate users list
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() })
      
      toast({
        title: 'Xóa user thành công',
        description: 'User đã được xóa khỏi hệ thống!',
      })
    },
    onError: (error) => {
      toast({
        title: 'Xóa user thất bại',
        description: getErrorMessage(error),
        variant: 'destructive',
      })
    },
  })
}

// Prefetch user for optimistic loading
export function usePrefetchUser() {
  const queryClient = useQueryClient()
  
  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: queryKeys.users.detail(id),
      queryFn: () => usersApi.getUserById(id),
    })
  }
}
