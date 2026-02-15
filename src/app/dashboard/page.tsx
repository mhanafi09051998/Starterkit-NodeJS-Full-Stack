import { Activity, ShieldCheck, UserCircle2 } from "lucide-react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <AppShell
      user={session.user}
      pathname="/dashboard"
      title="Dashboard"
      description="Ringkasan akses user dan endpoint penting untuk starterkit."
    >
      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <Activity className="h-5 w-5 text-slate-700" />
          <CardTitle className="mt-3">Status API</CardTitle>
          <CardDescription>
            Cek health endpoint melalui <code className="font-mono">/api/health</code>.
          </CardDescription>
        </Card>
        <Card>
          <UserCircle2 className="h-5 w-5 text-slate-700" />
          <CardTitle className="mt-3">User Aktif</CardTitle>
          <CardDescription>{session.user.email ?? "Tanpa email"}</CardDescription>
        </Card>
        <Card>
          <ShieldCheck className="h-5 w-5 text-slate-700" />
          <CardTitle className="mt-3">Role</CardTitle>
          <CardDescription>{session.user.role}</CardDescription>
        </Card>
      </section>
    </AppShell>
  );
}
