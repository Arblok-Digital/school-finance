'use client';

import React, { useEffect, useState, useRef } from 'react';
import { ProtectedLayout } from '@/components/layout/ProtectedLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { useAuth } from '@/lib/hooks/useAuth';
import { useUIStore } from '@/store/uiStore';
import { getSettings, updateSettings, getUsers, updateUser, deleteUser, SchoolSettings } from '@/lib/firebase/firestore';
import { createUser } from '@/lib/firebase/auth';
import { uploadLogoSekolah } from '@/lib/firebase/storage';
import { UserProfile, UserRole } from '@/types/user';
import { School, Upload, X, UserPlus, Trash2, Edit2, Camera } from 'lucide-react';

// ──────────────────────────────────────────────────────────────────────────────
// Tahun ajaran options
// ──────────────────────────────────────────────────────────────────────────────
const currentYear = new Date().getFullYear();
const tahunAjaranOptions = Array.from({ length: 6 }, (_, i) => {
  const y = currentYear - 1 + i;
  return { value: `${y}/${y + 1}`, label: `${y}/${y + 1}` };
});

const roleOptions = Object.values(UserRole).map((r) => ({
  value: r,
  label: r.charAt(0).toUpperCase() + r.slice(1),
}));

const roleColors: Record<UserRole, 'blue' | 'green' | 'yellow' | 'gray'> = {
  [UserRole.ADMIN]: 'blue',
  [UserRole.BENDAHARA]: 'green',
  [UserRole.OWNER]: 'yellow',
  [UserRole.YAYASAN]: 'gray',
};

// ──────────────────────────────────────────────────────────────────────────────
// Add User Modal
// ──────────────────────────────────────────────────────────────────────────────
interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
}

function AddUserModal({ isOpen, onClose, onSuccess }: AddUserModalProps) {
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.BENDAHARA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { addToast } = useUIStore();

  const reset = () => {
    setEmail(''); setDisplayName(''); setPassword('');
    setRole(UserRole.BENDAHARA); setError('');
  };

  const handleClose = () => { reset(); onClose(); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !displayName || !password) {
      setError('Semua field wajib diisi.');
      return;
    }
    if (password.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }
    setLoading(true);
    try {
      const newUser = await createUser(email.trim(), password, displayName.trim(), role);
      addToast(`User ${displayName} berhasil ditambahkan`, 'success');
      onSuccess(newUser);
      handleClose();
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/email-already-in-use') {
        setError('Email sudah digunakan.');
      } else {
        setError('Gagal menambahkan user. Coba lagi.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Tambah User Baru"
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={handleClose} disabled={loading}>Batal</Button>
          <Button onClick={handleSubmit} loading={loading} leftIcon={<UserPlus size={15} />}>
            Tambah User
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2 border border-red-100">
            {error}
          </div>
        )}
        <Input
          label="Nama Lengkap"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Nama lengkap"
          required
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@sekolah.ac.id"
          required
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Min. 6 karakter"
          required
        />
        <Select
          label="Role"
          options={roleOptions}
          value={role}
          onChange={(v) => setRole(v as UserRole)}
          required
        />
      </form>
    </Modal>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Edit User Role Modal
// ──────────────────────────────────────────────────────────────────────────────
interface EditUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onSuccess: (updated: UserProfile) => void;
}

