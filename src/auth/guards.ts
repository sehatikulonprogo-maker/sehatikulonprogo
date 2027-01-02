import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { hasPermission, hasRole, type Permission } from "./rbac";
import { getAuthContext, getSession } from "./session";
import type { AuthenticatedRole, Role, SessionUser } from "./types";

type ApiGuardSuccess = {
  ok: true;
  user: SessionUser;
  role: AuthenticatedRole;
};

type ApiGuardFailure = {
  ok: false;
  response: NextResponse;
};

export type ApiGuardResult = ApiGuardSuccess | ApiGuardFailure;

function unauthorizedResponse(message = "Autentikasi diperlukan."): NextResponse {
  return NextResponse.json({ error: message, code: "UNAUTHORIZED" }, { status: 401 });
}

function forbiddenResponse(
  message = "Anda tidak memiliki izin untuk mengakses sumber daya ini."
): NextResponse {
  return NextResponse.json({ error: message, code: "FORBIDDEN" }, { status: 403 });
}

/**
 * Guard untuk API Route Handler: mewajibkan user sudah login (Admin atau Super Admin).
 */
export async function requireAuthApi(): Promise<ApiGuardResult> {
  const user = await getSession();
  if (!user) {
    return { ok: false, response: unauthorizedResponse() };
  }

  return { ok: true, user, role: user.role };
}

/**
 * Guard untuk API Route Handler: mewajibkan login + salah satu peran yang diizinkan.
 */
export async function requireRoleApi(
  allowedRoles: readonly AuthenticatedRole[]
): Promise<ApiGuardResult> {
  const auth = await requireAuthApi();
  if (!auth.ok) return auth;

  if (!hasRole(auth.role, allowedRoles)) {
    return { ok: false, response: forbiddenResponse() };
  }

  return auth;
}

/**
 * Guard untuk API Route Handler: mewajibkan permission tertentu di sisi server.
 */
export async function requirePermissionApi(
  permission: Permission
): Promise<ApiGuardResult> {
  const ctx = await getAuthContext();

  if (!ctx.isAuthenticated || !ctx.user) {
    return { ok: false, response: unauthorizedResponse() };
  }

  if (!hasPermission(ctx.role, permission)) {
    return { ok: false, response: forbiddenResponse() };
  }

  return { ok: true, user: ctx.user, role: ctx.user.role };
}

/**
 * Guard untuk Server Component / Page: mewajibkan login, jika tidak diarahkan ke /admin/login.
 */
export async function requirePageSession(): Promise<SessionUser> {
  const session = await getSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

/**
 * Guard untuk Server Component / Page: mewajibkan peran tertentu,
 * jika peran tidak cukup diarahkan ke /admin/forbidden.
 */
export async function requirePageRole(
  allowedRoles: readonly Role[]
): Promise<SessionUser> {
  const session = await requirePageSession();
  if (!hasRole(session.role, allowedRoles)) {
    redirect("/admin/forbidden");
  }
  return session;
}

/**
 * Guard untuk Server Component / Page: mewajibkan permission tertentu.
 */
export async function requirePagePermission(
  permission: Permission
): Promise<SessionUser> {
  const session = await requirePageSession();
  if (!hasPermission(session.role, permission)) {
    redirect("/admin/forbidden");
  }
  return session;
}
