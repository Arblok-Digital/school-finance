import { create } from 'zustand';
import { Transaksi, JenisTransaksi } from '@/types/transaksi';

interface TransaksiState {
  transaksiList: Transaksi[];
  pemasukanList: Transaksi[];
  pengeluaranList: Transaksi[];
  loading: boolean;
  filterStartDate: string;
  filterEndDate: string;
  searchQuery: string;
  setTransaksiList: (list: Transaksi[]) => void;
  setLoading: (loading: boolean) => void;
  setFilterStartDate: (date: string) => void;
  setFilterEndDate: (date: string) => void;
  setSearchQuery: (q: string) => void;
}

export const useTransaksiStore = create<TransaksiState>((set, get) => ({
  transaksiList: [],
  get pemasukanList() {
    return get().transaksiList.filter((t) => t.jenis === JenisTransaksi.PEMASUKAN);
  },
  get pengeluaranList() {
    return get().transaksiList.filter((t) => t.jenis === JenisTransaksi.PENGELUARAN);
  },
  loading: false,
  filterStartDate: '',
  filterEndDate: '',
  searchQuery: '',
  setTransaksiList: (transaksiList) => set({ transaksiList }),
  setLoading: (loading) => set({ loading }),
  setFilterStartDate: (filterStartDate) => set({ filterStartDate }),
  setFilterEndDate: (filterEndDate) => set({ filterEndDate }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
}));
