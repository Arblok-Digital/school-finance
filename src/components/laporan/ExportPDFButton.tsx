'use client';

import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { exportLaporanBulananPDF, exportLaporanTahunanPDF } from '@/lib/utils/exportPDF';
import { LaporanBulanan, LaporanTahunan } from '@/types/laporan';

interface ExportPDFButtonProps {
  laporanBulanan?: LaporanBulanan;
  laporanTahunan?: LaporanTahunan;
  namaSekolah?: string;
  elementId?: string;
}

export function ExportPDFButton({ laporanBulanan, laporanTahunan, namaSekolah = 'Nama Sekolah', elementId }: ExportPDFButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      if (laporanBulanan) {
        await exportLaporanBulananPDF(laporanBulanan, namaSekolah, elementId);
      } else if (laporanTahunan) {
        await exportLaporanTahunanPDF(laporanTahunan, namaSekolah);
      }
    } catch (err) {
      console.error('Export PDF error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!laporanBulanan && !laporanTahunan) return null;

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleExport}
      loading={loading}
      leftIcon={<Download size={15} />}
    >
      Export PDF
    </Button>
  );
}
