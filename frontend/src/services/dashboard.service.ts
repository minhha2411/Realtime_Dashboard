import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { apiClient } from '@/lib/axios'
import { queryKeys } from '@/lib/react-query'
import { useSocket } from '@/hooks/use-socket'
import type { 
  DashboardStats, 
  ChartData, 
  RecentActivity 
} from './api.types'

// ==================== API Functions ====================

const dashboardApi = {
  getStats: async (): Promise<DashboardStats> => {
    const response = await apiClient.get<DashboardStats>('/dashboard/stats')
    return response.data
  },

  getChartData: async (type: 'revenue' | 'users' | 'orders', period: string = '7d'): Promise<ChartData> => {
    const response = await apiClient.get<ChartData>(`/dashboard/charts/${type}`, {
      params: { period },
    })
    return response.data
  },

  getRecentActivities: async (limit: number = 10): Promise<RecentActivity[]> => {
    const response = await apiClient.get<RecentActivity[]>('/dashboard/activities', {
      params: { limit },
    })
    return response.data
  },
}

// ==================== React Query Hooks ====================

// Get dashboard stats
export function useDashboardStats() {
  return useQuery({
    queryKey: queryKeys.dashboard.stats(),
    queryFn: dashboardApi.getStats,
    refetchInterval: 60 * 1000, // Refetch every minute
  })
}

// Get chart data
export function useDashboardChart(type: 'revenue' | 'users' | 'orders', period: string = '7d') {
  return useQuery({
    queryKey: [...queryKeys.dashboard.charts(), type, period],
    queryFn: () => dashboardApi.getChartData(type, period),
  })
}

// Get recent activities
export function useRecentActivities(limit: number = 10) {
  return useQuery({
    queryKey: [...queryKeys.dashboard.all, 'activities', limit],
    queryFn: () => dashboardApi.getRecentActivities(limit),
    refetchInterval: 30 * 1000, // Refetch every 30 seconds
  })
}

// Real-time dashboard stats with Socket.IO
export function useRealtimeDashboardStats() {
  const queryClient = useQueryClient()
  const { subscribe } = useSocket()

  // Initial data from API
  const query = useDashboardStats()

  // Subscribe to real-time updates
  useEffect(() => {
    const unsubscribe = subscribe('dashboard:stats-update', (data) => {
      // Update cache with real-time data
      queryClient.setQueryData(queryKeys.dashboard.stats(), (oldData: DashboardStats | undefined) => {
        if (!oldData) return data as DashboardStats
        return { ...oldData, ...data }
      })
    })

    return () => {
      unsubscribe()
    }
  }, [subscribe, queryClient])

  return query
}

// Real-time activities with Socket.IO
export function useRealtimeActivities(limit: number = 10) {
  const queryClient = useQueryClient()
  const { subscribe } = useSocket()

  // Initial data from API
  const query = useRecentActivities(limit)

  // Subscribe to real-time updates
  useEffect(() => {
    // Listen for new user signups
    const unsubNewUser = subscribe('dashboard:new-user', (userData) => {
      queryClient.setQueryData(
        [...queryKeys.dashboard.all, 'activities', limit],
        (oldData: RecentActivity[] | undefined) => {
          const newActivity: RecentActivity = {
            id: crypto.randomUUID(),
            type: 'user_signup',
            message: `New user signed up: ${(userData as { name: string }).name}`,
            createdAt: new Date().toISOString(),
            metadata: userData as Record<string, unknown>,
          }
          
          if (!oldData) return [newActivity]
          return [newActivity, ...oldData].slice(0, limit)
        }
      )
    })

    // Listen for new orders
    const unsubNewOrder = subscribe('dashboard:new-order', (orderData) => {
      queryClient.setQueryData(
        [...queryKeys.dashboard.all, 'activities', limit],
        (oldData: RecentActivity[] | undefined) => {
          const newActivity: RecentActivity = {
            id: crypto.randomUUID(),
            type: 'new_order',
            message: `New order placed: $${(orderData as { amount: number }).amount}`,
            createdAt: new Date().toISOString(),
            metadata: orderData as Record<string, unknown>,
          }
          
          if (!oldData) return [newActivity]
          return [newActivity, ...oldData].slice(0, limit)
        }
      )
    })

    return () => {
      unsubNewUser()
      unsubNewOrder()
    }
  }, [subscribe, queryClient, limit])

  return query
}
