import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from './config';

export async function uploadFile(
  file: File,
  path: string
): Promise<string> {
  const storageRef = ref(storage, path);
  const snapshot = await uploadBytes(storageRef, file);
  const downloadUrl = await getDownloadURL(snapshot.ref);
  return downloadUrl;
}

export async function uploadBuktiTransaksi(file: File, transaksiId: string): Promise<string> {
  const ext = file.name.split('.').pop();
  const path = `bukti/${transaksiId}.${ext}`;
  return uploadFile(file, path);
}

export async function uploadLogoSekolah(file: File): Promise<string> {
  const ext = file.name.split('.').pop();
  const path = `settings/logo.${ext}`;
  return uploadFile(file, path);
}

export async function deleteFile(url: string): Promise<void> {
  try {
    const storageRef = ref(storage, url);
    await deleteObject(storageRef);
  } catch (error) {
    console.error('Error deleting file:', error);
  }
}

export { storage };
