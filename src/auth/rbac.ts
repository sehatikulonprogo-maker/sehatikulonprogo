import type { Audience, Role } from "./types";

/**
 * Daftar izin (permission) berdasarkan Matriks Hak Akses di PRD (Bagian 4.2).
 */
export type Permission =
  | "dashboard:view_public"
  | "dashboard:view_detail"
  | "dashboard:switch_audience"
  | "visibility:manage"
  | "users:manage"
  | "sync:trigger"
  | "audit:view";

export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  UMUM: ["dashboard:view_public"],
  ADMIN: ["dashboard:view_public", "dashboard:view_detail"],
  SUPER_ADMIN: [
    "dashboard:view_public",
    "dashboard:view_detail",
    "dashboard:switch_audience",
    "visibility:manage",
    "users:manage",
    "sync:trigger",
    "audit:view",
  ],
};

export function hasRole(
  userRole: Role,
  allowedRoles: readonly Role[]
): boolean {
  return allowedRoles.includes(userRole);
}

export function hasPermission(userRole: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[userRole].includes(permission);
}

export function getPermissionsForRole(userRole: Role): readonly Permission[] {
  return ROLE_PERMISSIONS[userRole];
}

/**
 * Menentukan apakah peran tertentu boleh mengakses data untuk audiens tertentu.
 * Pengunjung Umum hanya boleh mengakses data bertanda "UMUM" (FR-14).
 */
export function canAccessAudience(userRole: Role, audience: Audience): boolean {
  if (audience === "UMUM") return true;
  return userRole === "ADMIN" || userRole === "SUPER_ADMIN";
}
