import { SPPStatus } from '@/types/spp';

export const NAMA_BULAN = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export const NOMINAL_SPP_DEFAULT = 150000; // Rp 150.000

export const SPP_STATUS_LABELS: Record<SPPStatus, string> = {
  [SPPStatus.LUNAS]: 'Lunas',
  [SPPStatus.BELUM]: 'Belum Bayar',
  [SPPStatus.SEBAGIAN]: 'Sebagian',
};

export const SPP_STATUS_COLORS: Record<SPPStatus, string> = {
  [SPPStatus.LUNAS]: 'green',
  [SPPStatus.BELUM]: 'red',
  [SPPStatus.SEBAGIAN]: 'yellow',
};

export const KELAS_OPTIONS = [
  { value: '1', label: 'Kelas 1' },
  { value: '2', label: 'Kelas 2' },
  { value: '3', label: 'Kelas 3' },
  { value: '4', label: 'Kelas 4' },
  { value: '5', label: 'Kelas 5' },
  { value: '6', label: 'Kelas 6' },
  { value: '7', label: 'Kelas 7' },
  { value: '8', label: 'Kelas 8' },
  { value: '9', label: 'Kelas 9' },
  { value: '10', label: 'Kelas 10' },
  { value: '11', label: 'Kelas 11' },
  { value: '12', label: 'Kelas 12' },
];
