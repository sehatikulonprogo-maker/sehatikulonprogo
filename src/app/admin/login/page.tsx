import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/auth";
import { LoginForm } from "./login-form";

async function LoginContent() {
  const session = await getSession();

  if (session) {
    redirect("/admin");
  }

  return <LoginForm showDevHints={process.env.NODE_ENV !== "production"} />;
}

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
      <Suspense
        fallback={
          <div className="text-sm text-muted-foreground">
            Memuat halaman login...
          </div>
        }
      >
        <LoginContent />
      </Suspense>
    </main>
  );
}
