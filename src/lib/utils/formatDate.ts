export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatDateShort(dateStr: string): string {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatDateInput(dateStr: string): string {
  // Returns YYYY-MM-DD for input[type=date]
  const date = new Date(dateStr);
  return date.toISOString().split('T')[0];
}

export function toDateString(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function getNamaBulan(bulan: number): string {
  const bulanNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];
  return bulanNames[bulan - 1] || '';
}

export function getMonthYear(bulan: number, tahun: number): string {
  return `${getNamaBulan(bulan)} ${tahun}`;
}
