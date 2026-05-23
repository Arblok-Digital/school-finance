'use client';

import { useState, useCallback } from 'react';
import { where } from 'firebase/firestore';
import { getTransaksi, addTransaksi, updateTransaksi, deleteTransaksi } from '@/lib/firebase/firestore';
import { uploadBuktiTransaksi } from '@/lib/firebase/storage';
import { useUIStore } from '@/store/uiStore';
import { Transaksi, JenisTransaksi } from '@/types/transaksi';

export function usePengeluaran() {
  const [pengeluaranList, setPengeluaranList] = useState<Transaksi[]>([]);
  const [loading, setLoading] = useState(false);
  const { addToast } = useUIStore();

  const loadPengeluaran = useCallback(async (startDate?: string, endDate?: string) => {
    setLoading(true);
    try {
      const constraints = [where('jenis', '==', JenisTransaksi.PENGELUARAN)];
      if (startDate) constraints.push(where('tanggal', '>=', startDate));
      if (endDate) constraints.push(where('tanggal', '<=', endDate));
      const data = await getTransaksi(constraints);
      setPengeluaranList(data);
    } catch (err) {
      addToast('Gagal memuat data pengeluaran', 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  const createPengeluaran = useCallback(async (
    data: Omit<Transaksi, 'id' | 'createdAt' | 'updatedAt'>,
    buktiFile?: File
  ) => {
    try {
      const ref = await addTransaksi(data);
      let buktiUrl = data.buktiUrl;
      if (buktiFile) {
        buktiUrl = await uploadBuktiTransaksi(buktiFile, ref.id);
        await updateTransaksi(ref.id, { buktiUrl });
      }
      const final = { ...ref, buktiUrl };
      setPengeluaranList((prev) => [final, ...prev]);
      addToast('Pengeluaran berhasil dicatat', 'success');
      return final;
    } catch (err) {
      addToast('Gagal mencatat pengeluaran', 'error');
      throw err;
    }
  }, [addToast]);

  const editPengeluaran = useCallback(async (id: string, data: Partial<Transaksi>, buktiFile?: File) => {
    try {
      let buktiUrl = data.buktiUrl;
      if (buktiFile) {
        buktiUrl = await uploadBuktiTransaksi(buktiFile, id);
        data = { ...data, buktiUrl };
      }
      await updateTransaksi(id, data);
      setPengeluaranList((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
      addToast('Pengeluaran berhasil diperbarui', 'success');
    } catch (err) {
      addToast('Gagal memperbarui pengeluaran', 'error');
      throw err;
    }
  }, [addToast]);

  const hapusPengeluaran = useCallback(async (id: string) => {
    try {
      await deleteTransaksi(id);
      setPengeluaranList((prev) => prev.filter((p) => p.id !== id));
      addToast('Pengeluaran berhasil dihapus', 'success');
    } catch (err) {
      addToast('Gagal menghapus pengeluaran', 'error');
      throw err;
    }
  }, [addToast]);

  const totalPengeluaran = pengeluaranList.reduce((sum, t) => sum + t.jumlah, 0);

  return { pengeluaranList, loading, totalPengeluaran, loadPengeluaran, createPengeluaran, editPengeluaran, hapusPengeluaran };
}
