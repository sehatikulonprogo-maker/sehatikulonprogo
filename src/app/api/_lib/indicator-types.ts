import type { Audience } from "@/auth";

/**
 * Atribut visibilitas setiap indikator/widget sesuai FR-12.
 */
export type Visibility = "UMUM" | "BUPATI" | "KEDUANYA";

/**
 * 5 bidang Dinas Kesehatan Kabupaten Kulon Progo sesuai FR-07.
 */
export type Bidang = "KESMAS" | "P2" | "SDK" | "SEKRETARIAT" | "YANKES";

export type WidgetType = "KPI_CARD" | "BAR_CHART" | "PIE_CHART" | "TABLE";

export interface IndicatorDataPoint {
  label: string;
  value: number;
  unit?: string;
}

export interface IndicatorRecord {
  id: string;
  code: string;
  title: string;
  description: string;
  bidang: Bidang;
  widgetType: WidgetType;
  visibility: Visibility;
  period: string;
  unit: string;
  summaryValue: number;
  series: IndicatorDataPoint[];
  updatedAt: string;
}

export const VALID_BIDANG: readonly Bidang[] = [
  "KESMAS",
  "P2",
  "SDK",
  "SEKRETARIAT",
  "YANKES",
];

export const VALID_AUDIENCES: readonly Audience[] = ["UMUM", "BUPATI"];

export const VALID_VISIBILITIES: readonly Visibility[] = [
  "UMUM",
  "BUPATI",
  "KEDUANYA",
];

export function isValidBidang(value: string): value is Bidang {
  return (VALID_BIDANG as readonly string[]).includes(value);
}

export function isValidAudience(value: string): value is Audience {
  return (VALID_AUDIENCES as readonly string[]).includes(value);
}

export function isValidVisibility(value: string): value is Visibility {
  return (VALID_VISIBILITIES as readonly string[]).includes(value);
}
