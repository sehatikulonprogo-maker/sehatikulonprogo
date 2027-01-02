import { NextResponse } from "next/server";
import { getAuthContext } from "@/auth";
import { VALID_BIDANG, type Bidang } from "@/app/api/_lib/indicator-types";
import {
  getLatestUpdatedAt,
  listAllIndicators,
} from "@/app/api/_lib/indicators-store";
import {
  filterIndicatorsForAudience,
  resolveDashboardQuery,
} from "@/app/api/_lib/visibility-filter";

/**
 * GET /api/dashboard/summary
 * Ringkasan untuk halaman beranda (FR-06, FR-08, FR-09) yang dihitung
 * hanya dari indikator yang lolos filter visibilitas server-side (FR-14).
 */
export async function GET(request: Request) {
  const auth = await getAuthContext();
  const { searchParams } = new URL(request.url);

  const query = resolveDashboardQuery(searchParams, auth.role);
  if (!query.ok) return query.response;

  const allIndicators = await listAllIndicators();
  const visible = filterIndicatorsForAudience(allIndicators, query.audience);

  const countByBidang = VALID_BIDANG.reduce(
    (acc, bidang) => {
      acc[bidang] = visible.filter((item) => item.bidang === bidang).length;
      return acc;
    },
    {} as Record<Bidang, number>
  );

  const topDiseases =
    visible.find((item) => item.code === "P2_TOP_DISEASES") ?? null;
  const inpatientOutpatient =
    visible.find((item) => item.code === "YANKES_VISITS") ?? null;

  return NextResponse.json(
    {
      meta: {
        role: auth.role,
        effectiveAudience: query.audience,
        totalIndicators: visible.length,
        lastUpdatedAt: getLatestUpdatedAt(visible),
      },
      summary: {
        countByBidang,
        highlights: {
          topDiseases,
          inpatientOutpatient,
        },
        kpiCards: visible.filter((item) => item.widgetType === "KPI_CARD"),
      },
    },
    {
      status: 200,
      headers: { "Cache-Control": "private, no-store" },
    }
  );
}
