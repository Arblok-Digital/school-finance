'use client';

import React, { useState } from 'react';
import { Edit2, Trash2, ExternalLink } from 'lucide-react';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SearchBar } from '@/components/shared/SearchBar';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { PengeluaranForm } from './PengeluaranForm';
import { Transaksi, JenisTransaksi } from '@/types/transaksi';
import { formatCurrency } from '@/lib/utils/formatCurrency';
import { formatDateShort } from '@/lib/utils/formatDate';

interface PengeluaranTableProps {
  pengeluaranList: Transaksi[];
  loading: boolean;
  onAdd: (data: Omit<Transaksi, 'id' | 'createdAt' | 'updatedAt'>, file?: File) => Promise<void>;
  onEdit: (id: string, data: Partial<Transaksi>, file?: File) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  canEdit: boolean;
  canDelete: boolean;
  userId: string;
}

export function PengeluaranTable({ pengeluaranList, loading, onAdd, onEdit, onDelete, canEdit, canDelete, userId }: PengeluaranTableProps) {
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState<Transaksi | undefined>();
  const [deleteId, setDeleteId] = useState<string | undefined>();
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = pengeluaranList.filter(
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
      render: (r: Transaksi) => <Badge color="red">{r.kategori}</Badge>,
    },
    { key: 'keterangan', header: 'Keterangan', render: (r: Transaksi) => <span className="line-clamp-1">{r.keterangan}</span> },
    {
      key: 'jumlah',
      header: 'Jumlah',
      render: (r: Transaksi) => <span className="font-semibold text-red-600">{formatCurrency(r.jumlah)}</span>,
    },
    {
      key: 'bukti',
      header: 'Bukti',
      render: (r: Transaksi) =>
        r.buktiUrl ? (
          <a href={r.buktiUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
            <ExternalLink size={14} /> Lihat
          </a>
        ) : (
          <span className="text-gray-400 text-xs">-</span>
        ),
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
        <SearchBar value={search} onChange={setSearch} placeholder="Cari pengeluaran..." className="flex-1" />
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-red-600">Total: {formatCurrency(total)}</span>
          {canEdit && (
            <Button size="sm" onClick={() => { setEditData(undefined); setShowForm(true); }}>
              + Tambah
            </Button>
          )}
        </div>
      </div>

      <Table columns={columns} data={filtered} keyExtractor={(r) => r.id} loading={loading} emptyMessage="Belum ada data pengeluaran" />

      <PengeluaranForm
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditData(undefined); }}
        onSubmit={editData
          ? async (data, file) => onEdit(editData.id, data, file)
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
        title="Hapus Pengeluaran"
        message="Yakin ingin menghapus data pengeluaran ini?"
        loading={deleteLoading}
      />
    </div>
  );
}
