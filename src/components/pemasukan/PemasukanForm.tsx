'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Transaksi, JenisTransaksi, KategoriPemasukan } from '@/types/transaksi';
import { validateTransaksiForm } from '@/lib/validators/transaksiValidator';
import { toDateString } from '@/lib/utils/formatDate';

interface PemasukanFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Transaksi, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  editData?: Transaksi;
  userId: string;
}

const kategoriOptions = Object.values(KategoriPemasukan).map((k) => ({ value: k, label: k }));

export function PemasukanForm({ isOpen, onClose, onSubmit, editData, userId }: PemasukanFormProps) {
  const [kategori, setKategori] = useState(editData?.kategori ?? '');
  const [jumlah, setJumlah] = useState(String(editData?.jumlah ?? ''));
  const [keterangan, setKeterangan] = useState(editData?.keterangan ?? '');
  const [tanggal, setTanggal] = useState(editData?.tanggal ?? toDateString(new Date()));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateTransaksiForm({ kategori, jumlah: Number(jumlah), keterangan, tanggal });
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }

    setLoading(true);
    try {
      await onSubmit({
        jenis: JenisTransaksi.PEMASUKAN,
        kategori: kategori as KategoriPemasukan,
        jumlah: Number(jumlah),
        keterangan,
        tanggal,
        createdBy: userId,
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editData ? 'Edit Pemasukan' : 'Tambah Pemasukan'}
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>Batal</Button>
          <Button onClick={handleSubmit} loading={loading}>
            {editData ? 'Simpan' : 'Tambah'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Select
          label="Kategori"
          options={kategoriOptions}
          value={kategori}
          onChange={(v) => { setKategori(v); setErrors((p) => ({ ...p, kategori: '' })); }}
          error={errors.kategori}
          placeholder="Pilih kategori"
          required
        />
        <Input
          label="Jumlah (Rp)"
          type="number"
          value={jumlah}
          onChange={(e) => { setJumlah(e.target.value); setErrors((p) => ({ ...p, jumlah: '' })); }}
          error={errors.jumlah}
          min="0"
          placeholder="0"
          required
        />
        <Textarea
          label="Keterangan"
          value={keterangan}
          onChange={(e) => { setKeterangan(e.target.value); setErrors((p) => ({ ...p, keterangan: '' })); }}
          error={errors.keterangan}
          rows={3}
          placeholder="Keterangan pemasukan..."
          required
        />
        <Input
          label="Tanggal"
          type="date"
          value={tanggal}
          onChange={(e) => { setTanggal(e.target.value); setErrors((p) => ({ ...p, tanggal: '' })); }}
          error={errors.tanggal}
          required
        />
      </form>
    </Modal>
  );
}
