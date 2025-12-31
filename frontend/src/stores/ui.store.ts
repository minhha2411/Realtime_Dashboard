import { create } from 'zustand'

// UI State interface
interface UIState {
  // Sidebar
  isSidebarOpen: boolean
  isSidebarCollapsed: boolean
  
  // Theme
  theme: 'light' | 'dark' | 'system'
  
  // Modal states
  isCommandPaletteOpen: boolean
  isSettingsModalOpen: boolean
  isUserMenuOpen: boolean
  
  // Loading states
  globalLoading: boolean
  loadingMessage: string | null
}

// UI Actions interface
interface UIActions {
  // Sidebar actions
  toggleSidebar: () => void
  setSidebarOpen: (isOpen: boolean) => void
  toggleSidebarCollapse: () => void
  setSidebarCollapsed: (isCollapsed: boolean) => void
  
  // Theme actions
  setTheme: (theme: 'light' | 'dark' | 'system') => void
  
  // Modal actions
  openCommandPalette: () => void
  closeCommandPalette: () => void
  openSettingsModal: () => void
  closeSettingsModal: () => void
  setUserMenuOpen: (isOpen: boolean) => void
  
  // Loading actions
  setGlobalLoading: (loading: boolean, message?: string) => void
}

type UIStore = UIState & UIActions

const initialState: UIState = {
  isSidebarOpen: true,
  isSidebarCollapsed: false,
  theme: 'system',
  isCommandPaletteOpen: false,
  isSettingsModalOpen: false,
  isUserMenuOpen: false,
  globalLoading: false,
  loadingMessage: null,
}

export const useUIStore = create<UIStore>((set) => ({
  ...initialState,

  // Sidebar actions
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
  toggleSidebarCollapse: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
  setSidebarCollapsed: (isCollapsed) => set({ isSidebarCollapsed: isCollapsed }),

  // Theme actions
  setTheme: (theme) => {
    set({ theme })
    // Apply theme to document
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')
    
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      root.classList.add(systemTheme)
    } else {
      root.classList.add(theme)
    }
  },

  // Modal actions
  openCommandPalette: () => set({ isCommandPaletteOpen: true }),
  closeCommandPalette: () => set({ isCommandPaletteOpen: false }),
  openSettingsModal: () => set({ isSettingsModalOpen: true }),
  closeSettingsModal: () => set({ isSettingsModalOpen: false }),
  setUserMenuOpen: (isOpen) => set({ isUserMenuOpen: isOpen }),

  // Loading actions
  setGlobalLoading: (loading, message) =>
    set({ globalLoading: loading, loadingMessage: message || null }),
}))
