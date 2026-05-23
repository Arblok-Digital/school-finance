'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { getUserProfile } from '@/lib/firebase/auth';
import { getSettings } from '@/lib/firebase/firestore';
import { useAuthStore } from '@/store/authStore';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { BottomNav } from './BottomNav';
import { FullPageSpinner } from '@/components/ui/Spinner';
import { ToastContainer } from '@/components/ui/Toast';
import { ROUTES } from '@/constants/routes';

interface ProtectedLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export function ProtectedLayout({ children, title }: ProtectedLayoutProps) {
  const { user, loading, setUser, setFirebaseUser, setLoading, setInitialized } = useAuthStore();
  const [namaSekolah, setNamaSekolah] = useState('School Finance');
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setFirebaseUser({ uid: firebaseUser.uid, email: firebaseUser.email });
        const profile = await getUserProfile(firebaseUser.uid);
        setUser(profile);
        // Load school settings
        try {
          const settings = await getSettings();
          if (settings.namaSekolah) setNamaSekolah(settings.namaSekolah);
        } catch {}
      } else {
        setUser(null);
        setFirebaseUser(null);
        router.replace(ROUTES.AUTH.LOGIN);
      }
      setLoading(false);
      setInitialized(true);
    });
    return () => unsubscribe();
  }, [setUser, setFirebaseUser, setLoading, setInitialized, router]);

  if (loading) return <FullPageSpinner />;
  if (!user) return null;

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar namaSekolah={namaSekolah} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar title={title} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 lg:pb-6">
          {children}
        </main>
      </div>
      <BottomNav />
      <ToastContainer />
    </div>
  );
}
