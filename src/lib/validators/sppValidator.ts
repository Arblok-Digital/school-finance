import { Kelas } from '@/types/siswa';

export interface SiswaFormData {
  nama: string;
  nis: string;
  kelas: string;
  tahunAjaran: string;
  alamat?: string;
  namaOrtu?: string;
  teleponOrtu?: string;
}

export interface SiswaErrors {
  nama?: string;
  nis?: string;
  kelas?: string;
  tahunAjaran?: string;
  teleponOrtu?: string;
}

export function validateSiswaForm(data: SiswaFormData): SiswaErrors {
  const errors: SiswaErrors = {};

  if (!data.nama?.trim()) errors.nama = 'Nama siswa wajib diisi';
  if (!data.nis?.trim()) errors.nis = 'NIS wajib diisi';
  if (!data.kelas) errors.kelas = 'Kelas wajib dipilih';
  if (!data.tahunAjaran?.trim()) errors.tahunAjaran = 'Tahun ajaran wajib diisi';
  if (data.teleponOrtu && !/^[0-9+\-\s]+$/.test(data.teleponOrtu)) {
    errors.teleponOrtu = 'Format nomor telepon tidak valid';
  }

  return errors;
}

export interface PembayaranFormData {
  siswaId: string;
  bulan: number;
  tahun: number;
  nominal: number;
  tanggalBayar: string;
  catatanBayar?: string;
}

export interface PembayaranErrors {
  siswaId?: string;
  bulan?: string;
  tahun?: string;
  nominal?: string;
  tanggalBayar?: string;
}

export function validatePembayaranForm(data: PembayaranFormData): PembayaranErrors {
  const errors: PembayaranErrors = {};

  if (!data.siswaId) errors.siswaId = 'Siswa wajib dipilih';
  if (!data.bulan || data.bulan < 1 || data.bulan > 12) errors.bulan = 'Bulan tidak valid';
  if (!data.tahun || data.tahun < 2000) errors.tahun = 'Tahun tidak valid';
  if (!data.nominal || data.nominal <= 0) errors.nominal = 'Nominal harus lebih dari 0';
  if (!data.tanggalBayar) errors.tanggalBayar = 'Tanggal bayar wajib diisi';

  return errors;
}
