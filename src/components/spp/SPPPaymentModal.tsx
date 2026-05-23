'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Siswa } from '@/types/siswa';
import { PembayaranSPP, SPPStatus } from '@/types/spp';
import { NAMA_BULAN, NOMINAL_SPP_DEFAULT } from '@/constants/spp';
import { formatCurrency } from '@/lib/utils/formatCurrency';
import { toDateString } from '@/lib/utils/formatDate';

interface SPPPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<PembayaranSPP, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  siswa: Siswa;
  pembayaranExisting?: PembayaranSPP;
}

export function SPPPaymentModal({ isOpen, onClose, onSubmit, siswa, pembayaranExisting }: SPPPaymentModalProps) {
  const now = new Date();
  const [bulan, setBulan] = useState(String(pembayaranExisting?.bulan ?? now.getMonth() + 1));
  const [tahun, setTahun] = useState(String(pembayaranExisting?.tahun ?? now.getFullYear()));
  const [nominal, setNominal] = useState(String(pembayaranExisting?.nominal ?? NOMINAL_SPP_DEFAULT));
  const [tanggalBayar, setTanggalBayar] = useState(pembayaranExisting?.tanggalBayar ?? toDateString(now));
  const [catatan, setCatatan] = useState(pembayaranExisting?.catatanBayar ?? '');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const bulanOptions = NAMA_BULAN.map((n, i) => ({ value: String(i + 1), label: n }));
  const tahunOptions = Array.from({ length: 5 }, (_, i) => {
    const y = now.getFullYear() - 2 + i;
    return { value: String(y), label: String(y) };
  });

  const validate = () => {
    const err: Record<string, string> = {};
    if (!bulan) err.bulan = 'Bulan wajib dipilih';
    if (!tahun) err.tahun = 'Tahun wajib dipilih';
    if (!nominal || Number(nominal) <= 0) err.nominal = 'Nominal harus lebih dari 0';
    if (!tanggalBayar) err.tanggalBayar = 'Tanggal bayar wajib diisi';
    return err;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const nominalNum = Number(nominal);
    const nominalTagihan = NOMINAL_SPP_DEFAULT;
    const status: SPPStatus =
      nominalNum >= nominalTagihan
        ? SPPStatus.LUNAS
        : nominalNum > 0
        ? SPPStatus.SEBAGIAN
        : SPPStatus.BELUM;

    setLoading(true);
    try {
      await onSubmit({
        sppId: siswa.id,
        siswaId: siswa.id,
        siswaNama: siswa.nama,
        siswaKelas: siswa.kelas,
        bulan: Number(bulan),
        tahun: Number(tahun),
        tahunAjaran: siswa.tahunAjaran,
        nominal: nominalNum,
        nominalTagihan,
        status,
        tanggalBayar,
        catatanBayar: catatan || undefined,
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
      title="Catat Pembayaran SPP"
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>Batal</Button>
          <Button onClick={handleSubmit} loading={loading}>Catat Pembayaran</Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Siswa info */}
        <div className="bg-blue-50 rounded-xl p-3">
          <p className="text-xs text-blue-600 font-medium mb-1">Data Siswa</p>
          <p className="text-sm font-semibold text-blue-900">{siswa.nama}</p>
          <p className="text-xs text-blue-700">NIS: {siswa.nis} · Kelas {siswa.kelas}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Bulan"
            options={bulanOptions}
            value={bulan}
            onChange={setBulan}
            error={errors.bulan}
            required
          />
          <Select
            label="Tahun"
            options={tahunOptions}
            value={tahun}
            onChange={setTahun}
            error={errors.tahun}
            required
          />
        </div>

        <Input
          label={`Nominal (Tagihan: ${formatCurrency(NOMINAL_SPP_DEFAULT)})`}
          type="number"
          value={nominal}
          onChange={(e) => setNominal(e.target.value)}
          error={errors.nominal}
          min="0"
          required
        />

        <Input
          label="Tanggal Bayar"
          type="date"
          value={tanggalBayar}
          onChange={(e) => setTanggalBayar(e.target.value)}
          error={errors.tanggalBayar}
          required
        />

        <Input
          label="Catatan (opsional)"
          value={catatan}
          onChange={(e) => setCatatan(e.target.value)}
          placeholder="Catatan tambahan..."
        />
      </form>
    </Modal>
  );
}
