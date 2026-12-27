# Pembagian Tugas: Sehati Kulon Progo

| Developer | Nama | Modul | Folder | Total poin |
|---|---|---|---|---|
| Dev 1 | Muhammad Dhafin Alfeizar Gandhang | Data & Sinkronisasi | `sync/` | 21 |
| Dev 2 | Bobby Rahman Hartanto | Akses & Admin | `api/`, `auth/`, `admin/` | 21 |
| Dev 3 | Diayu Nur Aini | Dashboard & Visualisasi | `dashboard/` | 21 |

Poin adalah estimasi relatif beban kerja, bukan jumlah jam.

**Usulan stack** (tidak ditentukan di PRD): Next.js + TypeScript, PostgreSQL + Prisma, Recharts, shadcn/ui.

## Fase 0: Fondasi (22–27 Des 2026)

Semua hasil direview bertiga sebelum lanjut ke Fase 1.

- [ ] **Dev 1:** skema database dan data dummy (3)
- [ ] **Dev 2:** repo, struktur proyek, UI library, user tiruan per peran (3)
- [ ] **Dev 3:** kontrak API, mock JSON, draf template spreadsheet (3)
- [ ] **Bersama:** putuskan cara Bupati mengakses dashboard

## Fase 1: Pengerjaan paralel (28 Des 2026 – 17 Jan 2027)

### Dev 1: Data & Sinkronisasi (16)
- [ ] Koneksi Google Sheets API (read-only) dan cache, FR-01 (3)
- [ ] Pemetaan kolom ke indikator lewat konfigurasi, FR-02 (5)
- [ ] Validasi data dan log baris gagal, FR-03 (3)
- [ ] Tombol sinkron manual dan pencatatan waktu update, FR-04, FR-05 (2)
- [ ] Unit test parser dan agregasi (3)

### Dev 2: Akses & Admin (17)
- [ ] Login Admin dan Super Admin, akses Umum tanpa login, FR-15, FR-16 (3)
- [ ] Hak akses per peran di server (3)
- [ ] Manajemen pengguna (2)
- [ ] API data dengan filter Umum/Bupati di server, FR-12, FR-14 (5)
- [ ] Panel visibilitas Super Admin, FR-13 (3)
- [ ] Audit log (1)

### Dev 3: Dashboard & Visualisasi (17)
- [ ] Layout dan navigasi 5 bidang (3)
- [ ] Komponen kartu angka, grafik, dan tabel (3)
- [ ] Halaman beranda, FR-06 (3)
- [ ] Halaman Kesmas, P2, SDK, Sekretariat, Yankes, FR-07 (4)
- [ ] Penyakit terbanyak, rawat inap, rawat jalan, FR-08, FR-09 (3)
- [ ] Tampilan responsif dan info update terakhir (1)

## Fase 2: Integrasi (18–27 Jan 2027)

- [ ] **Dev 1:** sambungkan data asli, uji sinkronisasi dan akurasi (2)
- [ ] **Dev 2:** ganti user tiruan dengan login asli, uji keamanan (1)
- [ ] **Dev 3:** ganti mock dengan API asli, uji browser, panduan pengisian FR-17 (1)

## Aturan kerja

1. Tiap developer hanya mengubah folder miliknya, termasuk saat memakai AI.
2. Perubahan skema database dan kontrak API harus disetujui bertiga.
3. Halaman admin dan tombol sinkron memakai UI library langsung.
4. Merge minimal 2 kali seminggu.

## Di luar pembagian ini

- Ekspor CSV/gambar (FR-10) dan peta sebaran (FR-11) berprioritas *Could*, dikerjakan hanya jika ada waktu.
- Testing bersama dan UAT: 28 Jan – 8 Feb 2027.
- Deployment (aspirasional): 9 – 14 Feb 2027.
