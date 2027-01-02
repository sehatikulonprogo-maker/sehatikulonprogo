import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Shield, UserCheck } from "lucide-react";
import { getSession } from "@/auth";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LogoutButton } from "./logout-button";

async function AdminContent() {
  const session = await getSession();

  if (!session) {
    redirect("/admin/login");
  }

  const isSuperAdmin = session.role === "SUPER_ADMIN";

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Panel Admin — Sehati Kulon Progo
          </h1>
          <p className="text-sm text-muted-foreground">
            Dinas Kesehatan Kabupaten Kulon Progo
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant={isSuperAdmin ? "default" : "secondary"}>
            {isSuperAdmin ? (
              <Shield className="size-3" />
            ) : (
              <UserCheck className="size-3" />
            )}
            {isSuperAdmin ? "Super Admin" : "Admin"}
          </Badge>
          <LogoutButton />
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Informasi Sesi Aktif</CardTitle>
          <CardDescription>
            Anda berhasil masuk menggunakan sesi terenkripsi HTTP-only cookie.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            <span className="text-muted-foreground">Nama:</span>{" "}
            <span className="font-medium">{session.name}</span>
          </p>
          <p>
            <span className="text-muted-foreground">Email:</span>{" "}
            <span className="font-medium">{session.email}</span>
          </p>
          <p>
            <span className="text-muted-foreground">Peran:</span>{" "}
            <span className="font-medium">{session.role}</span>
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Hak Akses Peran Anda</CardTitle>
          <CardDescription>
            Ringkasan fitur yang tersedia untuk peran{" "}
            {isSuperAdmin ? "Super Admin" : "Admin"}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
            <li>Melihat dashboard publik dan data detail program kesehatan.</li>
            {isSuperAdmin ? (
              <>
                <li>
                  Mengatur visibilitas indikator (Umum / Bupati / Keduanya) —{" "}
                  <em>tahap selanjutnya</em>.
                </li>
                <li>
                  Mengelola akun Admin &amp; melihat audit log —{" "}
                  <em>tahap selanjutnya</em>.
                </li>
                <li>
                  Memicu sinkronisasi manual Google Sheets —{" "}
                  <em>tahap selanjutnya</em>.
                </li>
              </>
            ) : (
              <li>
                Memperbarui data program melalui template Google Sheets Dinas
                Kesehatan.
              </li>
            )}
          </ul>
        </CardContent>
      </Card>
    </>
  );
}

export default function AdminPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-6">
      <Suspense
        fallback={
          <div className="text-sm text-muted-foreground">
            Memeriksa sesi login...
          </div>
        }
      >
        <AdminContent />
      </Suspense>
    </main>
  );
}
