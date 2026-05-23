export interface SummaryData {
  totalPemasukan: number;
  totalPengeluaran: number;
  saldo: number;
  totalSiswaTerdaftar: number;
  totalSiswaLunasSPP: number;
  persentaseSPP: number;
}

export interface LaporanBulananItem {
  kategori: string;
  jumlah: number;
}

export interface LaporanBulanan {
  bulan: number;
  tahun: number;
  totalPemasukan: number;
  totalPengeluaran: number;
  saldo: number;
  pemasukanPerKategori: LaporanBulananItem[];
  pengeluaranPerKategori: LaporanBulananItem[];
}

export interface LaporanTahunanItem {
  bulan: number;
  namaBulan: string;
  pemasukan: number;
  pengeluaran: number;
  saldo: number;
}

export interface LaporanTahunan {
  tahun: number;
  totalPemasukan: number;
  totalPengeluaran: number;
  saldo: number;
  dataPerBulan: LaporanTahunanItem[];
}

export interface CashflowDataPoint {
  bulan: string;
  pemasukan: number;
  pengeluaran: number;
  saldo: number;
}
