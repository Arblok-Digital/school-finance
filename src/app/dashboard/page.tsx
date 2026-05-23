'use client';

import React, { useEffect, useState } from 'react';
import { SummaryCard } from '@/components/dashboard/SummaryCard';
import { CashflowChart } from '@/components/dashboard/CashflowChart';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { SPPProgressBar } from '@/components/dashboard/SPPProgressBar';
import { FullPageSpinner } from '@/components/ui/Spinner';
import { useLaporan } from '@/lib/hooks/useLaporan';
import { useSPP } from '@/lib/hooks/useSPP';
import { useAuthStore } from '@/store/authStore';
import { getTransaksi } from '@/lib/firebase/firestore';
import { Transaksi } from '@/types/transaksi';
import { SummaryData } from '@/types/laporan';
import { SPPStatus } from '@/types/spp';
import { where } from 'firebase/firestore';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { loadLaporanBulanan, loadLaporanTahunan, laporanBulanan, cashflowData, loading: laporanLoading } = useLaporan();
  const { loadSiswa, loadPembayaran, allSiswa, pembayaranList, loading: sppLoading } = useSPP();

  const [recentTransaksi, setRecentTransaksi] = useState<Transaksi[]>([]);
  const [transaksiLoading, setTransaksiLoading] = useState(false);

  const now = new Date();
  const currentBulan = now.getMonth() + 1;
  const currentTahun = now.getFullYear();

  useEffect(() => {
    loadLaporanBulanan(currentBulan, currentTahun);
    loadLaporanTahunan(currentTahun);
    loadSiswa();
    loadPembayaran(currentBulan, currentTahun);
  }, [currentBulan, currentTahun]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setTransaksiLoading(true);
    getTransaksi([])
      .then((data) => setRecentTransaksi(data.slice(0, 10)))
      .catch(console.error)
      .finally(() => setTransaksiLoading(false));
  }, []);

  // Compute SPP stats for this month
  const totalSiswa = allSiswa.length;
  const lunasCount = allSiswa.filter((s) => {
    const p = pembayaranList.find(
      (p) => p.siswaId === s.id && p.bulan === currentBulan && p.tahun === currentTahun
    );
    return p?.status === SPPStatus.LUNAS;
  }).length;
  const sebagianCount = allSiswa.filter((s) => {
    const p = pembayaranList.find(
      (p) => p.siswaId === s.id && p.bulan === currentBulan && p.tahun === currentTahun
    );
    return p?.status === SPPStatus.SEBAGIAN;
  }).length;
  const belumCount = totalSiswa - lunasCount - sebagianCount;

  const summaryData: SummaryData = {
    totalPemasukan: laporanBulanan?.totalPemasukan ?? 0,
    totalPengeluaran: laporanBulanan?.totalPengeluaran ?? 0,
    saldo: laporanBulanan?.saldo ?? 0,
    totalSiswaTerdaftar: totalSiswa,
    totalSiswaLunasSPP: lunasCount,
    persentaseSPP: totalSiswa > 0 ? (lunasCount / totalSiswa) * 100 : 0,
  };

  const isLoading = laporanLoading && sppLoading;

  if (isLoading && !laporanBulanan) {
    return <FullPageSpinner />;
  }

  return (
    <div className="space-y-5">
      {/* Summary cards */}
      <SummaryCard summary={summaryData} />

      {/* SPP Progress */}
      <SPPProgressBar
        totalSiswa={totalSiswa}
        lunas={lunasCount}
        belum={belumCount}
        sebagian={sebagianCount}
      />

      {/* Cashflow chart */}
      <CashflowChart data={cashflowData} />

      {/* Recent transactions */}
      <RecentTransactions transaksi={recentTransaksi} />
    </div>
  );
}
