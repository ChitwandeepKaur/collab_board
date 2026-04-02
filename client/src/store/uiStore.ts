import { create } from 'zustand';

interface UIState {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  activePanel: 'chat' | 'properties' | null;
  setActivePanel: (panel: 'chat' | 'properties' | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  activePanel: null,
  setActivePanel: (panel) => set({ activePanel: panel }),
}));
