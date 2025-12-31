import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Stale time: 5 minutes
      staleTime: 5 * 60 * 1000,
      // Cache time: 10 minutes
      gcTime: 10 * 60 * 1000,
      // Retry 3 times on failure
      retry: 3,
      // Refetch on window focus
      refetchOnWindowFocus: false,
    },
    mutations: {
      // Retry once on failure
      retry: 1,
    },
  },
})

// Query Keys Factory - Best practice for managing query keys
export const queryKeys = {
  // Auth
  auth: {
    all: ['auth'] as const,
    me: () => [...queryKeys.auth.all, 'me'] as const,
  },
  
  // Users
  users: {
    all: ['users'] as const,
    lists: () => [...queryKeys.users.all, 'list'] as const,
    list: (filters: Record<string, unknown>) => [...queryKeys.users.lists(), filters] as const,
    details: () => [...queryKeys.users.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.users.details(), id] as const,
  },
  
  // Dashboard
  dashboard: {
    all: ['dashboard'] as const,
    stats: () => [...queryKeys.dashboard.all, 'stats'] as const,
    charts: () => [...queryKeys.dashboard.all, 'charts'] as const,
    realtimeData: () => [...queryKeys.dashboard.all, 'realtime'] as const,
  },
  
  // Analytics
  analytics: {
    all: ['analytics'] as const,
    overview: (dateRange: { from: string; to: string }) => 
      [...queryKeys.analytics.all, 'overview', dateRange] as const,
    traffic: (dateRange: { from: string; to: string }) => 
      [...queryKeys.analytics.all, 'traffic', dateRange] as const,
    performance: () => [...queryKeys.analytics.all, 'performance'] as const,
  },
  
  // Notifications
  notifications: {
    all: ['notifications'] as const,
    list: () => [...queryKeys.notifications.all, 'list'] as const,
    unreadCount: () => [...queryKeys.notifications.all, 'unread-count'] as const,
  },
}
