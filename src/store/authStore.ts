import { create } from 'zustand';
import { UserProfile } from '@/types/user';

interface AuthState {
  user: UserProfile | null;
  firebaseUser: { uid: string; email: string | null } | null;
  loading: boolean;
  initialized: boolean;
  setUser: (user: UserProfile | null) => void;
  setFirebaseUser: (user: { uid: string; email: string | null } | null) => void;
  setLoading: (loading: boolean) => void;
  setInitialized: (initialized: boolean) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  firebaseUser: null,
  loading: true,
  initialized: false,
  setUser: (user) => set({ user }),
  setFirebaseUser: (firebaseUser) => set({ firebaseUser }),
  setLoading: (loading) => set({ loading }),
  setInitialized: (initialized) => set({ initialized }),
  reset: () => set({ user: null, firebaseUser: null, loading: false }),
}));