function EditUserModal({ isOpen, onClose, user, onSuccess }: EditUserModalProps) {
  const [role, setRole] = useState<UserRole>(user.role);
  const [isActive, setIsActive] = useState(user.isActive);
  const [loading, setLoading] = useState(false);
  const { addToast } = useUIStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateUser(user.uid, { role, isActive });
      addToast('User berhasil diperbarui', 'success');
      onSuccess({ ...user, role, isActive });
      onClose();
    } catch {
      addToast('Gagal memperbarui user', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Edit User: ${user.displayName}`}
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>Batal</Button>
          <Button onClick={handleSubmit} loading={loading}>Simpan</Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Select
          label="Role"
          options={roleOptions}
          value={role}
          onChange={(v) => setRole(v as UserRole)}
        />
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-700">Status Aktif</label>
          <button
            type="button"
            onClick={() => setIsActive(!isActive)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              isActive ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                isActive ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className="text-sm text-gray-500">{isActive ? 'Aktif' : 'Nonaktif'}</span>
        </div>
      </form>
    </Modal>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Main Settings Page
// ──────────────────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  const { user, isAdmin } = useAuth();
  const { addToast } = useUIStore();

  // ── School Settings ──────────────────────────────────────────────
  const [settings, setSettings] = useState<SchoolSettings>({
    namaSekolah: '',
    tahunAjaranAktif: '2024/2025',
    alamat: '',
    telepon: '',
  });
  const [settingsLoading, setSettingsLoading] = useState(false);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [logoFile, setLogoFile] = useState<File | undefined>();
  const [logoPreview, setLogoPreview] = useState<string | undefined>();
  const [logoUploading, setLogoUploading] = useState(false);
  const logoInputRef = useRef<HTMLInputElement>(null);

  // ── Users ────────────────────────────────────────────────────────
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [showAddUser, setShowAddUser] = useState(false);
  const [editingUser, setEditingUser] = useState<UserProfile | undefined>();
  const [deleteUserId, setDeleteUserId] = useState<string | undefined>();
  const [deleteUserName, setDeleteUserName] = useState('');
  const [deleteConfirmLoading, setDeleteConfirmLoading] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  // ── Load data ────────────────────────────────────────────────────
  useEffect(() => {
    setSettingsLoading(true);
    getSettings()
      .then((s) => setSettings(s))
      .catch(() => addToast('Gagal memuat pengaturan', 'error'))
      .finally(() => setSettingsLoading(false));

    if (isAdmin) {
      setUsersLoading(true);
      getUsers()
        .then(setUsers)
        .catch(() => addToast('Gagal memuat daftar user', 'error'))
        .finally(() => setUsersLoading(false));
    }
  }, [isAdmin]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Logo selection ───────────────────────────────────────────────
  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      addToast('File harus berupa gambar', 'error');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      addToast('Ukuran gambar maksimal 2MB', 'error');
      return;
    }
    setLogoFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setLogoPreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  // ── Save settings ────────────────────────────────────────────────
  const handleSaveSettings = async () => {
    if (!settings.namaSekolah.trim()) {
      addToast('Nama sekolah wajib diisi', 'error');
      return;
    }
    setSettingsSaving(true);
    try {
      let logoUrl = settings.logoUrl;
      if (logoFile) {
        setLogoUploading(true);
        try {
          logoUrl = await uploadLogoSekolah(logoFile);
          setLogoFile(undefined);
        } finally {
          setLogoUploading(false);
        }
      }
      await updateSettings({ ...settings, logoUrl });
      setSettings((prev) => ({ ...prev, logoUrl }));
      addToast('Pengaturan berhasil disimpan', 'success');
    } catch {
      addToast('Gagal menyimpan pengaturan', 'error');
    } finally {
      setSettingsSaving(false);
    }
  };

  // ── Delete user ──────────────────────────────────────────────────
  const handleDeleteUser = async () => {
    if (!deleteUserId) return;
    setDeleteConfirmLoading(true);
    try {
      await deleteUser(deleteUserId);
      setUsers((prev) => prev.filter((u) => u.uid !== deleteUserId));
      addToast('User berhasil dihapus', 'success');
    } catch {
      addToast('Gagal menghapus user', 'error');
    } finally {
      setDeleteConfirmLoading(false);
      setDeleteConfirmOpen(false);
      setDeleteUserId(undefined);
    }
  };

  if (!user) return null;

  return (
    <ProtectedLayout title="Pengaturan">
      <div className="space-y-5 max-w-2xl">
        <PageHeader title="Pengaturan" subtitle="Konfigurasi sekolah dan manajemen user" />

        {/* ── School Settings Card ─────────────────────────── */}
        <Card>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center">
              <School size={19} className="text-blue-600" />
            </div>
            <h2 className="text-base font-bold text-gray-900">Data Sekolah</h2>
          </div>

          {settingsLoading ? (
            <div className="flex justify-center py-8"><Spinner /></div>
          ) : (
            <div className="space-y-4">
              {/* Logo upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Logo Sekolah</label>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {logoPreview || settings.logoUrl ? (
                      <img
                        src={logoPreview ?? settings.logoUrl}
                        alt="Logo"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Camera size={24} className="text-gray-300" />
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <input
                      ref={logoInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleLogoChange}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => logoInputRef.current?.click()}
                      leftIcon={<Upload size={14} />}
                    >
                      Upload Logo
                    </Button>
                    {(logoPreview || logoFile) && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => { setLogoFile(undefined); setLogoPreview(undefined); }}
                      >
                        <X size={14} className="mr-1" /> Batalkan
                      </Button>
                    )}
                    <p className="text-xs text-gray-400">PNG/JPG, maks 2MB</p>
                  </div>
                </div>
              </div>

              {/* Nama Sekolah */}
              <Input
                label="Nama Sekolah"
                value={settings.namaSekolah}
                onChange={(e) => setSettings((p) => ({ ...p, namaSekolah: e.target.value }))}
                placeholder="Masukkan nama sekolah"
                required
              />

              {/* Alamat */}
              <Input
                label="Alamat (opsional)"
                value={settings.alamat ?? ''}
                onChange={(e) => setSettings((p) => ({ ...p, alamat: e.target.value }))}
                placeholder="Alamat sekolah"
              />

              {/* Telepon */}
              <Input
                label="Telepon (opsional)"
                value={settings.telepon ?? ''}
                onChange={(e) => setSettings((p) => ({ ...p, telepon: e.target.value }))}
                placeholder="08xxx"
                type="tel"
              />

              {/* Tahun Ajaran */}
              <Select
                label="Tahun Ajaran Aktif"
                options={tahunAjaranOptions}
                value={settings.tahunAjaranAktif}
                onChange={(v) => setSettings((p) => ({ ...p, tahunAjaranAktif: v }))}
                required
              />

              <Button
                onClick={handleSaveSettings}
                loading={settingsSaving || logoUploading}
                className="w-full sm:w-auto"
              >
                {logoUploading ? 'Mengupload logo...' : 'Simpan Pengaturan'}
              </Button>
            </div>
          )}
        </Card>

        {/* ── User Management (Admin only) ─────────────────── */}
        {isAdmin && (
          <Card>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-purple-100 rounded-xl flex items-center justify-center">
                  <UserPlus size={19} className="text-purple-600" />
                </div>
                <h2 className="text-base font-bold text-gray-900">Manajemen User</h2>
              </div>
              <Button
                size="sm"
                onClick={() => setShowAddUser(true)}
                leftIcon={<UserPlus size={15} />}
              >
                Tambah User
              </Button>
            </div>

            {usersLoading ? (
              <div className="flex justify-center py-8"><Spinner /></div>
            ) : users.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">Belum ada user</p>
            ) : (
              <div className="space-y-2">
                {users.map((u) => (
                  <div
                    key={u.uid}
                    className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    {/* Avatar */}
                    <div className="w-9 h-9 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                      {u.displayName.charAt(0).toUpperCase()}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-gray-900 truncate">{u.displayName}</p>
                        <Badge color={roleColors[u.role]}>{u.role}</Badge>
                        {!u.isActive && <Badge color="gray">Nonaktif</Badge>}
                      </div>
                      <p className="text-xs text-gray-400 truncate">{u.email}</p>
                    </div>

                    {/* Actions — can't edit/delete yourself */}
                    {u.uid !== user.uid && (
                      <div className="flex gap-1 flex-shrink-0">
                        <button
                          onClick={() => setEditingUser(u)}
                          className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          onClick={() => {
                            setDeleteUserId(u.uid);
                            setDeleteUserName(u.displayName);
                            setDeleteConfirmOpen(true);
                          }}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Hapus"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {/* ── App Info ─────────────────────────────────────── */}
        <Card>
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Informasi Aplikasi</h2>
          <div className="space-y-2 text-sm text-gray-500">
            <div className="flex justify-between">
              <span>Versi</span>
              <span className="font-medium text-gray-700">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span>Platform</span>
              <span className="font-medium text-gray-700">Progressive Web App</span>
            </div>
            <div className="flex justify-between">
              <span>Login sebagai</span>
              <span className="font-medium text-gray-700 truncate ml-4">{user.email}</span>
            </div>
            <div className="flex justify-between">
              <span>Role</span>
              <Badge color={roleColors[user.role]}>{user.role}</Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* ── Modals ─────────────────────────────────────────────── */}
      <AddUserModal
        isOpen={showAddUser}
        onClose={() => setShowAddUser(false)}
        onSuccess={(newUser) => setUsers((prev) => [...prev, newUser])}
      />

      {editingUser && (
        <EditUserModal
          isOpen={!!editingUser}
          onClose={() => setEditingUser(undefined)}
          user={editingUser}
          onSuccess={(updated) => {
            setUsers((prev) => prev.map((u) => (u.uid === updated.uid ? updated : u)));
            setEditingUser(undefined);
          }}
        />
      )}

      {/* Delete confirm */}
      <Modal
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        title="Hapus User"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteConfirmOpen(false)} disabled={deleteConfirmLoading}>
              Batal
            </Button>
            <Button variant="danger" onClick={handleDeleteUser} loading={deleteConfirmLoading}>
              Ya, Hapus
            </Button>
          </>
        }
      >
        <p className="text-sm text-gray-600">
          Yakin ingin menghapus user <span className="font-semibold text-gray-900">"{deleteUserName}"</span>?
          Tindakan ini tidak dapat dibatalkan.
        </p>
      </Modal>
    </ProtectedLayout>
  );
}
