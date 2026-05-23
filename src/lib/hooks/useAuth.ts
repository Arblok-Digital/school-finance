'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from '@/lib/firebase/auth';
import { getUserProfile } from '@/lib/firebase/auth';
import { useAuthStore } from '@/store/authStore';
import { ROUTES } from '@/constants/routes';
import { ROLE_PERMISSIONS } from '@/constants/roles';
import { UserRole } from '@/types/user';

export function useAuth(requireAuth = true) {
  const { user, loading, initialized, setUser, setFirebaseUser, setLoading, setInitialized } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        setFirebaseUser({ uid: firebaseUser.uid, email: firebaseUser.email });
        const profile = await getUserProfile(firebaseUser.uid);
        setUser(profile);
      } else {
        setUser(null);
        setFirebaseUser(null);
      }
      setLoading(false);
      setInitialized(true);
    });

    return () => unsubscribe();
  }, [setUser, setFirebaseUser, setLoading, setInitialized]);

  useEffect(() => {
    if (!initialized) return;
    if (requireAuth && !user && !loading) {
      router.replace(ROUTES.AUTH.LOGIN);
    }
  }, [user, loading, initialized, requireAuth, router]);

  const permissions = user ? ROLE_PERMISSIONS[user.role] : null;

  return {
    user,
    loading,
    initialized,
    permissions,
    isAdmin: user?.role === UserRole.ADMIN,
    isBendahara: user?.role === UserRole.BENDAHARA,
    isReadOnly: user?.role === UserRole.OWNER || user?.role === UserRole.YAYASAN,
    canCreate: permissions?.canCreate ?? false,
    canEdit: permissions?.canEdit ?? false,
    canDelete: permissions?.canDelete ?? false,
    canManageUsers: permissions?.canManageUsers ?? false,
  };
}
