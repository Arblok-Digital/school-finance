import { Transaksi } from '@/types/transaksi';
import { PembayaranSPP } from '@/types/spp';
import { formatCurrency } from './formatCurrency';
import { formatDate } from './formatDate';

function arrayToCSV(rows: string[][]): string {
  return rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
}

function downloadCSV(csv: string, filename: string): void {
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportTransaksiCSV(transaksiList: Transaksi[], filename = 'transaksi'): void {
  const headers = ['Tanggal', 'Jenis', 'Kategori', 'Jumlah', 'Keterangan'];
  const rows = transaksiList.map((t) => [
    formatDate(t.tanggal),
    t.jenis === 'pemasukan' ? 'Pemasukan' : 'Pengeluaran',
    t.kategori,
    formatCurrency(t.jumlah),
    t.keterangan,
  ]);
  const csv = arrayToCSV([headers, ...rows]);
  downloadCSV(csv, `${filename}-${new Date().toISOString().split('T')[0]}.csv`);
}

export function exportSPPCSV(pembayaranList: PembayaranSPP[], filename = 'spp'): void {
  const headers = ['Nama Siswa', 'Kelas', 'Bulan', 'Tahun', 'Nominal', 'Status', 'Tanggal Bayar'];
  const bulanNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
  const rows = pembayaranList.map((p) => [
    p.siswaNama,
    `Kelas ${p.siswaKelas}`,
    bulanNames[p.bulan - 1] || String(p.bulan),
    String(p.tahun),
    formatCurrency(p.nominal),
    p.status,
    p.tanggalBayar ? formatDate(p.tanggalBayar) : '-',
  ]);
  const csv = arrayToCSV([headers, ...rows]);
  downloadCSV(csv, `${filename}-${new Date().toISOString().split('T')[0]}.csv`);
}
