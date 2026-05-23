'use client';

import React, { useEffect, useState } from 'react';
import { ProtectedLayout } from '@/components/layout/ProtectedLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PemasukanTable } from '@/components/pemasukan/PemasukanTable';
import { DateRangePicker } from '@/components/shared/DateRangePicker';
import { usePemasukan } from '@/lib/hooks/usePemasukan';
import { useAuth } from '@/lib/hooks/useAuth';
import { formatCurrency } from '@/lib/utils/formatCurrency';

export default function PemasukanPage() {
  const { user, canEdit, canDelete } = useAuth();
  const { pemasukanList, loading, totalPemasukan, loadPemasukan, createPemasukan, editPemasukan, hapusPemasukan } = usePemasukan();

  const now = new Date();
  const firstDayOfMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
  const today = now.toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(firstDayOfMonth);
  const [endDate, setEndDate] = useState(today);

  useEffect(() => {
    loadPemasukan(startDate, endDate);
  }, [startDate, endDate]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!user) return null;

  return (
    <ProtectedLayout title="Pemasukan">
      <div className="space-y-4">
        <PageHeader
          title="Pemasukan"
          subtitle={`Total bulan ini: ${formatCurrency(totalPemasukan)}`}
        />

        <DateRangePicker
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />

        <PemasukanTable
          pemasukanList={pemasukanList}
          loading={loading}
          onAdd={createPemasukan}
          onEdit={editPemasukan}
          onDelete={hapusPemasukan}
          canEdit={canEdit}
          canDelete={canDelete}
          userId={user.uid}
        />
      </div>
    </ProtectedLayout>
  );
}
