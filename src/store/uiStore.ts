import { create } from 'zustand';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

interface UIState {
  toasts: Toast[];
  isModalOpen: boolean;
  modalContent: string | null;
  isSidebarOpen: boolean;
  globalLoading: boolean;
  addToast: (message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;
  openModal: (content?: string) => void;
  closeModal: () => void;
  setSidebarOpen: (open: boolean) => void;
  setGlobalLoading: (loading: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  toasts: [],
  isModalOpen: false,
  modalContent: null,
  isSidebarOpen: false,
  globalLoading: false,
  addToast: (message, type = 'info') => {
    const id = Date.now().toString();
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    }, 4000);
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
  openModal: (content) => set({ isModalOpen: true, modalContent: content ?? null }),
  closeModal: () => set({ isModalOpen: false, modalContent: null }),
  setSidebarOpen: (isSidebarOpen) => set({ isSidebarOpen }),
  setGlobalLoading: (globalLoading) => set({ globalLoading }),
}));
