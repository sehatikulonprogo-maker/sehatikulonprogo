import type { IndicatorRecord, Visibility } from "./indicator-types";

/**
 * Data tiruan indikator kesehatan Kabupaten Kulon Progo untuk Fase 1.
 * Mencakup 5 bidang (Kesmas, P2, SDK, Sekretariat, Yankes) serta
 * indikator prioritas PRD (FR-06, FR-07, FR-08, FR-09, FR-12).
 *
 * TODO (Fase 2): Ganti in-memory store ini dengan query Prisma ke tabel Indicator di PostgreSQL.
 */
const INITIAL_INDICATORS: IndicatorRecord[] = [
  {
    id: "ind-p2-penyakit-terbanyak",
    code: "P2_TOP_DISEASES",
    title: "Penyakit Terbanyak",
    description:
      "Distribusi kasus penyakit menular & tidak menular terbanyak di Kabupaten Kulon Progo (FR-08).",
    bidang: "P2",
    widgetType: "BAR_CHART",
    visibility: "KEDUANYA",
    period: "2026-Q4",
    unit: "kasus",
    summaryValue: 2840,
    series: [
      { label: "ISPA", value: 1420, unit: "kasus" },
      { label: "Diare", value: 680, unit: "kasus" },
      { label: "DBD", value: 410, unit: "kasus" },
      { label: "TB", value: 330, unit: "kasus" },
    ],
    updatedAt: "2026-12-27T08:00:00.000Z",
  },
  {
    id: "ind-yankes-rawat-jalan-inap",
    code: "YANKES_VISITS",
    title: "Kunjungan Rawat Jalan & Rawat Inap",
    description:
      "Rekap agregat kunjungan rawat jalan dan rawat inap fasilitas kesehatan daerah (FR-09).",
    bidang: "YANKES",
    widgetType: "PIE_CHART",
    visibility: "KEDUANYA",
    period: "2026-Q4",
    unit: "kunjungan",
    summaryValue: 48650,
    series: [
      { label: "Rawat Jalan", value: 41200, unit: "kunjungan" },
      { label: "Rawat Inap", value: 7450, unit: "kunjungan" },
    ],
    updatedAt: "2026-12-27T08:00:00.000Z",
  },
  {
    id: "ind-kesmas-imunisasi",
    code: "KESMAS_IMMUNIZATION",
    title: "Cakupan Imunisasi Dasar Lengkap",
    description:
      "Persentase bayi usia 0-11 bulan yang mendapatkan imunisasi dasar lengkap.",
    bidang: "KESMAS",
    widgetType: "KPI_CARD",
    visibility: "UMUM",
    period: "2026-Q4",
    unit: "%",
    summaryValue: 94.2,
    series: [
      { label: "Tercapai", value: 94.2, unit: "%" },
      { label: "Belum Tercapai", value: 5.8, unit: "%" },
    ],
    updatedAt: "2026-12-27T08:00:00.000Z",
  },
  {
    id: "ind-kesmas-stunting-detail",
    code: "KESMAS_STUNTING_BUPATI",
    title: "Prevalensi Stunting per Kapanewon (Evaluasi Kebijakan)",
    description:
      "Rincian prevalensi stunting untuk prioritas intervensi anggaran dan kebijakan Bupati.",
    bidang: "KESMAS",
    widgetType: "TABLE",
    visibility: "BUPATI",
    period: "2026-Q4",
    unit: "%",
    summaryValue: 11.4,
    series: [
      { label: "Samigaluh", value: 14.8, unit: "%" },
      { label: "Kalibawang", value: 13.1, unit: "%" },
      { label: "Kokap", value: 12.6, unit: "%" },
      { label: "Wates", value: 8.9, unit: "%" },
    ],
    updatedAt: "2026-12-27T08:00:00.000Z",
  },
  {
    id: "ind-sdk-nakes",
    code: "SDK_HEALTH_WORKERS",
    title: "Distribusi Tenaga Kesehatan & Ketersediaan Obat",
    description:
      "Data rasio dokter, perawat, bidan, dan stok obat esensial puskesmas untuk evaluasi Bupati.",
    bidang: "SDK",
    widgetType: "BAR_CHART",
    visibility: "BUPATI",
    period: "2026-Q4",
    unit: "orang",
    summaryValue: 1285,
    series: [
      { label: "Perawat", value: 540, unit: "orang" },
      { label: "Bidan", value: 410, unit: "orang" },
      { label: "Dokter Umum", value: 145, unit: "orang" },
      { label: "Tenaga Farmasi", value: 190, unit: "orang" },
    ],
    updatedAt: "2026-12-27T08:00:00.000Z",
  },
  {
    id: "ind-sekretariat-anggaran",
    code: "SEKRETARIAT_BUDGET_EXECUTION",
    title: "Serapan Anggaran Program Prioritas",
    description:
      "Persentase realisasi anggaran per bidang Dinas Kesehatan khusus laporan eksekutif Bupati.",
    bidang: "SEKRETARIAT",
    widgetType: "BAR_CHART",
    visibility: "BUPATI",
    period: "2026-Q4",
    unit: "%",
    summaryValue: 88.6,
    series: [
      { label: "Yankes", value: 92.4, unit: "%" },
      { label: "Kesmas", value: 90.1, unit: "%" },
      { label: "P2", value: 87.5, unit: "%" },
      { label: "SDK", value: 84.3, unit: "%" },
    ],
    updatedAt: "2026-12-27T08:00:00.000Z",
  },
  {
    id: "ind-sekretariat-layanan-publik",
    code: "SEKRETARIAT_PUBLIC_INDEX",
    title: "Indeks Kepuasan Masyarakat (IKM)",
    description:
      "Nilai indeks kepuasan masyarakat terhadap layanan Dinas Kesehatan dan Puskesmas.",
    bidang: "SEKRETARIAT",
    widgetType: "KPI_CARD",
    visibility: "UMUM",
    period: "2026-Q4",
    unit: "poin",
    summaryValue: 86.4,
    series: [{ label: "IKM 2026", value: 86.4, unit: "poin" }],
    updatedAt: "2026-12-27T08:00:00.000Z",
  },
];

