'use client';

import { useState, useCallback } from 'react';
import { where } from 'firebase/firestore';
import { getTransaksi } from '@/lib/firebase/firestore';
import { JenisTransaksi } from '@/types/transaksi';
import { LaporanBulanan, LaporanTahunan, LaporanTahunanItem, CashflowDataPoint } from '@/types/laporan';
import { NAMA_BULAN } from '@/constants/spp';

export function useLaporan() {
  const [loading, setLoading] = useState(false);
  const [laporanBulanan, setLaporanBulanan] = useState<LaporanBulanan | null>(null);
  const [laporanTahunan, setLaporanTahunan] = useState<LaporanTahunan | null>(null);
  const [cashflowData, setCashflowData] = useState<CashflowDataPoint[]>([]);

  const loadLaporanBulanan = useCallback(async (bulan: number, tahun: number) => {
    setLoading(true);
    try {
      const startDate = `${tahun}-${String(bulan).padStart(2, '0')}-01`;
      const endDate = `${tahun}-${String(bulan).padStart(2, '0')}-31`;
      const transaksi = await getTransaksi([
        where('tanggal', '>=', startDate),
        where('tanggal', '<=', endDate),
      ]);

      const pemasukan = transaksi.filter((t) => t.jenis === JenisTransaksi.PEMASUKAN);
      const pengeluaran = transaksi.filter((t) => t.jenis === JenisTransaksi.PENGELUARAN);

      const totalPemasukan = pemasukan.reduce((sum, t) => sum + t.jumlah, 0);
      const totalPengeluaran = pengeluaran.reduce((sum, t) => sum + t.jumlah, 0);

      const pemasukanPerKategori = Object.entries(
        pemasukan.reduce((acc: Record<string, number>, t) => {
          acc[t.kategori] = (acc[t.kategori] || 0) + t.jumlah;
          return acc;
        }, {})
      ).map(([kategori, jumlah]) => ({ kategori, jumlah }));

      const pengeluaranPerKategori = Object.entries(
        pengeluaran.reduce((acc: Record<string, number>, t) => {
          acc[t.kategori] = (acc[t.kategori] || 0) + t.jumlah;
          return acc;
        }, {})
      ).map(([kategori, jumlah]) => ({ kategori, jumlah }));

      setLaporanBulanan({
        bulan,
        tahun,
        totalPemasukan,
        totalPengeluaran,
        saldo: totalPemasukan - totalPengeluaran,
        pemasukanPerKategori,
        pengeluaranPerKategori,
      });
    } catch (err) {
      console.error('Error loading laporan bulanan:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadLaporanTahunan = useCallback(async (tahun: number) => {
    setLoading(true);
    try {
      const startDate = `${tahun}-01-01`;
      const endDate = `${tahun}-12-31`;
      const transaksi = await getTransaksi([
        where('tanggal', '>=', startDate),
        where('tanggal', '<=', endDate),
      ]);

      const dataPerBulan: LaporanTahunanItem[] = Array.from({ length: 12 }, (_, i) => {
        const bulan = i + 1;
        const bulanStr = String(bulan).padStart(2, '0');
        const bulanTransaksi = transaksi.filter((t) => t.tanggal.startsWith(`${tahun}-${bulanStr}`));
        const pemasukan = bulanTransaksi
          .filter((t) => t.jenis === JenisTransaksi.PEMASUKAN)
          .reduce((sum, t) => sum + t.jumlah, 0);
        const pengeluaran = bulanTransaksi
          .filter((t) => t.jenis === JenisTransaksi.PENGELUARAN)
          .reduce((sum, t) => sum + t.jumlah, 0);
        return {
          bulan,
          namaBulan: NAMA_BULAN[i],
          pemasukan,
          pengeluaran,
          saldo: pemasukan - pengeluaran,
        };
      });

      const totalPemasukan = dataPerBulan.reduce((sum, b) => sum + b.pemasukan, 0);
      const totalPengeluaran = dataPerBulan.reduce((sum, b) => sum + b.pengeluaran, 0);

      setLaporanTahunan({
        tahun,
        totalPemasukan,
        totalPengeluaran,
        saldo: totalPemasukan - totalPengeluaran,
        dataPerBulan,
      });

      const cashflow: CashflowDataPoint[] = dataPerBulan.map((b) => ({
        bulan: b.namaBulan.substring(0, 3),
        pemasukan: b.pemasukan,
        pengeluaran: b.pengeluaran,
        saldo: b.saldo,
      }));
      setCashflowData(cashflow);
    } catch (err) {
      console.error('Error loading laporan tahunan:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, laporanBulanan, laporanTahunan, cashflowData, loadLaporanBulanan, loadLaporanTahunan };
}
