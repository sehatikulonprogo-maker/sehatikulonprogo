import { NextResponse } from "next/server";
import { getAuthContext } from "@/auth";
import { findIndicatorById } from "@/app/api/_lib/indicators-store";
import {
  isVisibleForAudience,
  resolveDashboardQuery,
} from "@/app/api/_lib/visibility-filter";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/dashboard/indicators/[id]
 * Mengambil detail satu indikator dengan verifikasi visibilitas di server.
 * Jika pengguna Umum mencoba menembak ID indikator khusus Bupati -> 403 Forbidden.
 */
export async function GET(request: Request, context: RouteContext) {
  const auth = await getAuthContext();
  const { searchParams } = new URL(request.url);

  const query = resolveDashboardQuery(searchParams, auth.role);
  if (!query.ok) return query.response;

  const { id } = await context.params;
  const indicator = await findIndicatorById(id);

  if (!indicator) {
    return NextResponse.json(
      { error: "Indikator tidak ditemukan.", code: "NOT_FOUND" },
      { status: 404 }
    );
  }

  if (!isVisibleForAudience(indicator.visibility, query.audience)) {
    return NextResponse.json(
      {
        error: "Anda tidak memiliki izin untuk melihat indikator ini.",
        code: "INDICATOR_FORBIDDEN",
      },
      { status: 403 }
    );
  }

  return NextResponse.json(
    {
      meta: {
        role: auth.role,
        effectiveAudience: query.audience,
      },
      data: indicator,
    },
    {
      status: 200,
      headers: { "Cache-Control": "private, no-store" },
    }
  );
}
