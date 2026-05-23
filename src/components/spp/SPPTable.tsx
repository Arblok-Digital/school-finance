'use client';

import React, { useState } from 'react';
import { Edit2, Trash2, CreditCard, Search } from 'lucide-react';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Select';
import { SearchBar } from '@/components/shared/SearchBar';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { SPPForm } from './SPPForm';
import { SPPPaymentModal } from './SPPPaymentModal';
import { Siswa } from '@/types/siswa';
import { PembayaranSPP, SPPStatus } from '@/types/spp';
import { KELAS_OPTIONS } from '@/constants/spp';
import { useSPPStore } from '@/store/sppStore';

interface SPPTableProps {
  siswaDaftar: Siswa[];
  pembayaranList: PembayaranSPP[];
  loading: boolean;
  onAddSiswa: (data: Omit<Siswa, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onEditSiswa: (id: string, data: Partial<Siswa>) => Promise<void>;
  onDeleteSiswa: (id: string) => Promise<void>;
  onBayarSPP: (data: Omit<PembayaranSPP, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  canEdit: boolean;
  canDelete: boolean;
  tahunAjaran?: string;
}

export function SPPTable({
  siswaDaftar,
  pembayaranList,
  loading,
  onAddSiswa,
  onEditSiswa,
  onDeleteSiswa,
  onBayarSPP,
  canEdit,
  canDelete,
  tahunAjaran,
}: SPPTableProps) {
  const [showForm, setShowForm] = useState(false);
  const [editSiswa, setEditSiswa] = useState<Siswa | undefined>();
  const [paymentSiswa, setPaymentSiswa] = useState<Siswa | undefined>();
  const [deleteId, setDeleteId] = useState<string | undefined>();
  const [deleteName, setDeleteName] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterKelas, setFilterKelas] = useState('');

  const now = new Date();
  const currentBulan = now.getMonth() + 1;
  const currentTahun = now.getFullYear();

  const getStatusSiswa = (siswaId: string): SPPStatus => {
    const pembayaran = pembayaranList.find(
      (p) => p.siswaId === siswaId && p.bulan === currentBulan && p.tahun === currentTahun
    );
    return pembayaran?.status ?? SPPStatus.BELUM;
  };

  const filtered = siswaDaftar
    .filter((s) =>
      (searchQuery === '' || s.nama.toLowerCase().includes(searchQuery.toLowerCase()) || s.nis.includes(searchQuery)) &&
      (filterKelas === '' || s.kelas === filterKelas)
    );

  const kelasOptions = [{ value: '', label: 'Semua Kelas' }, ...KELAS_OPTIONS];

  const columns = [
    { key: 'nis', header: 'NIS', className: 'hidden sm:table-cell' },
    { key: 'nama', header: 'Nama Siswa' },
    {
      key: 'kelas',
      header: 'Kelas',
      render: (row: Siswa) => <span>Kelas {row.kelas}</span>,
    },
    {
      key: 'status',
      header: 'Status SPP',
      render: (row: Siswa) => {
        const status = getStatusSiswa(row.id);
        const colorMap: Record<SPPStatus, 'green' | 'red' | 'yellow'> = {
          [SPPStatus.LUNAS]: 'green',
          [SPPStatus.BELUM]: 'red',
          [SPPStatus.SEBAGIAN]: 'yellow',
        };
        const labelMap: Record<SPPStatus, string> = {
          [SPPStatus.LUNAS]: 'Lunas',
          [SPPStatus.BELUM]: 'Belum',
          [SPPStatus.SEBAGIAN]: 'Sebagian',
        };
        return <Badge color={colorMap[status]} dot>{labelMap[status]}</Badge>;
      },
    },
    {
      key: 'actions',
      header: 'Aksi',
      render: (row: Siswa) => (
        <div className="flex items-center gap-1">
          {canEdit && (
            <>
              <button
                onClick={() => setPaymentSiswa(row)}
                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Catat Pembayaran"
              >
                <CreditCard size={16} />
              </button>
              <button
                onClick={() => { setEditSiswa(row); setShowForm(true); }}
                className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                title="Edit"
              >
                <Edit2 size={16} />
              </button>
            </>
          )}
          {canDelete && (
            <button
              onClick={() => { setDeleteId(row.id); setDeleteName(row.nama); }}
              className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Hapus"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-3 flex-1 w-full sm:w-auto">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Cari nama/NIS..."
            className="flex-1"
          />
          <Select
            options={kelasOptions}
            value={filterKelas}
            onChange={setFilterKelas}
            fullWidth={false}
            className="w-36"
          />
        </div>
        {canEdit && (
          <Button
            onClick={() => { setEditSiswa(undefined); setShowForm(true); }}
            size="sm"
          >
            + Tambah Siswa
          </Button>
        )}
      </div>

      <Table
        columns={columns}
        data={filtered}
        keyExtractor={(r) => r.id}
        loading={loading}
        emptyMessage="Tidak ada data siswa"
      />

      {/* Forms & Modals */}
      <SPPForm
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditSiswa(undefined); }}
        onSubmit={editSiswa
          ? async (data) => onEditSiswa(editSiswa.id, data)
          : onAddSiswa
        }
        editData={editSiswa}
        tahunAjaran={tahunAjaran}
      />

      {paymentSiswa && (
        <SPPPaymentModal
          isOpen={!!paymentSiswa}
          onClose={() => setPaymentSiswa(undefined)}
          onSubmit={onBayarSPP}
          siswa={paymentSiswa}
        />
      )}

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(undefined)}
        onConfirm={async () => {
          if (!deleteId) return;
          setDeleteLoading(true);
          await onDeleteSiswa(deleteId);
          setDeleteLoading(false);
          setDeleteId(undefined);
        }}
        title="Hapus Siswa"
        message={`Yakin ingin menghapus siswa "${deleteName}"? Data pembayaran SPP juga akan terdampak.`}
        loading={deleteLoading}
      />
    </div>
  );
}
