import { Suspense } from "react";
import Link from "next/link";
import { Shield } from "lucide-react";
import { requirePagePermission } from "@/auth";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

async function SuperAdminSettingsContent() {
  const session = await requirePagePermission("visibility:manage");

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Pengaturan Super Admin
          </h1>
          <p className="text-sm text-muted-foreground">
            Halaman ini diproteksi di server dengan permission{" "}
            <code>visibility:manage</code>.
          </p>
        </div>

        <Badge>
          <Shield className="size-3" />
          Super Admin
        </Badge>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Akses Super Admin Terverifikasi</CardTitle>
          <CardDescription>
            Masuk sebagai {session.name} ({session.email}).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            Area ini disiapkan untuk fitur khusus Super Admin selanjutnya:
            manajemen pengguna, panel visibilitas Umum/Bupati, dan audit log.
          </p>
          <Link
            href="/admin"
            className="inline-block font-medium text-primary hover:underline"
          >
            &larr; Kembali ke Panel Admin
          </Link>
        </CardContent>
      </Card>
    </>
  );
}

export default function AdminSettingsPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-6">
      <Suspense
        fallback={
          <div className="text-sm text-muted-foreground">
            Memverifikasi izin Super Admin...
          </div>
        }
      >
        <SuperAdminSettingsContent />
      </Suspense>
    </main>
  );
}
