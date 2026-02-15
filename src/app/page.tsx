import { ArrowRight, LayoutDashboard, ServerCog, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const highlights = [
  {
    title: "App Router Full-Stack",
    description: "Satu codebase untuk frontend, API route, dan auth flow.",
    icon: ServerCog,
  },
  {
    title: "NextAuth Credentials",
    description: "Session JWT tanpa database, cocok untuk starter project.",
    icon: ShieldCheck,
  },
  {
    title: "Lucide + Tailwind",
    description: "Fondasi UI modern dan mudah dikembangkan.",
    icon: LayoutDashboard,
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="inline-flex rounded-full bg-slate-900/95 px-3 py-1 text-xs font-semibold tracking-wide text-white">
          Starterkit Node.js Full-Stack
        </p>
        <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
          Next.js + Turbopack + Lucide React siap untuk self-host PM2
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Template ini fokus ke pengembangan cepat: autentikasi dasar, protected route,
          API route, dan quality tooling untuk workflow tim.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Mulai Login
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
          >
            Buka Dashboard
          </Link>
        </div>
      </div>

      <section className="mt-12 grid gap-4 md:grid-cols-3">
        {highlights.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.title} className="border-slate-200 bg-white/90 backdrop-blur">
              <Icon className="h-5 w-5 text-slate-700" />
              <CardTitle className="mt-4">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </Card>
          );
        })}
      </section>
    </main>
  );
}
