'use client';

import React, { useEffect } from 'react';
import { ProtectedLayout } from '@/components/layout/ProtectedLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { SPPTable } from '@/components/spp/SPPTable';
import { useSPP } from '@/lib/hooks/useSPP';
import { useAuth } from '@/lib/hooks/useAuth';
import { getSettings } from '@/lib/firebase/firestore';

export default function SPPPage() {
  const { user, canEdit, canDelete } = useAuth();
  const {
    siswaDaftar,
    pembayaranList,
    loading,
    loadSiswa,
    loadPembayaran,
    createSiswa,
    editSiswa,
    removeSiswa,
    bayarSPP,
  } = useSPP();

  const [tahunAjaran, setTahunAjaran] = React.useState('2024/2025');

  useEffect(() => {
    loadSiswa();
    const now = new Date();
    loadPembayaran(now.getMonth() + 1, now.getFullYear());
    getSettings()
      .then((s) => { if (s.tahunAjaranAktif) setTahunAjaran(s.tahunAjaranAktif); })
      .catch(() => {});
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!user) return null;

  return (
    <ProtectedLayout title="Data SPP">
      <div className="space-y-4">
        <PageHeader
          title="Data SPP Siswa"
          subtitle={`Tahun Ajaran ${tahunAjaran}`}
        />

        <SPPTable
          siswaDaftar={siswaDaftar}
          pembayaranList={pembayaranList}
          loading={loading}
          onAddSiswa={createSiswa}
          onEditSiswa={editSiswa}
          onDeleteSiswa={removeSiswa}
          onBayarSPP={bayarSPP}
          canEdit={canEdit}
          canDelete={canDelete}
          tahunAjaran={tahunAjaran}
        />
      </div>
    </ProtectedLayout>
  );
}
