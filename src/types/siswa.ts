export type Kelas = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';

export interface Siswa {
  id: string;
  nama: string;
  nis: string; // Nomor Induk Siswa
  kelas: Kelas;
  tahunAjaran: string;
  alamat?: string;
  namaOrtu?: string;
  teleponOrtu?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
