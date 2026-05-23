import { formatCurrency } from './formatCurrency';
import { getNamaBulan } from './formatDate';
import { LaporanBulanan, LaporanTahunan } from '@/types/laporan';

export async function exportLaporanBulananPDF(
  laporan: LaporanBulanan,
  namaSekolah: string,
  elementId?: string
): Promise<void> {
  const { default: jsPDF } = await import('jspdf');
  const { default: html2canvas } = await import('html2canvas');

  if (elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`laporan-${getNamaBulan(laporan.bulan)}-${laporan.tahun}.pdf`);
    return;
  }

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  let y = 20;

  // Header
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text(namaSekolah, pageWidth / 2, y, { align: 'center' });
  y += 8;
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`Laporan Keuangan Bulanan - ${getNamaBulan(laporan.bulan)} ${laporan.tahun}`, pageWidth / 2, y, { align: 'center' });
  y += 10;
  pdf.line(10, y, pageWidth - 10, y);
  y += 8;

  // Summary
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Ringkasan', 10, y);
  y += 6;
  pdf.setFont('helvetica', 'normal');
  pdf.text(`Total Pemasukan  : ${formatCurrency(laporan.totalPemasukan)}`, 10, y); y += 6;
  pdf.text(`Total Pengeluaran: ${formatCurrency(laporan.totalPengeluaran)}`, 10, y); y += 6;
  pdf.text(`Saldo            : ${formatCurrency(laporan.saldo)}`, 10, y); y += 10;

  // Pemasukan per kategori
  pdf.setFont('helvetica', 'bold');
  pdf.text('Pemasukan per Kategori', 10, y); y += 6;
  pdf.setFont('helvetica', 'normal');
  laporan.pemasukanPerKategori.forEach((item) => {
    pdf.text(`  ${item.kategori}: ${formatCurrency(item.jumlah)}`, 10, y); y += 5;
  });
  y += 4;

  // Pengeluaran per kategori
  pdf.setFont('helvetica', 'bold');
  pdf.text('Pengeluaran per Kategori', 10, y); y += 6;
  pdf.setFont('helvetica', 'normal');
  laporan.pengeluaranPerKategori.forEach((item) => {
    pdf.text(`  ${item.kategori}: ${formatCurrency(item.jumlah)}`, 10, y); y += 5;
  });

  pdf.save(`laporan-${getNamaBulan(laporan.bulan)}-${laporan.tahun}.pdf`);
}

export async function exportLaporanTahunanPDF(laporan: LaporanTahunan, namaSekolah: string): Promise<void> {
  const { default: jsPDF } = await import('jspdf');
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  let y = 20;

  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text(namaSekolah, pageWidth / 2, y, { align: 'center' });
  y += 8;
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`Laporan Keuangan Tahunan ${laporan.tahun}`, pageWidth / 2, y, { align: 'center' });
  y += 10;
  pdf.line(10, y, pageWidth - 10, y);
  y += 8;

  // Summary
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Ringkasan Tahunan', 10, y); y += 6;
  pdf.setFont('helvetica', 'normal');
  pdf.text(`Total Pemasukan  : ${formatCurrency(laporan.totalPemasukan)}`, 10, y); y += 6;
  pdf.text(`Total Pengeluaran: ${formatCurrency(laporan.totalPengeluaran)}`, 10, y); y += 6;
  pdf.text(`Saldo            : ${formatCurrency(laporan.saldo)}`, 10, y); y += 10;

  // Table header
  const cols = [10, 60, 120, 180, 240];
  pdf.setFont('helvetica', 'bold');
  pdf.text('Bulan', cols[0], y);
  pdf.text('Pemasukan', cols[1], y);
  pdf.text('Pengeluaran', cols[2], y);
  pdf.text('Saldo', cols[3], y);
  y += 2;
  pdf.line(10, y, pageWidth - 10, y);
  y += 5;
  pdf.setFont('helvetica', 'normal');

  laporan.dataPerBulan.forEach((bln) => {
    pdf.text(bln.namaBulan, cols[0], y);
    pdf.text(formatCurrency(bln.pemasukan), cols[1], y);
    pdf.text(formatCurrency(bln.pengeluaran), cols[2], y);
    pdf.text(formatCurrency(bln.saldo), cols[3], y);
    y += 6;
  });

  pdf.save(`laporan-tahunan-${laporan.tahun}.pdf`);
}
