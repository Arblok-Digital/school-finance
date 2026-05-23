import { create } from 'zustand';
import { Siswa } from '@/types/siswa';
import { PembayaranSPP } from '@/types/spp';

interface SPPState {
  siswaDaftar: Siswa[];
  pembayaranList: PembayaranSPP[];
  selectedSiswa: Siswa | null;
  filterKelas: string;
  filterTahunAjaran: string;
  searchQuery: string;
  loading: boolean;
  setSiswaDaftar: (list: Siswa[]) => void;
  setPembayaranList: (list: PembayaranSPP[]) => void;
  setSelectedSiswa: (siswa: Siswa | null) => void;
  setFilterKelas: (kelas: string) => void;
  setFilterTahunAjaran: (ta: string) => void;
  setSearchQuery: (q: string) => void;
  setLoading: (loading: boolean) => void;
}

export const useSPPStore = create<SPPState>((set) => ({
  siswaDaftar: [],
  pembayaranList: [],
  selectedSiswa: null,
  filterKelas: '',
  filterTahunAjaran: '',
  searchQuery: '',
  loading: false,
  setSiswaDaftar: (siswaDaftar) => set({ siswaDaftar }),
  setPembayaranList: (pembayaranList) => set({ pembayaranList }),
  setSelectedSiswa: (selectedSiswa) => set({ selectedSiswa }),
  setFilterKelas: (filterKelas) => set({ filterKelas }),
  setFilterTahunAjaran: (filterTahunAjaran) => set({ filterTahunAjaran }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setLoading: (loading) => set({ loading }),
}));
