// Common API types
export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export interface ApiResponse<T> {
  data: T
  message?: string
}

// Auth types
export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
}

export interface AuthResponse {
  user: {
    id: string
    email: string
    name: string
    avatar?: string
    role: 'admin' | 'user' | 'moderator'
    createdAt: string
  }
  accessToken: string
  refreshToken: string
}

// User types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'admin' | 'user' | 'moderator'
  status: 'active' | 'inactive' | 'banned'
  createdAt: string
  updatedAt: string
}

export interface CreateUserRequest {
  name: string
  email: string
  password: string
  role?: 'admin' | 'user' | 'moderator'
}

export interface UpdateUserRequest {
  name?: string
  email?: string
  avatar?: string
  role?: 'admin' | 'user' | 'moderator'
  status?: 'active' | 'inactive' | 'banned'
}

// Dashboard types
export interface DashboardStats {
  totalUsers: number
  totalOrders: number
  totalRevenue: number
  activeUsers: number
  growthRate: {
    users: number
    orders: number
    revenue: number
  }
}

export interface ChartData {
  labels: string[]
  datasets: {
    label: string
    data: number[]
    backgroundColor?: string
    borderColor?: string
  }[]
}

export interface RecentActivity {
  id: string
  type: 'user_signup' | 'new_order' | 'payment' | 'system'
  message: string
  createdAt: string
  metadata?: Record<string, unknown>
}

// Analytics types
export interface AnalyticsOverview {
  pageViews: number
  uniqueVisitors: number
  bounceRate: number
  avgSessionDuration: number
  topPages: {
    path: string
    views: number
  }[]
  trafficSources: {
    source: string
    visitors: number
    percentage: number
  }[]
}

export interface PerformanceMetrics {
  serverResponseTime: number
  databaseQueryTime: number
  cacheHitRate: number
  errorRate: number
  requestsPerSecond: number
}

// Notification types
export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  createdAt: string
}
