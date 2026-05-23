import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  getDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  QueryConstraint,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { db } from './config';
import { Siswa } from '@/types/siswa';
import { SPP, PembayaranSPP } from '@/types/spp';
import { Transaksi } from '@/types/transaksi';
import { UserProfile } from '@/types/user';

// ─── Helper ───────────────────────────────────────────────
function toISO(ts: unknown): string {
  if (ts instanceof Timestamp) return ts.toDate().toISOString();
  if (typeof ts === 'string') return ts;
  return new Date().toISOString();
}

// ─── USERS ────────────────────────────────────────────────
export async function getUsers(): Promise<UserProfile[]> {
  const snap = await getDocs(collection(db, 'users'));
  return snap.docs.map((d) => {
    const data = d.data();
    return { ...data, uid: d.id, createdAt: toISO(data.createdAt), updatedAt: toISO(data.updatedAt) } as UserProfile;
  });
}

export async function updateUser(uid: string, data: Partial<UserProfile>) {
  await updateDoc(doc(db, 'users', uid), { ...data, updatedAt: serverTimestamp() });
}

export async function deleteUser(uid: string) {
  await deleteDoc(doc(db, 'users', uid));
}

// ─── SISWA ────────────────────────────────────────────────
export async function getSiswa(constraints: QueryConstraint[] = []): Promise<Siswa[]> {
  const q = query(collection(db, 'siswa'), orderBy('nama'), ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data();
    return { ...data, id: d.id, createdAt: toISO(data.createdAt), updatedAt: toISO(data.updatedAt) } as Siswa;
  });
}

export async function addSiswa(data: Omit<Siswa, 'id' | 'createdAt' | 'updatedAt'>): Promise<Siswa> {
  const ref = await addDoc(collection(db, 'siswa'), { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  return { ...data, id: ref.id, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
}

export async function updateSiswa(id: string, data: Partial<Siswa>) {
  await updateDoc(doc(db, 'siswa', id), { ...data, updatedAt: serverTimestamp() });
}

export async function deleteSiswa(id: string) {
  await deleteDoc(doc(db, 'siswa', id));
}

// ─── SPP ──────────────────────────────────────────────────
export async function getSPPBySiswa(siswaId: string): Promise<SPP | null> {
  const q = query(collection(db, 'spp'), where('siswaId', '==', siswaId));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const d = snap.docs[0];
  const data = d.data();
  return { ...data, id: d.id, createdAt: toISO(data.createdAt), updatedAt: toISO(data.updatedAt) } as SPP;
}

export async function upsertSPP(siswaId: string, data: Omit<SPP, 'id' | 'createdAt' | 'updatedAt'>): Promise<SPP> {
  const existing = await getSPPBySiswa(siswaId);
  if (existing) {
    await updateDoc(doc(db, 'spp', existing.id), { ...data, updatedAt: serverTimestamp() });
    return { ...existing, ...data };
  }
  const ref = await addDoc(collection(db, 'spp'), { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  return { ...data, id: ref.id, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
}

// ─── PEMBAYARAN SPP ───────────────────────────────────────
export async function getPembayaranSPP(constraints: QueryConstraint[] = []): Promise<PembayaranSPP[]> {
  const q = query(collection(db, 'pembayaran_spp'), orderBy('tanggalBayar', 'desc'), ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data();
    return { ...data, id: d.id, createdAt: toISO(data.createdAt), updatedAt: toISO(data.updatedAt) } as PembayaranSPP;
  });
}

export async function addPembayaranSPP(data: Omit<PembayaranSPP, 'id' | 'createdAt' | 'updatedAt'>): Promise<PembayaranSPP> {
  const ref = await addDoc(collection(db, 'pembayaran_spp'), { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  return { ...data, id: ref.id, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
}

export async function updatePembayaranSPP(id: string, data: Partial<PembayaranSPP>) {
  await updateDoc(doc(db, 'pembayaran_spp', id), { ...data, updatedAt: serverTimestamp() });
}

export async function deletePembayaranSPP(id: string) {
  await deleteDoc(doc(db, 'pembayaran_spp', id));
}

// ─── TRANSAKSI ────────────────────────────────────────────
export async function getTransaksi(constraints: QueryConstraint[] = []): Promise<Transaksi[]> {
  const q = query(collection(db, 'transaksi'), orderBy('tanggal', 'desc'), ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map((d) => {
    const data = d.data();
    return { ...data, id: d.id, createdAt: toISO(data.createdAt), updatedAt: toISO(data.updatedAt) } as Transaksi;
  });
}

export async function addTransaksi(data: Omit<Transaksi, 'id' | 'createdAt' | 'updatedAt'>): Promise<Transaksi> {
  const ref = await addDoc(collection(db, 'transaksi'), { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  return { ...data, id: ref.id, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
}

export async function updateTransaksi(id: string, data: Partial<Transaksi>) {
  await updateDoc(doc(db, 'transaksi', id), { ...data, updatedAt: serverTimestamp() });
}

export async function deleteTransaksi(id: string) {
  await deleteDoc(doc(db, 'transaksi', id));
}

// ─── SETTINGS ─────────────────────────────────────────────
export interface SchoolSettings {
  namaSekolah: string;
  logoUrl?: string;
  tahunAjaranAktif: string;
  alamat?: string;
  telepon?: string;
  updatedAt?: string;
}

export async function getSettings(): Promise<SchoolSettings> {
  const snap = await getDoc(doc(db, 'settings', 'school'));
  if (!snap.exists()) {
    return { namaSekolah: 'Nama Sekolah', tahunAjaranAktif: '2024/2025' };
  }
  const data = snap.data();
  return { ...data, updatedAt: toISO(data.updatedAt) } as SchoolSettings;
}

export async function updateSettings(data: Partial<SchoolSettings>) {
  await setDoc(doc(db, 'settings', 'school'), { ...data, updatedAt: serverTimestamp() }, { merge: true });
}

// ─── REALTIME SUBSCRIPTION ────────────────────────────────
export function subscribeToCollection<T>(
  collectionName: string,
  constraints: QueryConstraint[],
  callback: (data: T[]) => void
) {
  const q = query(collection(db, collectionName), ...constraints);
  return onSnapshot(q, (snap) => {
    const data = snap.docs.map((d) => {
      const docData = d.data();
      return { ...docData, id: d.id, createdAt: toISO(docData.createdAt), updatedAt: toISO(docData.updatedAt) } as T;
    });
    callback(data);
  });
}

export { db, writeBatch, doc, collection, where, orderBy, serverTimestamp };
