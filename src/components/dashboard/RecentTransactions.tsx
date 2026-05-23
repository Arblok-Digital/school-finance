import React from 'react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Clock, TrendingUp, TrendingDown } from 'lucide-react';
import { Transaksi, JenisTransaksi } from '@/types/transaksi';
import { formatCurrency } from '@/lib/utils/formatCurrency';
import { formatDateShort } from '@/lib/utils/formatDate';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';

interface RecentTransactionsProps {
  transaksi: Transaksi[];
}

export function RecentTransactions({ transaksi }: RecentTransactionsProps) {
  const recent = transaksi.slice(0, 8);

  return (
    <Card>
      <CardHeader
        title="Transaksi Terbaru"
        icon={<Clock size={20} />}
        action={
          <Link href={ROUTES.LAPORAN} className="text-xs text-blue-600 hover:text-blue-700 font-medium">
            Lihat semua →
          </Link>
        }
      />
      {recent.length === 0 ? (
        <div className="py-8 text-center text-sm text-gray-400">Belum ada transaksi</div>
      ) : (
        <div className="space-y-3">
          {recent.map((t) => (
            <div key={t.id} className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  t.jenis === JenisTransaksi.PEMASUKAN ? 'bg-green-50' : 'bg-red-50'
                }`}
              >
                {t.jenis === JenisTransaksi.PEMASUKAN ? (
                  <TrendingUp size={16} className="text-green-600" />
                ) : (
                  <TrendingDown size={16} className="text-red-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{t.keterangan}</p>
                <p className="text-xs text-gray-400">{t.kategori} · {formatDateShort(t.tanggal)}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className={`text-sm font-semibold ${t.jenis === JenisTransaksi.PEMASUKAN ? 'text-green-600' : 'text-red-600'}`}>
                  {t.jenis === JenisTransaksi.PEMASUKAN ? '+' : '-'}{formatCurrency(t.jumlah)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
