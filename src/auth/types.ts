export type Role = "UMUM" | "ADMIN" | "SUPER_ADMIN";

export type AuthenticatedRole = Exclude<Role, "UMUM">;

export type Audience = "UMUM" | "BUPATI";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: AuthenticatedRole;
}

export interface AuthUserRecord extends SessionUser {
  passwordHash: string;
  isActive: boolean;
}

export interface AuthContext {
  isAuthenticated: boolean;
  role: Role;
  user: SessionUser | null;
}
