export interface TransaksiFormData {
  kategori: string;
  jumlah: number;
  keterangan: string;
  tanggal: string;
}

export interface TransaksiErrors {
  kategori?: string;
  jumlah?: string;
  keterangan?: string;
  tanggal?: string;
}

export function validateTransaksiForm(data: TransaksiFormData): TransaksiErrors {
  const errors: TransaksiErrors = {};

  if (!data.kategori) errors.kategori = 'Kategori wajib dipilih';
  if (!data.jumlah || data.jumlah <= 0) errors.jumlah = 'Jumlah harus lebih dari 0';
  if (!data.keterangan?.trim()) errors.keterangan = 'Keterangan wajib diisi';
  if (!data.tanggal) errors.tanggal = 'Tanggal wajib diisi';

  return errors;
}

export function isTransaksiValid(data: TransaksiFormData): boolean {
  return Object.keys(validateTransaksiForm(data)).length === 0;
}
