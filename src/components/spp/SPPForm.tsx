'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Modal } from '@/components/ui/Modal';
import { Siswa } from '@/types/siswa';
import { validateSiswaForm, SiswaFormData } from '@/lib/validators/sppValidator';
import { KELAS_OPTIONS } from '@/constants/spp';

interface SPPFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Siswa, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  editData?: Siswa;
  tahunAjaran?: string;
}

export function SPPForm({ isOpen, onClose, onSubmit, editData, tahunAjaran = '2024/2025' }: SPPFormProps) {
  const [formData, setFormData] = useState<SiswaFormData>({
    nama: editData?.nama ?? '',
    nis: editData?.nis ?? '',
    kelas: editData?.kelas ?? '',
    tahunAjaran: editData?.tahunAjaran ?? tahunAjaran,
    alamat: editData?.alamat ?? '',
    namaOrtu: editData?.namaOrtu ?? '',
    teleponOrtu: editData?.teleponOrtu ?? '',
  });
  const [errors, setErrors] = useState<Partial<SiswaFormData>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof SiswaFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateSiswaForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await onSubmit({
        nama: formData.nama,
        nis: formData.nis,
        kelas: formData.kelas as Siswa['kelas'],
        tahunAjaran: formData.tahunAjaran,
        alamat: formData.alamat,
        namaOrtu: formData.namaOrtu,
        teleponOrtu: formData.teleponOrtu,
        isActive: true,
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
      title={editData ? 'Edit Data Siswa' : 'Tambah Siswa Baru'}
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>Batal</Button>
          <Button onClick={handleSubmit} loading={loading}>
            {editData ? 'Simpan Perubahan' : 'Tambah Siswa'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Nama Lengkap"
            value={formData.nama}
            onChange={(e) => handleChange('nama', e.target.value)}
            error={errors.nama}
            placeholder="Nama siswa"
            required
          />
          <Input
            label="NIS"
            value={formData.nis}
            onChange={(e) => handleChange('nis', e.target.value)}
            error={errors.nis}
            placeholder="Nomor induk siswa"
            required
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Kelas"
            options={KELAS_OPTIONS}
            value={formData.kelas}
            onChange={(v) => handleChange('kelas', v)}
            error={errors.kelas}
            placeholder="Pilih kelas"
            required
          />
          <Input
            label="Tahun Ajaran"
            value={formData.tahunAjaran}
            onChange={(e) => handleChange('tahunAjaran', e.target.value)}
            error={errors.tahunAjaran}
            placeholder="2024/2025"
            required
          />
        </div>
        <Input
          label="Alamat"
          value={formData.alamat}
          onChange={(e) => handleChange('alamat', e.target.value)}
          placeholder="Alamat lengkap (opsional)"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Nama Orang Tua"
            value={formData.namaOrtu}
            onChange={(e) => handleChange('namaOrtu', e.target.value)}
            placeholder="Nama orang tua (opsional)"
          />
          <Input
            label="Telepon Orang Tua"
            value={formData.teleponOrtu}
            onChange={(e) => handleChange('teleponOrtu', e.target.value)}
            error={errors.teleponOrtu}
            placeholder="08xxx"
            type="tel"
          />
        </div>
      </form>
    </Modal>
  );
}
