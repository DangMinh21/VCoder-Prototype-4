"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, BookOpen, FileCheck2, GraduationCap, LayoutDashboard, Route, Trophy } from "lucide-react";
import { RoleSwitcher } from "@/components/RoleSwitcher";

const navItems = [
  { href: "/", label: "Landing", icon: LayoutDashboard },
  { href: "/tracks", label: "Tracks", icon: Route },
  { href: "/tracks/a1/learn", label: "Learning Path", icon: BookOpen },
  { href: "/profile", label: "Profile A1", icon: GraduationCap },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/dashboard", label: "Mentor Dashboard", icon: BarChart3 },
  { href: "/docs-audit", label: "Docs Audit", icon: FileCheck2 }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLanding = pathname === "/";

  if (isLanding) {
    return <main className="min-h-screen bg-background">{children}</main>;
  }

  return (
    <div className="min-h-screen lg:flex">
      <aside className="border-b border-hairline bg-white/90 px-4 py-4 backdrop-blur lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:border-b-0 lg:border-r">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-sm font-semibold text-white">VC</div>
          <div>
            <div className="text-lg font-bold">VCoder</div>
            <div className="text-xs text-muted">AI-Ready Developer Platform</div>
          </div>
        </Link>
        <nav className="mt-6 grid gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-panel hover:text-ink"
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-6 rounded-2xl border border-hairline bg-panel p-3">
          <div className="mb-2 text-xs font-semibold uppercase text-muted">Demo role</div>
          <RoleSwitcher />
        </div>
        <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
          Demo Mode: AI Judge mô phỏng
        </div>
      </aside>
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
