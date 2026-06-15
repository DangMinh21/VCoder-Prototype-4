"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CriteriaChecklist } from "@/components/CriteriaChecklist";
import { LevelProgress } from "@/components/LevelProgress";
import { PageHeader } from "@/components/PageHeader";
import { loadProgress, type A1DemoState } from "@/lib/progressStore";

export default function ProfilePage() {
  const [state, setState] = useState<A1DemoState | null>(null);

  useEffect(() => {
    const refresh = () => setState(loadProgress());
    refresh();
    window.addEventListener("vcoder-progress", refresh);
    return () => window.removeEventListener("vcoder-progress", refresh);
  }, []);

  const profile = state?.profile;

  if (!profile) {
    return (
      <div className="mx-auto max-w-4xl">
        <PageHeader
          eyebrow="A1 Profile"
          title="Chưa có kết quả diagnostic"
          description="Profile A1 chỉ hiển thị dữ liệu đã được judge và lưu. Làm diagnostic trước để tạo baseline."
          action={
            <Link href="/tracks/a1/test" className="focus-ring rounded-lg bg-brand px-5 py-3 text-sm font-bold text-white">
              Bắt đầu Diagnostic
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Read-only A1 Profile"
        title={`Current A1 level: ${profile.level} / ${profile.levelName}`}
        description="Single-axis A1 Profile. No fake 5-axis radar is shown in vertical-1; level comes from stored criteria and rule-based scoring."
        action={
          <Link href="/tracks/a1/learn" className="focus-ring inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-bold text-white">
            Tiếp tục Learning Path A1
            <ArrowRight size={18} />
          </Link>
        }
      />

      <section className="rounded-3xl border border-hairline bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-5xl font-bold text-brand">{profile.level}</div>
            <div className="mt-1 font-semibold">{profile.readinessMessage}</div>
          </div>
          <span className={`rounded-full px-3 py-1 text-sm font-bold ${profile.graduationReached ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
            {profile.graduationReached ? "A1 graduation threshold reached" : "Below L2 threshold"}
          </span>
        </div>
        <div className="mt-6">
          <LevelProgress level={profile.level} />
        </div>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-primary">
          {profile.sourceBadges.map((badge) => (
            <span key={badge} className="rounded-full bg-blue-50 px-3 py-1">{badge}</span>
          ))}
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <section>
          <h2 className="mb-3 text-xl font-bold">Criteria checklist</h2>
          <CriteriaChecklist criteria={profile.criteria} />
        </section>
        <aside className="grid content-start gap-4">
          <div className="rounded-3xl border border-hairline bg-white p-5">
            <h2 className="font-bold">Evidence quotes</h2>
            <div className="mt-3 grid gap-2 text-sm text-muted">
              {profile.evidenceQuotes.length ? profile.evidenceQuotes.map((quote) => <p key={quote}>“{quote}”</p>) : <p>Chưa có evidence đạt.</p>}
            </div>
          </div>
          <div className="rounded-3xl border border-rose-200 bg-rose-50 p-5">
            <h2 className="font-bold text-rose-800">Red flags</h2>
            <div className="mt-3 grid gap-2 text-sm text-rose-800">
              {profile.redFlags.length ? profile.redFlags.map((flag) => <p key={flag.type}>{flag.type}: {flag.note}</p>) : <p>Không có red flag nổi bật.</p>}
            </div>
          </div>
          <div className="rounded-3xl border border-hairline bg-white p-5">
            <h2 className="font-bold">3 quick wins</h2>
            <div className="mt-3 grid gap-2 text-sm text-muted">
              {profile.quickWins.length ? profile.quickWins.map((win) => <p key={win}>{win}</p>) : <p>Tiếp tục capstone hoặc gate tiếp theo để nâng level.</p>}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
