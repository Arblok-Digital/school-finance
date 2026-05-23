export enum JenisTransaksi {
  PEMASUKAN = 'pemasukan',
  PENGELUARAN = 'pengeluaran',
}

export enum KategoriPemasukan {
  SPP = 'SPP',
  DONASI = 'Donasi',
  DANA_BOS = 'Dana BOS',
  KOMITE = 'Komite',
  LAINNYA = 'Lainnya',
}

export enum KategoriPengeluaran {
  GAJI = 'Gaji',
  OPERASIONAL = 'Operasional',
  PEMBELIAN_ATK = 'Pembelian ATK',
  PEMELIHARAAN = 'Pemeliharaan',
  KEGIATAN = 'Kegiatan',
  LISTRIK_AIR = 'Listrik & Air',
  LAINNYA = 'Lainnya',
}

export type KategoriTransaksi = KategoriPemasukan | KategoriPengeluaran;

export interface Transaksi {
  id: string;
  jenis: JenisTransaksi;
  kategori: KategoriTransaksi;
  jumlah: number;
  keterangan: string;
  tanggal: string;
  buktiUrl?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}
