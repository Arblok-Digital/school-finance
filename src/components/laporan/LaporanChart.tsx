'use client';

import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { formatCurrencyShort } from '@/lib/utils/formatCurrency';
import { LaporanBulananItem } from '@/types/laporan';

const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899'];

interface LineChartProps {
  data: { bulan: string; pemasukan: number; pengeluaran: number }[];
  title?: string;
}

export function CashflowLineChart({ data, title }: LineChartProps) {
  return (
    <div>
      {title && <h4 className="text-sm font-semibold text-gray-700 mb-3">{title}</h4>}
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="bulan" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={(v) => formatCurrencyShort(v)} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip formatter={(value: number) => formatCurrencyShort(value)} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="pemasukan" stroke="#22c55e" strokeWidth={2} dot={{ r: 3 }} name="Pemasukan" />
          <Line type="monotone" dataKey="pengeluaran" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} name="Pengeluaran" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

interface PieChartComponentProps {
  data: LaporanBulananItem[];
  title?: string;
}

export function KategoriPieChart({ data, title }: PieChartComponentProps) {
  return (
    <div>
      {title && <h4 className="text-sm font-semibold text-gray-700 mb-3">{title}</h4>}
      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-gray-400 text-sm">Tidak ada data</div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={data} dataKey="jumlah" nameKey="kategori" cx="50%" cy="50%" outerRadius={70} label={({ kategori, percent }) => `${kategori} ${(percent * 100).toFixed(0)}%`} labelLine>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v: number) => formatCurrencyShort(v)} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

interface BarChartComponentProps {
  data: { bulan: string; pemasukan: number; pengeluaran: number }[];
  title?: string;
}

export function LaporanBarChart({ data, title }: BarChartComponentProps) {
  return (
    <div>
      {title && <h4 className="text-sm font-semibold text-gray-700 mb-3">{title}</h4>}
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="bulan" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={(v) => formatCurrencyShort(v)} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip formatter={(v: number) => formatCurrencyShort(v)} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="pemasukan" name="Pemasukan" fill="#22c55e" radius={[4, 4, 0, 0]} />
          <Bar dataKey="pengeluaran" name="Pengeluaran" fill="#ef4444" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
