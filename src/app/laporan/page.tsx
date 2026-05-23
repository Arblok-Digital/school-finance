'use client';

import React, { useEffect, useState } from 'react';
import { ProtectedLayout } from '@/components/layout/ProtectedLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { LaporanBulananComponent } from '@/components/laporan/LaporanBulanan';
import { LaporanTahunanComponent } from '@/components/laporan/LaporanTahunan';
import { Spinner } from '@/components/ui/Spinner';
import { Select } from '@/components/ui/Select';
import { useLaporan } from '@/lib/hooks/useLaporan';
import { getSettings } from '@/lib/firebase/firestore';
import { NAMA_BULAN } from '@/constants/spp';

type TabType = 'bulanan' | 'tahunan';

const bulanOptions = NAMA_BULAN.map((b, i) => ({ value: String(i + 1), label: b }));

export default function LaporanPage() {
  const [activeTab, setActiveTab] = useState<TabType>('bulanan');
  const [namaSekolah, setNamaSekolah] = useState('Keuangan Sekolah');

  const now = new Date();
  const [selectedBulan, setSelectedBulan] = useState(String(now.getMonth() + 1));
  const [selectedTahun, setSelectedTahun] = useState(String(now.getFullYear()));

  const { loading, laporanBulanan, laporanTahunan, loadLaporanBulanan, loadLaporanTahunan } = useLaporan();

  const tahunOptions = Array.from({ length: 5 }, (_, i) => {
    const y = now.getFullYear() - 2 + i;
    return { value: String(y), label: String(y) };
  });

  useEffect(() => {
    getSettings()
      .then((s) => { if (s.namaSekolah) setNamaSekolah(s.namaSekolah); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (activeTab === 'bulanan') {
      loadLaporanBulanan(Number(selectedBulan), Number(selectedTahun));
    } else {
      loadLaporanTahunan(Number(selectedTahun));
    }
  }, [activeTab, selectedBulan, selectedTahun]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <ProtectedLayout title="Laporan">
      <div className="space-y-4">
        <PageHeader title="Laporan Keuangan" subtitle="Analisis pemasukan dan pengeluaran" />

        {/* Tabs */}
        <div className="flex bg-gray-100 rounded-xl p-1 gap-1">
          {(['bulanan', 'tahunan'] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                flex-1 py-2 px-4 rounded-lg text-sm font-semibold capitalize transition-all
                ${activeTab === tab
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
                }
              `}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Filter controls */}
        <div className="flex gap-3">
          {activeTab === 'bulanan' && (
            <Select
              options={bulanOptions}
              value={selectedBulan}
              onChange={setSelectedBulan}
              className="flex-1"
            />
          )}
          <Select
            options={tahunOptions}
            value={selectedTahun}
            onChange={setSelectedTahun}
            className={activeTab === 'bulanan' ? 'w-28' : 'flex-1'}
          />
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : (
          <>
            {activeTab === 'bulanan' && laporanBulanan && (
              <LaporanBulananComponent laporan={laporanBulanan} namaSekolah={namaSekolah} />
            )}
            {activeTab === 'tahunan' && laporanTahunan && (
              <LaporanTahunanComponent laporan={laporanTahunan} namaSekolah={namaSekolah} />
            )}
            {activeTab === 'bulanan' && !laporanBulanan && !loading && (
              <div className="text-center py-16 text-gray-400 text-sm">
                Tidak ada data laporan untuk periode yang dipilih.
              </div>
            )}
            {activeTab === 'tahunan' && !laporanTahunan && !loading && (
              <div className="text-center py-16 text-gray-400 text-sm">
                Tidak ada data laporan untuk tahun yang dipilih.
              </div>
            )}
          </>
        )}
      </div>
    </ProtectedLayout>
  );
}
