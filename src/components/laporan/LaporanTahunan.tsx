'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { LaporanBarChart } from './LaporanChart';
import { ExportPDFButton } from './ExportPDFButton';
import { LaporanTahunan as LaporanTahunanType } from '@/types/laporan';
import { formatCurrency } from '@/lib/utils/formatCurrency';
import { exportSPPCSV } from '@/lib/utils/exportExcel';

interface LaporanTahunanProps {
  laporan: LaporanTahunanType;
  namaSekolah?: string;
}

export function LaporanTahunanComponent({ laporan, namaSekolah }: LaporanTahunanProps) {
  const chartData = laporan.dataPerBulan.map((b) => ({
    bulan: b.namaBulan.substring(0, 3),
    pemasukan: b.pemasukan,
    pengeluaran: b.pengeluaran,
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Laporan Tahunan {laporan.tahun}</h2>
        <ExportPDFButton laporanTahunan={laporan} namaSekolah={namaSekolah} />
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center">
          <p className="text-xs text-gray-500 mb-1">Total Pemasukan</p>
          <p className="text-base font-bold text-green-600">{formatCurrency(laporan.totalPemasukan)}</p>
        </Card>
        <Card className="text-center">
          <p className="text-xs text-gray-500 mb-1">Total Pengeluaran</p>
          <p className="text-base font-bold text-red-600">{formatCurrency(laporan.totalPengeluaran)}</p>
        </Card>
        <Card className="text-center">
          <p className="text-xs text-gray-500 mb-1">Saldo</p>
          <p className={`text-base font-bold ${laporan.saldo >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
            {formatCurrency(laporan.saldo)}
          </p>
        </Card>
      </div>

      {/* Bar chart */}
      <Card>
        <LaporanBarChart data={chartData} title="Cashflow Bulanan" />
      </Card>

      {/* Monthly table */}
      <Card>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Rincian Per Bulan</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 text-xs font-semibold text-gray-500 uppercase">Bulan</th>
                <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase">Pemasukan</th>
                <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase">Pengeluaran</th>
                <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase">Saldo</th>
              </tr>
            </thead>
            <tbody>
              {laporan.dataPerBulan.map((b) => (
                <tr key={b.bulan} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-2 font-medium">{b.namaBulan}</td>
                  <td className="py-2 text-right text-green-600">{formatCurrency(b.pemasukan)}</td>
                  <td className="py-2 text-right text-red-600">{formatCurrency(b.pengeluaran)}</td>
                  <td className={`py-2 text-right font-semibold ${b.saldo >= 0 ? 'text-blue-700' : 'text-red-700'}`}>
                    {formatCurrency(b.saldo)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-200 font-bold">
                <td className="py-2">Total</td>
                <td className="py-2 text-right text-green-700">{formatCurrency(laporan.totalPemasukan)}</td>
                <td className="py-2 text-right text-red-700">{formatCurrency(laporan.totalPengeluaran)}</td>
                <td className={`py-2 text-right ${laporan.saldo >= 0 ? 'text-blue-700' : 'text-red-700'}`}>
                  {formatCurrency(laporan.saldo)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    </div>
  );
}
