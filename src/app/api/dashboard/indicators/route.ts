import { NextResponse } from "next/server";
import { getAuthContext } from "@/auth";
import {
  getLatestUpdatedAt,
  listAllIndicators,
} from "@/app/api/_lib/indicators-store";
import {
  filterIndicatorsForAudience,
  resolveDashboardQuery,
} from "@/app/api/_lib/visibility-filter";

/**
 * GET /api/dashboard/indicators
 * Query params:
 * - audience?: "UMUM" | "BUPATI" (Umum hanya boleh UMUM; meminta BUPATI -> 403)
 * - bidang?: "KESMAS" | "P2" | "SDK" | "SEKRETARIAT" | "YANKES"
 *
 * Penyaringan dilakukan 100% di sisi server (FR-12 & FR-14).
 */
export async function GET(request: Request) {
  const auth = await getAuthContext();
  const { searchParams } = new URL(request.url);

  const query = resolveDashboardQuery(searchParams, auth.role);
  if (!query.ok) return query.response;

  const allIndicators = await listAllIndicators();
  const filtered = filterIndicatorsForAudience(
    allIndicators,
    query.audience,
    query.bidang
  );

  return NextResponse.json(
    {
      meta: {
        role: auth.role,
        effectiveAudience: query.audience,
        bidang: query.bidang,
        total: filtered.length,
        lastUpdatedAt: getLatestUpdatedAt(filtered),
      },
      data: filtered,
    },
    {
      status: 200,
      headers: { "Cache-Control": "private, no-store" },
    }
  );
}
