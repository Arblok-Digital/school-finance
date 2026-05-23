export enum SPPStatus {
  LUNAS = 'lunas',
  BELUM = 'belum',
  SEBAGIAN = 'sebagian',
}

export interface SPP {
  id: string;
  siswaId: string;
  siswaNama: string;
  siswaKelas: string;
  tahunAjaran: string;
  nominalPerBulan: number;
  createdAt: string;
  updatedAt: string;
}

export interface PembayaranSPP {
  id: string;
  sppId: string;
  siswaId: string;
  siswaNama: string;
  siswaKelas: string;
  bulan: number; // 1-12
  tahun: number;
  tahunAjaran: string;
  nominal: number;
  nominalTagihan: number;
  status: SPPStatus;
  tanggalBayar?: string;
  catatanBayar?: string;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}
