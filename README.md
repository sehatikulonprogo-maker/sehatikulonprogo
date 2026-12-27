# Sehati Kulon Progo

**Sistem Informasi Kesehatan Terintegrasi — Dashboard Dinas Kesehatan Kabupaten Kulon Progo**

Sehati Kulon Progo adalah dashboard web interaktif (*read-only visualization*) yang menyatukan data agregat kesehatan dari berbagai program Dinas Kesehatan Kabupaten Kulon Progo dalam satu platform. Data bersumber dari spreadsheet Google Drive masing-masing program, disinkronkan secara tervalidasi ke database, dan disajikan sesuai tingkat akses serta filter audiens (**Umum** dan **Bupati**).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling & UI:** Tailwind CSS v4 + shadcn/ui (Base UI, Lucide Icons)
- **Visualisasi:** Recharts
- **Database & ORM:** PostgreSQL + Prisma
- **Sumber Data:** Google Sheets API (*read-only service account*)

---

## Cara Menjalankan Secara Lokal

### 1. Clone repository & install dependensi
```bash
git clone https://github.com/sehatikulonprogo-maker/sehatikulonprogo.git
cd sehatikulonprogo
npm install
```

### 2. Konfigurasi environment variable
Salin file `.env.example` menjadi `.env`, lalu isi nilainya sesuai environment lokal kamu:
```bash
cp .env.example .env
```
*(Di Windows PowerShell: `Copy-Item .env.example .env`)*

Variabel utama di `.env`:
- `DATABASE_URL` — URL koneksi PostgreSQL lokal
- `AUTH_SECRET` — secret key untuk sesi autentikasi Admin & Super Admin
- `GOOGLE_SERVICE_ACCOUNT_EMAIL` & `GOOGLE_PRIVATE_KEY` — kredensial Google Sheets API (*read-only*)

### 3. Jalankan development server
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser.

### Script yang tersedia
| Perintah | Keterangan |
|---|---|
| `npm run dev` | Menjalankan server development |
| `npm run build` | Build aplikasi untuk produksi |
| `npm run start` | Menjalankan hasil build produksi |
| `npm run lint` | Menjalankan ESLint |

---

## Struktur Proyek & Pembagian Folder

```text
sehati-kulon-progo/
├── docs/                  # PRD & dokumen pembagian tugas
├── public/                # Aset statis
├── src/
│   ├── app/
│   │   ├── api/           # Backend API routes (Dev 2)
│   │   ├── admin/         # Halaman Admin & panel visibilitas Super Admin (Dev 2)
│   │   └── dashboard/     # Beranda & halaman 5 bidang: Kesmas, P2, SDK, Sekretariat, Yankes (Dev 3)
│   ├── auth/              # Autentikasi, RBAC, dan helper peran (Dev 2)
│   ├── components/ui/     # Komponen shadcn/ui bersama
│   └── sync/              # Integrasi Google Sheets API, parser, validasi (Dev 1)
├── .env.example           # Template variabel lingkungan
└── prisma.config.ts       # Konfigurasi Prisma
```

---

## Peran & Hak Akses

| Peran | Akses Utama |
|---|---|
| **Umum (Masyarakat)** | Melihat dashboard publik tanpa login (hanya data berstatus *Umum*, disaring di sisi server). |
| **Admin (Staf Dinkes)** | Login dengan email & kata sandi, melihat data detail, dan memperbarui data melalui template Google Sheets program masing-masing. |
| **Super Admin** | Semua akses Admin + mengelola pengguna, mengubah visibilitas indikator (*Umum / Bupati*), dan memicu sinkronisasi manual. |

---

## Aturan Kerja Tim

1. Setiap developer hanya mengubah folder miliknya (`sync/`, `api/`+`auth/`+`admin/`, atau `dashboard/`), termasuk saat menggunakan bantuan AI.
2. Perubahan skema database dan kontrak API harus disetujui oleh ketiga developer.
3. Halaman admin dan tombol sinkronisasi menggunakan komponen UI library (`shadcn/ui`) secara langsung.
4. Lakukan merge ke branch utama minimal 2 kali seminggu.

---

## Dokumentasi

- [Pembagian Tugas](docs/pembagian-tugas-sehati-kulon-progo.md)
- [PRD Sehati Kulon Progo - Dashboard Dinas Kesehatan](docs/PRD%20Sehati%20Kulon%20Progo%20-%20Dashboard%20Dinas%20Kesehatan.pdf)

---

## Tim Pengembang

| Peran | Nama | Modul | Folder |
|---|---|---|---|
| Lead / Dev 1 | Muhammad Dhafin Alfeizar Gandhang | Data & Sinkronisasi | `src/sync/` |
| Dev 2 | Bobby Rahman Hartanto | Akses & Admin | `src/app/api/`, `src/auth/`, `src/app/admin/` |
| Dev 3 | Diayu Nur Aini | Dashboard & Visualisasi | `src/app/dashboard/` |
