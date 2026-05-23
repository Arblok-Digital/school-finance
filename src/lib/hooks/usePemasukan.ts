'use client';

import { useState, useCallback } from 'react';
import { where } from 'firebase/firestore';
import { getTransaksi, addTransaksi, updateTransaksi, deleteTransaksi } from '@/lib/firebase/firestore';
import { useUIStore } from '@/store/uiStore';
import { Transaksi, JenisTransaksi } from '@/types/transaksi';

export function usePemasukan() {
  const [pemasukanList, setPemasukanList] = useState<Transaksi[]>([]);
  const [loading, setLoading] = useState(false);
  const { addToast } = useUIStore();

  const loadPemasukan = useCallback(async (startDate?: string, endDate?: string) => {
    setLoading(true);
    try {
      const constraints = [where('jenis', '==', JenisTransaksi.PEMASUKAN)];
      if (startDate) constraints.push(where('tanggal', '>=', startDate));
      if (endDate) constraints.push(where('tanggal', '<=', endDate));
      const data = await getTransaksi(constraints);
      setPemasukanList(data);
    } catch (err) {
      addToast('Gagal memuat data pemasukan', 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  const createPemasukan = useCallback(async (data: Omit<Transaksi, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const result = await addTransaksi(data);
      setPemasukanList((prev) => [result, ...prev]);
      addToast('Pemasukan berhasil dicatat', 'success');
      return result;
    } catch (err) {
      addToast('Gagal mencatat pemasukan', 'error');
      throw err;
    }
  }, [addToast]);

  const editPemasukan = useCallback(async (id: string, data: Partial<Transaksi>) => {
    try {
      await updateTransaksi(id, data);
      setPemasukanList((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
      addToast('Pemasukan berhasil diperbarui', 'success');
    } catch (err) {
      addToast('Gagal memperbarui pemasukan', 'error');
      throw err;
    }
  }, [addToast]);

  const hapusPemasukan = useCallback(async (id: string) => {
    try {
      await deleteTransaksi(id);
      setPemasukanList((prev) => prev.filter((p) => p.id !== id));
      addToast('Pemasukan berhasil dihapus', 'success');
    } catch (err) {
      addToast('Gagal menghapus pemasukan', 'error');
      throw err;
    }
  }, [addToast]);

  const totalPemasukan = pemasukanList.reduce((sum, t) => sum + t.jumlah, 0);

  return { pemasukanList, loading, totalPemasukan, loadPemasukan, createPemasukan, editPemasukan, hapusPemasukan };
}
