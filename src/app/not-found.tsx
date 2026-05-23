import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { Home, AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="text-center max-w-md w-full">
        {/* Icon */}
        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle size={40} className="text-blue-500" />
        </div>

        {/* 404 */}
        <h1 className="text-7xl font-extrabold text-gray-200 mb-2 select-none">404</h1>

        {/* Message */}
        <h2 className="text-xl font-bold text-gray-900 mb-2">Halaman Tidak Ditemukan</h2>
        <p className="text-gray-500 text-sm mb-8">
          Maaf, halaman yang kamu cari tidak ada atau telah dipindahkan.
        </p>

        {/* CTA */}
        <Link
          href={ROUTES.DASHBOARD}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
        >
          <Home size={18} />
          Kembali ke Dashboard
        </Link>
      </div>
    </div>
  );
}
