import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/axios'
import { queryKeys } from '@/lib/react-query'
import type { AnalyticsOverview, PerformanceMetrics } from './api.types'

// Date range type
interface DateRange {
  from: string
  to: string
}

// ==================== API Functions ====================

const analyticsApi = {
  getOverview: async (dateRange: DateRange): Promise<AnalyticsOverview> => {
    const response = await apiClient.get<AnalyticsOverview>('/analytics/overview', {
      params: dateRange,
    })
    return response.data
  },

  getTrafficData: async (dateRange: DateRange): Promise<{
    labels: string[]
    pageViews: number[]
    visitors: number[]
  }> => {
    const response = await apiClient.get('/analytics/traffic', {
      params: dateRange,
    })
    return response.data
  },

  getPerformanceMetrics: async (): Promise<PerformanceMetrics> => {
    const response = await apiClient.get<PerformanceMetrics>('/analytics/performance')
    return response.data
  },

  getTopPages: async (limit: number = 10): Promise<{
    path: string
    views: number
    avgTime: number
  }[]> => {
    const response = await apiClient.get('/analytics/top-pages', {
      params: { limit },
    })
    return response.data
  },

  getGeographicData: async (): Promise<{
    country: string
    visitors: number
    percentage: number
  }[]> => {
    const response = await apiClient.get('/analytics/geographic')
    return response.data
  },
}

// ==================== React Query Hooks ====================

// Analytics Overview
export function useAnalyticsOverview(dateRange: DateRange) {
  return useQuery({
    queryKey: queryKeys.analytics.overview(dateRange),
    queryFn: () => analyticsApi.getOverview(dateRange),
    enabled: !!dateRange.from && !!dateRange.to,
  })
}

// Traffic Data for charts
export function useTrafficData(dateRange: DateRange) {
  return useQuery({
    queryKey: queryKeys.analytics.traffic(dateRange),
    queryFn: () => analyticsApi.getTrafficData(dateRange),
    enabled: !!dateRange.from && !!dateRange.to,
  })
}

// Performance Metrics
export function usePerformanceMetrics() {
  return useQuery({
    queryKey: queryKeys.analytics.performance(),
    queryFn: analyticsApi.getPerformanceMetrics,
    refetchInterval: 30 * 1000, // Refresh every 30 seconds
  })
}

// Top Pages
export function useTopPages(limit: number = 10) {
  return useQuery({
    queryKey: [...queryKeys.analytics.all, 'top-pages', limit],
    queryFn: () => analyticsApi.getTopPages(limit),
  })
}

// Geographic Data
export function useGeographicData() {
  return useQuery({
    queryKey: [...queryKeys.analytics.all, 'geographic'],
    queryFn: analyticsApi.getGeographicData,
  })
}
