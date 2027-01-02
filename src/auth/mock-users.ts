import { hashPassword } from "./password";
import type { AuthUserRecord } from "./types";

/**
 * User tiruan per peran untuk Fase 0 & Fase 1.
 *
 * Kredensial uji (development):
 * - Super Admin : superadmin@dinkes.kulonprogokab.go.id / SuperAdmin123!
 * - Admin       : admin@dinkes.kulonprogokab.go.id      / Admin123!
 * - Umum        : akses langsung tanpa login (FR-15)
 *
 * TODO (Fase 2): Ganti lookup ini dengan query Prisma ke tabel User di PostgreSQL.
 */
const MOCK_USERS: AuthUserRecord[] = [
  {
    id: "usr-super-admin-1",
    name: "Super Admin Dinkes",
    email: "superadmin@dinkes.kulonprogokab.go.id",
    role: "SUPER_ADMIN",
    passwordHash: hashPassword("SuperAdmin123!"),
    isActive: true,
  },
  {
    id: "usr-admin-1",
    name: "Admin Staf Dinkes",
    email: "admin@dinkes.kulonprogokab.go.id",
    role: "ADMIN",
    passwordHash: hashPassword("Admin123!"),
    isActive: true,
  },
];

export async function findUserByEmail(
  email: string
): Promise<AuthUserRecord | null> {
  const normalized = email.trim().toLowerCase();
  const user = MOCK_USERS.find((u) => u.email.toLowerCase() === normalized);
  return user ?? null;
}

export async function findUserById(id: string): Promise<AuthUserRecord | null> {
  const user = MOCK_USERS.find((u) => u.id === id);
  return user ?? null;
}
