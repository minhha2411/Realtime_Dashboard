import { io, Socket } from 'socket.io-client'
import { useAuthStore } from '@/stores/auth.store'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000'

class SocketService {
  private socket: Socket | null = null
  private isConnected = false

  connect(): Socket {
    if (this.socket?.connected) {
      return this.socket
    }

    const token = useAuthStore.getState().token

    this.socket = io(SOCKET_URL, {
      auth: {
        token,
      },
      transports: ['websocket', 'polling'],
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    })

    this.socket.on('connect', () => {
      console.log('Socket connected:', this.socket?.id)
      this.isConnected = true
    })

    this.socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason)
      this.isConnected = false
    })

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error.message)
    })

    return this.socket
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
      this.isConnected = false
    }
  }

  getSocket(): Socket | null {
    return this.socket
  }

  isSocketConnected(): boolean {
    return this.isConnected
  }

  // Emit event
  emit(event: string, data?: unknown): void {
    if (this.socket?.connected) {
      this.socket.emit(event, data)
    } else {
      console.warn('Socket not connected. Cannot emit:', event)
    }
  }

  // Listen to event
  on(event: string, callback: (...args: unknown[]) => void): void {
    if (this.socket) {
      this.socket.on(event, callback)
    }
  }

  // Remove listener
  off(event: string, callback?: (...args: unknown[]) => void): void {
    if (this.socket) {
      this.socket.off(event, callback)
    }
  }

  // Join a room
  joinRoom(room: string): void {
    this.emit('join-room', room)
  }

  // Leave a room
  leaveRoom(room: string): void {
    this.emit('leave-room', room)
  }
}

export const socketService = new SocketService()

// Socket event types for type safety
export interface SocketEvents {
  // Dashboard events
  'dashboard:stats-update': (data: DashboardStatsUpdate) => void
  'dashboard:new-user': (data: NewUserEvent) => void
  'dashboard:new-order': (data: NewOrderEvent) => void
  
  // Notification events
  'notification:new': (data: NotificationEvent) => void
  
  // Chat events
  'chat:message': (data: ChatMessageEvent) => void
  'chat:typing': (data: ChatTypingEvent) => void
}

// Event data types
export interface DashboardStatsUpdate {
  totalUsers: number
  totalOrders: number
  totalRevenue: number
  activeUsers: number
}

export interface NewUserEvent {
  id: string
  name: string
  email: string
  createdAt: string
}

export interface NewOrderEvent {
  id: string
  userId: string
  amount: number
  status: string
  createdAt: string
}

export interface NotificationEvent {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  createdAt: string
}

export interface ChatMessageEvent {
  id: string
  userId: string
  message: string
  createdAt: string
}

export interface ChatTypingEvent {
  userId: string
  isTyping: boolean
}
