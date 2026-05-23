'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { KategoriPieChart } from './LaporanChart';
import { ExportPDFButton } from './ExportPDFButton';
import { LaporanBulanan as LaporanBulananType } from '@/types/laporan';
import { formatCurrency } from '@/lib/utils/formatCurrency';
import { getNamaBulan } from '@/lib/utils/formatDate';

interface LaporanBulananProps {
  laporan: LaporanBulananType;
  namaSekolah?: string;
}

export function LaporanBulananComponent({ laporan, namaSekolah }: LaporanBulananProps) {
  return (
    <div id="laporan-bulanan" className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Laporan {getNamaBulan(laporan.bulan)} {laporan.tahun}
        </h2>
        <ExportPDFButton laporanBulanan={laporan} namaSekolah={namaSekolah} elementId="laporan-bulanan" />
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center">
          <p className="text-xs text-gray-500 mb-1">Pemasukan</p>
          <p className="text-base font-bold text-green-600">{formatCurrency(laporan.totalPemasukan)}</p>
        </Card>
        <Card className="text-center">
          <p className="text-xs text-gray-500 mb-1">Pengeluaran</p>
          <p className="text-base font-bold text-red-600">{formatCurrency(laporan.totalPengeluaran)}</p>
        </Card>
        <Card className="text-center">
          <p className="text-xs text-gray-500 mb-1">Saldo</p>
          <p className={`text-base font-bold ${laporan.saldo >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
            {formatCurrency(laporan.saldo)}
          </p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <KategoriPieChart data={laporan.pemasukanPerKategori} title="Pemasukan per Kategori" />
        </Card>
        <Card>
          <KategoriPieChart data={laporan.pengeluaranPerKategori} title="Pengeluaran per Kategori" />
        </Card>
      </div>

      {/* Detail tables */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Rincian Pemasukan</h3>
          <div className="space-y-2">
            {laporan.pemasukanPerKategori.length === 0 ? (
              <p className="text-sm text-gray-400">Tidak ada pemasukan</p>
            ) : (
              laporan.pemasukanPerKategori.map((item) => (
                <div key={item.kategori} className="flex items-center justify-between">
                  <Badge color="green">{item.kategori}</Badge>
                  <span className="text-sm font-medium text-green-700">{formatCurrency(item.jumlah)}</span>
                </div>
              ))
            )}
          </div>
        </Card>
        <Card>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Rincian Pengeluaran</h3>
          <div className="space-y-2">
            {laporan.pengeluaranPerKategori.length === 0 ? (
              <p className="text-sm text-gray-400">Tidak ada pengeluaran</p>
            ) : (
              laporan.pengeluaranPerKategori.map((item) => (
                <div key={item.kategori} className="flex items-center justify-between">
                  <Badge color="red">{item.kategori}</Badge>
                  <span className="text-sm font-medium text-red-700">{formatCurrency(item.jumlah)}</span>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
