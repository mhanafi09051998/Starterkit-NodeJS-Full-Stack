import { LayoutDashboard, ShieldCheck, UserCircle } from "lucide-react";
import Link from "next/link";
import { LogoutButton } from "@/components/auth/logout-button";
import { cn } from "@/lib/utils";

type HeaderUser = {
  name?: string | null;
  email?: string | null;
  role?: string;
};

type AppHeaderProps = {
  user: HeaderUser;
  pathname: "/dashboard" | "/profile";
};

const navItems = [
  {
    href: "/dashboard" as const,
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/profile" as const,
    label: "Profile",
    icon: UserCircle,
  },
];

export function AppHeader({ user, pathname }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">Starterkit Full-Stack</p>
            <p className="text-xs text-slate-600">{user.email ?? "anonymous"}</p>
          </div>
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition",
                  pathname === item.href
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:bg-slate-100",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 sm:inline-flex">
            {user.role ?? "member"}
          </span>
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
