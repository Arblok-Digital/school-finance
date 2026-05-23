'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from '@/lib/firebase/auth';
import { FullPageSpinner } from '@/components/ui/Spinner';
import { ROUTES } from '@/constants/routes';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged((firebaseUser) => {
      if (firebaseUser) {
        router.replace(ROUTES.DASHBOARD);
      } else {
        router.replace(ROUTES.AUTH.LOGIN);
      }
    });

    return () => unsubscribe();
  }, [router]);

  return <FullPageSpinner />;
}
