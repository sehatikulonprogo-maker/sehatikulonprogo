import { NextResponse } from "next/server";
import { requirePermissionApi } from "@/auth";

/**
 * Endpoint terproteksi khusus Super Admin (permission: visibility:manage).
 * Pengunjung Umum -> 401 Unauthorized.
 * Admin biasa     -> 403 Forbidden.
 */
export async function GET() {
  const guard = await requirePermissionApi("visibility:manage");
  if (!guard.ok) return guard.response;

  return NextResponse.json(
    {
      ok: true,
      message: "Akses Super Admin terverifikasi di server.",
      user: guard.user,
    },
    { status: 200 }
  );
}
