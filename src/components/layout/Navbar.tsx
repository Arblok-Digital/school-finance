'use client';

import React from 'react';
import { Menu, Bell, LogOut } from 'lucide-react';
import { signOut } from '@/lib/firebase/auth';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/constants/routes';
import { ROLE_LABELS } from '@/constants/roles';

interface NavbarProps {
  title?: string;
}

export function Navbar({ title }: NavbarProps) {
  const { user } = useAuthStore();
  const { setSidebarOpen } = useUIStore();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.replace(ROUTES.AUTH.LOGIN);
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-100 px-4 h-16 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
        {title && (
          <h1 className="text-lg font-semibold text-gray-900 hidden sm:block">{title}</h1>
        )}
      </div>

      <div className="flex items-center gap-2">
        {user && (
          <div className="hidden md:flex items-center gap-2 mr-2">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{user.displayName}</p>
              <p className="text-xs text-gray-500">{ROLE_LABELS[user.role]}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">
              {user.displayName.charAt(0).toUpperCase()}
            </div>
          </div>
        )}
        <button
          onClick={handleSignOut}
          className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors"
          title="Keluar"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}
