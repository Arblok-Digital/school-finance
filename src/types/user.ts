export enum UserRole {
  ADMIN = 'admin',
  BENDAHARA = 'bendahara',
  OWNER = 'owner',
  YAYASAN = 'yayasan',
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  photoURL?: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}
