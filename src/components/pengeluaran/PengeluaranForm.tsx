'use client';

import React, { useState, useRef } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Transaksi, JenisTransaksi, KategoriPengeluaran } from '@/types/transaksi';
import { validateTransaksiForm } from '@/lib/validators/transaksiValidator';
import { toDateString } from '@/lib/utils/formatDate';
import { Upload, X } from 'lucide-react';

interface PengeluaranFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Transaksi, 'id' | 'createdAt' | 'updatedAt'>, buktiFile?: File) => Promise<void>;
  editData?: Transaksi;
  userId: string;
}

const kategoriOptions = Object.values(KategoriPengeluaran).map((k) => ({ value: k, label: k }));

export function PengeluaranForm({ isOpen, onClose, onSubmit, editData, userId }: PengeluaranFormProps) {
  const [kategori, setKategori] = useState(editData?.kategori ?? '');
  const [jumlah, setJumlah] = useState(String(editData?.jumlah ?? ''));
  const [keterangan, setKeterangan] = useState(editData?.keterangan ?? '');
  const [tanggal, setTanggal] = useState(editData?.tanggal ?? toDateString(new Date()));
  const [buktiFile, setBuktiFile] = useState<File | undefined>();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateTransaksiForm({ kategori, jumlah: Number(jumlah), keterangan, tanggal });
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }

    setLoading(true);
    try {
      await onSubmit({
        jenis: JenisTransaksi.PENGELUARAN,
        kategori: kategori as KategoriPengeluaran,
        jumlah: Number(jumlah),
        keterangan,
        tanggal,
        createdBy: userId,
        buktiUrl: editData?.buktiUrl,
      }, buktiFile);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editData ? 'Edit Pengeluaran' : 'Tambah Pengeluaran'}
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
          placeholder="Keterangan pengeluaran..."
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
        {/* Bukti upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Bukti (opsional)</label>
          <input ref={fileRef} type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => setBuktiFile(e.target.files?.[0])} />
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => fileRef.current?.click()}
              className="flex items-center gap-2 px-3 py-2 border border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-colors">
              <Upload size={16} />
              {buktiFile ? buktiFile.name : 'Upload bukti'}
            </button>
            {buktiFile && (
              <button type="button" onClick={() => setBuktiFile(undefined)} className="text-gray-400 hover:text-red-500">
                <X size={16} />
              </button>
            )}
          </div>
          {editData?.buktiUrl && !buktiFile && (
            <a href={editData.buktiUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 mt-1 block">
              Lihat bukti saat ini →
            </a>
          )}
        </div>
      </form>
    </Modal>
  );
}
