import { Mail, Shield, UserRound } from "lucide-react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <AppShell
      user={session.user}
      pathname="/profile"
      title="Profile"
      description="Data user dari session NextAuth (JWT strategy)."
    >
      <Card className="max-w-2xl">
        <CardTitle className="text-lg">Informasi Pengguna</CardTitle>
        <CardDescription className="mb-4">
          Nilai di bawah berasal dari session dan callback JWT.
        </CardDescription>

        <ul className="space-y-3 text-sm text-slate-700">
          <li className="flex items-center gap-2">
            <UserRound className="h-4 w-4" />
            <span>Nama: {session.user.name ?? "-"}</span>
          </li>
          <li className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            <span>Email: {session.user.email ?? "-"}</span>
          </li>
          <li className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            <span>Role: {session.user.role}</span>
          </li>
        </ul>
      </Card>
    </AppShell>
  );
}
