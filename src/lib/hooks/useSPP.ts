'use client';

import { useState, useEffect, useCallback } from 'react';
import { where, orderBy } from 'firebase/firestore';
import {
  getSiswa,
  addSiswa,
  updateSiswa,
  deleteSiswa,
  getPembayaranSPP,
  addPembayaranSPP,
  updatePembayaranSPP,
  deletePembayaranSPP,
} from '@/lib/firebase/firestore';
import { useSPPStore } from '@/store/sppStore';
import { useUIStore } from '@/store/uiStore';
import { Siswa } from '@/types/siswa';
import { PembayaranSPP } from '@/types/spp';

export function useSPP() {
  const { siswaDaftar, pembayaranList, filterKelas, filterTahunAjaran, searchQuery, setSiswaDaftar, setPembayaranList, setLoading } = useSPPStore();
  const { addToast } = useUIStore();
  const [localLoading, setLocalLoading] = useState(false);

  const loadSiswa = useCallback(async () => {
    setLocalLoading(true);
    try {
      const constraints = [];
      if (filterKelas) constraints.push(where('kelas', '==', filterKelas));
      const data = await getSiswa(constraints);
      setSiswaDaftar(data);
    } catch (err) {
      addToast('Gagal memuat data siswa', 'error');
    } finally {
      setLocalLoading(false);
    }
  }, [filterKelas, setSiswaDaftar, addToast]);

  const loadPembayaran = useCallback(async (bulan?: number, tahun?: number) => {
    setLocalLoading(true);
    try {
      const constraints = [];
      if (bulan) constraints.push(where('bulan', '==', bulan));
      if (tahun) constraints.push(where('tahun', '==', tahun));
      const data = await getPembayaranSPP(constraints);
      setPembayaranList(data);
    } catch (err) {
      addToast('Gagal memuat data pembayaran', 'error');
    } finally {
      setLocalLoading(false);
    }
  }, [setPembayaranList, addToast]);

  const createSiswa = useCallback(async (data: Omit<Siswa, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newSiswa = await addSiswa(data);
      setSiswaDaftar([...siswaDaftar, newSiswa]);
      addToast('Siswa berhasil ditambahkan', 'success');
      return newSiswa;
    } catch (err) {
      addToast('Gagal menambahkan siswa', 'error');
      throw err;
    }
  }, [siswaDaftar, setSiswaDaftar, addToast]);

  const editSiswa = useCallback(async (id: string, data: Partial<Siswa>) => {
    try {
      await updateSiswa(id, data);
      setSiswaDaftar(siswaDaftar.map((s) => (s.id === id ? { ...s, ...data } : s)));
      addToast('Data siswa berhasil diperbarui', 'success');
    } catch (err) {
      addToast('Gagal memperbarui data siswa', 'error');
      throw err;
    }
  }, [siswaDaftar, setSiswaDaftar, addToast]);

  const removeSiswa = useCallback(async (id: string) => {
    try {
      await deleteSiswa(id);
      setSiswaDaftar(siswaDaftar.filter((s) => s.id !== id));
      addToast('Siswa berhasil dihapus', 'success');
    } catch (err) {
      addToast('Gagal menghapus siswa', 'error');
      throw err;
    }
  }, [siswaDaftar, setSiswaDaftar, addToast]);

  const bayarSPP = useCallback(async (data: Omit<PembayaranSPP, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const result = await addPembayaranSPP(data);
      setPembayaranList([result, ...pembayaranList]);
      addToast('Pembayaran SPP berhasil dicatat', 'success');
      return result;
    } catch (err) {
      addToast('Gagal mencatat pembayaran', 'error');
      throw err;
    }
  }, [pembayaranList, setPembayaranList, addToast]);

  const editPembayaran = useCallback(async (id: string, data: Partial<PembayaranSPP>) => {
    try {
      await updatePembayaranSPP(id, data);
      setPembayaranList(pembayaranList.map((p) => (p.id === id ? { ...p, ...data } : p)));
      addToast('Pembayaran berhasil diperbarui', 'success');
    } catch (err) {
      addToast('Gagal memperbarui pembayaran', 'error');
      throw err;
    }
  }, [pembayaranList, setPembayaranList, addToast]);

  const hapusPembayaran = useCallback(async (id: string) => {
    try {
      await deletePembayaranSPP(id);
      setPembayaranList(pembayaranList.filter((p) => p.id !== id));
      addToast('Pembayaran berhasil dihapus', 'success');
    } catch (err) {
      addToast('Gagal menghapus pembayaran', 'error');
      throw err;
    }
  }, [pembayaranList, setPembayaranList, addToast]);

  const filteredSiswa = siswaDaftar.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      s.nama.toLowerCase().includes(q) ||
      s.nis.toLowerCase().includes(q) ||
      s.kelas.includes(q)
    );
  });

  return {
    siswaDaftar: filteredSiswa,
    allSiswa: siswaDaftar,
    pembayaranList,
    loading: localLoading,
    loadSiswa,
    loadPembayaran,
    createSiswa,
    editSiswa,
    removeSiswa,
    bayarSPP,
    editPembayaran,
    hapusPembayaran,
  };
}
