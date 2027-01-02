import { NextResponse } from "next/server";
import { canAccessAudience, type Audience, type Role } from "@/auth";
import {
  isValidAudience,
  isValidBidang,
  type Bidang,
  type IndicatorRecord,
  type Visibility,
} from "./indicator-types";

/**
 * Memeriksa apakah indikator dengan atribut visibilitas tertentu
 * boleh dikirim untuk audiens target (FR-12 & FR-14).
 */
export function isVisibleForAudience(
  visibility: Visibility,
  audience: Audience
): boolean {
  if (visibility === "KEDUANYA") return true;
  return visibility === audience;
}

/**
 * Menyaring daftar indikator di sisi server berdasarkan audiens efektif
 * (dan opsional filter bidang).
 */
export function filterIndicatorsForAudience(
  indicators: IndicatorRecord[],
  audience: Audience,
  bidang?: Bidang | null
): IndicatorRecord[] {
  return indicators.filter((item) => {
    if (!isVisibleForAudience(item.visibility, audience)) return false;
    if (bidang && item.bidang !== bidang) return false;
    return true;
  });
}

type AudienceResolution =
  | { ok: true; audience: Audience; bidang: Bidang | null }
  | { ok: false; response: NextResponse };

/**
 * Memvalidasi parameter query `audience` dan `bidang` terhadap peran user di server.
 *
 * Aturan ketat FR-14:
 * - Pengguna UMUM yang meminta `?audience=BUPATI` langsung ditolak (403 Forbidden).
 * - Jika `audience` tidak dikirim: UMUM -> "UMUM", ADMIN/SUPER_ADMIN -> "BUPATI".
 */
export function resolveDashboardQuery(
  searchParams: URLSearchParams,
  role: Role
): AudienceResolution {
  const rawAudience = searchParams.get("audience")?.trim().toUpperCase();
  const rawBidang = searchParams.get("bidang")?.trim().toUpperCase();

  let audience: Audience;
  if (!rawAudience) {
    audience = role === "UMUM" ? "UMUM" : "BUPATI";
  } else if (isValidAudience(rawAudience)) {
    audience = rawAudience;
  } else {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "Parameter audience tidak valid. Gunakan 'UMUM' atau 'BUPATI'.",
          code: "INVALID_AUDIENCE",
        },
        { status: 400 }
      ),
    };
  }

  if (!canAccessAudience(role, audience)) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error:
            "Akses ditolak. Pengguna Umum hanya dapat mengakses data untuk audiens Umum.",
          code: "AUDIENCE_FORBIDDEN",
        },
        { status: 403 }
      ),
    };
  }

  let bidang: Bidang | null = null;
  if (rawBidang) {
    if (!isValidBidang(rawBidang)) {
      return {
        ok: false,
        response: NextResponse.json(
          {
            error:
              "Parameter bidang tidak valid. Gunakan KESMAS, P2, SDK, SEKRETARIAT, atau YANKES.",
            code: "INVALID_BIDANG",
          },
          { status: 400 }
        ),
      };
    }
    bidang = rawBidang;
  }

  return { ok: true, audience, bidang };
}
