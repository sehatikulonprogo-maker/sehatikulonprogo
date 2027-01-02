import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AdminForbiddenPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md shadow-sm">
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-2 text-destructive">
            <ShieldAlert className="size-5" />
            <span className="text-xs font-semibold uppercase tracking-wide">
              403 — Akses Ditolak
            </span>
          </div>
          <CardTitle className="text-xl">Izin Tidak Mencukupi</CardTitle>
          <CardDescription>
            Halaman ini hanya dapat diakses oleh pengguna dengan peran{" "}
            <strong>Super Admin</strong>.
          </CardDescription>
        </CardHeader>

        <CardContent className="text-sm text-muted-foreground">
          Hak akses diperiksa langsung di server. Jika Anda memerlukan akses ke
          fitur ini, hubungi Super Admin Dinas Kesehatan Kabupaten Kulon Progo.
        </CardContent>

        <CardFooter className="flex items-center justify-between text-sm">
          <Link
            href="/admin"
            className="font-medium text-primary hover:underline"
          >
            Kembali ke Panel Admin
          </Link>
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground hover:underline"
          >
            Beranda Publik
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
