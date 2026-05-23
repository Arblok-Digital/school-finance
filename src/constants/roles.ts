import { UserRole } from '@/types/user';

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.ADMIN]: 'Admin',
  [UserRole.BENDAHARA]: 'Bendahara',
  [UserRole.OWNER]: 'Owner',
  [UserRole.YAYASAN]: 'Yayasan',
};

export interface RolePermissions {
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canViewReports: boolean;
  canManageUsers: boolean;
  canManageSettings: boolean;
}

export const ROLE_PERMISSIONS: Record<UserRole, RolePermissions> = {
  [UserRole.ADMIN]: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canViewReports: true,
    canManageUsers: true,
    canManageSettings: true,
  },
  [UserRole.BENDAHARA]: {
    canCreate: true,
    canEdit: true,
    canDelete: false,
    canViewReports: true,
    canManageUsers: false,
    canManageSettings: false,
  },
  [UserRole.OWNER]: {
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canViewReports: true,
    canManageUsers: false,
    canManageSettings: false,
  },
  [UserRole.YAYASAN]: {
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canViewReports: true,
    canManageUsers: false,
    canManageSettings: false,
  },
};

export const READ_ONLY_ROLES: UserRole[] = [UserRole.OWNER, UserRole.YAYASAN];
export const FULL_ACCESS_ROLES: UserRole[] = [UserRole.ADMIN, UserRole.BENDAHARA];
