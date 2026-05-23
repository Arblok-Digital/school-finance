'use client';

import React, { useState } from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SearchBar } from '@/components/shared/SearchBar';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { PemasukanForm } from './PemasukanForm';
import { Transaksi } from '@/types/transaksi';
import { formatCurrency } from '@/lib/utils/formatCurrency';
import { formatDateShort } from '@/lib/utils/formatDate';

interface PemasukanTableProps {
  pemasukanList: Transaksi[];
  loading: boolean;
  onAdd: (data: Omit<Transaksi, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  onEdit: (id: string, data: Partial<Transaksi>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  canEdit: boolean;
  canDelete: boolean;
  userId: string;
}

export function PemasukanTable({ pemasukanList, loading, onAdd, onEdit, onDelete, canEdit, canDelete, userId }: PemasukanTableProps) {
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState<Transaksi | undefined>();
  const [deleteId, setDeleteId] = useState<string | undefined>();
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = pemasukanList.filter(
    (t) =>
      search === '' ||
      t.keterangan.toLowerCase().includes(search.toLowerCase()) ||
      t.kategori.toLowerCase().includes(search.toLowerCase())
  );

  const total = filtered.reduce((sum, t) => sum + t.jumlah, 0);

  const columns = [
    { key: 'tanggal', header: 'Tanggal', render: (r: Transaksi) => formatDateShort(r.tanggal) },
    {
      key: 'kategori',
      header: 'Kategori',
      render: (r: Transaksi) => <Badge color="green">{r.kategori}</Badge>,
    },
    { key: 'keterangan', header: 'Keterangan', render: (r: Transaksi) => <span className="line-clamp-1">{r.keterangan}</span> },
    {
      key: 'jumlah',
      header: 'Jumlah',
      render: (r: Transaksi) => <span className="font-semibold text-green-600">{formatCurrency(r.jumlah)}</span>,
    },
    {
      key: 'actions',
      header: 'Aksi',
      render: (r: Transaksi) => (
        <div className="flex gap-1">
          {canEdit && (
            <button onClick={() => { setEditData(r); setShowForm(true); }} className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg">
              <Edit2 size={15} />
            </button>
          )}
          {canDelete && (
            <button onClick={() => setDeleteId(r.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg">
              <Trash2 size={15} />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <SearchBar value={search} onChange={setSearch} placeholder="Cari pemasukan..." className="flex-1" />
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-green-600">Total: {formatCurrency(total)}</span>
          {canEdit && (
            <Button size="sm" onClick={() => { setEditData(undefined); setShowForm(true); }}>
              + Tambah
            </Button>
          )}
        </div>
      </div>

      <Table columns={columns} data={filtered} keyExtractor={(r) => r.id} loading={loading} emptyMessage="Belum ada data pemasukan" />

      <PemasukanForm
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditData(undefined); }}
        onSubmit={editData
          ? async (data) => onEdit(editData.id, data)
          : onAdd
        }
        editData={editData}
        userId={userId}
      />

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(undefined)}
        onConfirm={async () => {
          if (!deleteId) return;
          setDeleteLoading(true);
          await onDelete(deleteId);
          setDeleteLoading(false);
          setDeleteId(undefined);
        }}
        title="Hapus Pemasukan"
        message="Yakin ingin menghapus data pemasukan ini?"
        loading={deleteLoading}
      />
    </div>
  );
}
