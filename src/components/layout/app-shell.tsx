import type { ReactNode } from "react";
import { AppHeader } from "@/components/layout/app-header";

type AppShellProps = {
  user: {
    name?: string | null;
    email?: string | null;
    role?: string;
  };
  pathname: "/dashboard" | "/profile";
  title: string;
  description: string;
  children: ReactNode;
};

export function AppShell({
  user,
  pathname,
  title,
  description,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_#e2e8f0,_#f8fafc_35%)]">
      <AppHeader user={user} pathname={pathname} />
      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm text-slate-600">{description}</p>
        </div>
        {children}
      </main>
    </div>
  );
}
