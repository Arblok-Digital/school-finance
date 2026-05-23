'use client';

import React, { useEffect, useState } from 'react';
import { ProtectedLayout } from '@/components/layout/ProtectedLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PengeluaranTable } from '@/components/pengeluaran/PengeluaranTable';
import { DateRangePicker } from '@/components/shared/DateRangePicker';
import { usePengeluaran } from '@/lib/hooks/usePengeluaran';
import { useAuth } from '@/lib/hooks/useAuth';
import { formatCurrency } from '@/lib/utils/formatCurrency';

export default function PengeluaranPage() {
  const { user, canEdit, canDelete } = useAuth();
  const { pengeluaranList, loading, totalPengeluaran, loadPengeluaran, createPengeluaran, editPengeluaran, hapusPengeluaran } = usePengeluaran();

  const now = new Date();
  const firstDayOfMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
  const today = now.toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(firstDayOfMonth);
  const [endDate, setEndDate] = useState(today);

  useEffect(() => {
    loadPengeluaran(startDate, endDate);
  }, [startDate, endDate]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!user) return null;

  return (
    <ProtectedLayout title="Pengeluaran">
      <div className="space-y-4">
        <PageHeader
          title="Pengeluaran"
          subtitle={`Total bulan ini: ${formatCurrency(totalPengeluaran)}`}
        />

        <DateRangePicker
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />

        <PengeluaranTable
          pengeluaranList={pengeluaranList}
          loading={loading}
          onAdd={createPengeluaran}
          onEdit={editPengeluaran}
          onDelete={hapusPengeluaran}
          canEdit={canEdit}
          canDelete={canDelete}
          userId={user.uid}
        />
      </div>
    </ProtectedLayout>
  );
}
