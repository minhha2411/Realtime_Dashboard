import { useEffect, useRef, useCallback } from 'react'
import { socketService, type SocketEvents } from '@/lib/socket'
import { useAuthStore } from '@/stores/auth.store'

type EventName = keyof SocketEvents
type EventCallback<T extends EventName> = SocketEvents[T]

export function useSocket() {
  const { isAuthenticated } = useAuthStore()
  const connectedRef = useRef(false)

  // Connect on mount if authenticated
  useEffect(() => {
    if (isAuthenticated && !connectedRef.current) {
      socketService.connect()
      connectedRef.current = true
    }

    return () => {
      if (connectedRef.current) {
        socketService.disconnect()
        connectedRef.current = false
      }
    }
  }, [isAuthenticated])

  // Subscribe to an event
  const subscribe = useCallback(<T extends EventName>(
    event: T,
    callback: EventCallback<T>
  ) => {
    socketService.on(event, callback as (...args: unknown[]) => void)
    
    return () => {
      socketService.off(event, callback as (...args: unknown[]) => void)
    }
  }, [])

  // Emit an event
  const emit = useCallback((event: string, data?: unknown) => {
    socketService.emit(event, data)
  }, [])

  // Join a room
  const joinRoom = useCallback((room: string) => {
    socketService.joinRoom(room)
  }, [])

  // Leave a room
  const leaveRoom = useCallback((room: string) => {
    socketService.leaveRoom(room)
  }, [])

  return {
    socket: socketService.getSocket(),
    isConnected: socketService.isSocketConnected(),
    subscribe,
    emit,
    joinRoom,
    leaveRoom,
  }
}
