export interface LoginFormData {
  email: string;
  password: string;
}

export interface LoginErrors {
  email?: string;
  password?: string;
}

export function validateLoginForm(data: LoginFormData): LoginErrors {
  const errors: LoginErrors = {};

  if (!data.email) {
    errors.email = 'Email wajib diisi';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Format email tidak valid';
  }

  if (!data.password) {
    errors.password = 'Password wajib diisi';
  } else if (data.password.length < 6) {
    errors.password = 'Password minimal 6 karakter';
  }

  return errors;
}

export interface CreateUserFormData {
  email: string;
  password: string;
  confirmPassword: string;
  displayName: string;
  role: string;
}

export interface CreateUserErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  displayName?: string;
  role?: string;
}

export function validateCreateUserForm(data: CreateUserFormData): CreateUserErrors {
  const errors: CreateUserErrors = {};

  if (!data.email) errors.email = 'Email wajib diisi';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Format email tidak valid';

  if (!data.password) errors.password = 'Password wajib diisi';
  else if (data.password.length < 6) errors.password = 'Password minimal 6 karakter';

  if (!data.confirmPassword) errors.confirmPassword = 'Konfirmasi password wajib diisi';
  else if (data.password !== data.confirmPassword) errors.confirmPassword = 'Password tidak cocok';

  if (!data.displayName) errors.displayName = 'Nama wajib diisi';

  if (!data.role) errors.role = 'Role wajib dipilih';

  return errors;
}
