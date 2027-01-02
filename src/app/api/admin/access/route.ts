import { NextResponse } from "next/server";
import { getPermissionsForRole, requireRoleApi } from "@/auth";

/**
 * Endpoint terproteksi untuk Admin & Super Admin.
 * Pengunjung Umum -> 401 Unauthorized.
 */
export async function GET() {
  const guard = await requireRoleApi(["ADMIN", "SUPER_ADMIN"]);
  if (!guard.ok) return guard.response;

  return NextResponse.json(
    {
      ok: true,
      user: guard.user,
      permissions: getPermissionsForRole(guard.role),
    },
    { status: 200 }
  );
}