// Gunakan globalThis agar perubahan visibilitas di dev server (HMR) tetap konsisten antar request.
const globalForStore = globalThis as unknown as {
  __sehatiIndicators?: IndicatorRecord[];
};

function getStore(): IndicatorRecord[] {
  if (!globalForStore.__sehatiIndicators) {
    globalForStore.__sehatiIndicators = INITIAL_INDICATORS.map((item) => ({
      ...item,
      series: item.series.map((point) => ({ ...point })),
    }));
  }
  return globalForStore.__sehatiIndicators;
}

export async function listAllIndicators(): Promise<IndicatorRecord[]> {
  return getStore().map((item) => ({
    ...item,
    series: item.series.map((point) => ({ ...point })),
  }));
}

export async function findIndicatorById(
  id: string
): Promise<IndicatorRecord | null> {
  const found = getStore().find((item) => item.id === id);
  if (!found) return null;
  return {
    ...found,
    series: found.series.map((point) => ({ ...point })),
  };
}

export async function updateIndicatorVisibility(
  id: string,
  visibility: Visibility
): Promise<IndicatorRecord | null> {
  const store = getStore();
  const target = store.find((item) => item.id === id);
  if (!target) return null;

  target.visibility = visibility;
  target.updatedAt = new Date().toISOString();

  return {
    ...target,
    series: target.series.map((point) => ({ ...point })),
  };
}

export function getLatestUpdatedAt(indicators: IndicatorRecord[]): string | null {
  if (indicators.length === 0) return null;
  return indicators.reduce((latest, item) =>
    item.updatedAt > latest ? item.updatedAt : latest
  , indicators[0].updatedAt);
}
