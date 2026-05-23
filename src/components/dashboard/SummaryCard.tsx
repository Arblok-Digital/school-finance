import React from 'react';
import { TrendingUp, TrendingDown, Wallet, GraduationCap } from 'lucide-react';
import { formatCurrencyShort } from '@/lib/utils/formatCurrency';
import { SummaryData } from '@/types/laporan';

interface SummaryCardProps {
  summary: SummaryData;
}

interface CardItemProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  subtitle?: string;
}

function CardItem({ title, value, icon, color, bgColor, subtitle }: CardItemProps) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${bgColor}`}>
          <div className={color}>{icon}</div>
        </div>
      </div>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </div>
  );
}

export function SummaryCard({ summary }: SummaryCardProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <CardItem
        title="Total Pemasukan"
        value={formatCurrencyShort(summary.totalPemasukan)}
        icon={<TrendingUp size={20} />}
        color="text-green-600"
        bgColor="bg-green-50"
        subtitle="Bulan ini"
      />
      <CardItem
        title="Total Pengeluaran"
        value={formatCurrencyShort(summary.totalPengeluaran)}
        icon={<TrendingDown size={20} />}
        color="text-red-600"
        bgColor="bg-red-50"
        subtitle="Bulan ini"
      />
      <CardItem
        title="Saldo"
        value={formatCurrencyShort(summary.saldo)}
        icon={<Wallet size={20} />}
        color={summary.saldo >= 0 ? 'text-blue-600' : 'text-red-600'}
        bgColor={summary.saldo >= 0 ? 'bg-blue-50' : 'bg-red-50'}
        subtitle="Keseimbangan"
      />
      <CardItem
        title="SPP Lunas"
        value={`${summary.totalSiswaLunasSPP}/${summary.totalSiswaTerdaftar}`}
        icon={<GraduationCap size={20} />}
        color="text-purple-600"
        bgColor="bg-purple-50"
        subtitle={`${summary.persentaseSPP.toFixed(0)}% lunas`}
      />
    </div>
  );
}
