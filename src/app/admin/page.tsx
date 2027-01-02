import { Suspense } from "react";
import Link from "next/link";
import { Shield, UserCheck } from "lucide-react";
import { getPermissionsForRole, requirePageSession } from "@/auth";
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
  const session = await requirePageSession();
  const isSuperAdmin = session.role === "SUPER_ADMIN";
  const permissions = getPermissionsForRole(session.role);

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
          <CardTitle>Hak Akses Aktif (Terverifikasi di Server)</CardTitle>
          <CardDescription>
            Daftar izin (permission) untuk peran{" "}
            {isSuperAdmin ? "Super Admin" : "Admin"}.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {permissions.map((permission) => (
              <Badge key={permission} variant="outline">
                {permission}
              </Badge>
            ))}
          </div>

          <div className="border-t pt-3 text-sm">
            <Link
              href="/admin/settings"
              className="font-medium text-primary hover:underline"
            >
              Buka Pengaturan Khusus Super Admin &rarr;
            </Link>
            <p className="mt-1 text-xs text-muted-foreground">
              (Jika masuk sebagai Admin biasa, server akan otomatis menolak dan
              mengarahkan ke halaman 403.)
            </p>
          </div>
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
