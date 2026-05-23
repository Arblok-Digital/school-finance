'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, GraduationCap, TrendingDown, TrendingUp, FileText } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

const navItems = [
  { href: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { href: ROUTES.SPP, label: 'SPP', icon: GraduationCap },
  { href: ROUTES.PENGELUARAN, label: 'Keluar', icon: TrendingDown },
  { href: ROUTES.PEMASUKAN, label: 'Masuk', icon: TrendingUp },
  { href: ROUTES.LAPORAN, label: 'Laporan', icon: FileText },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-20 lg:hidden safe-area-pb">
      <div className="flex items-center">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`
                flex-1 flex flex-col items-center py-2 gap-0.5 transition-colors
                ${isActive ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}
              `}
            >
              <Icon size={22} />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
