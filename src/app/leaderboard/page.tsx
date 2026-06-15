import { Trophy } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { A1_LEVEL_META } from "@/lib/a1Criteria";
import { mockLearners } from "@/data/mockLearners";

const disabledFilters = ["A2", "A3", "A4", "A5"];

export default function LeaderboardPage() {
  const ranked = [...mockLearners].sort((a, b) => A1_LEVEL_META[b.level].index - A1_LEVEL_META[a.level].index || b.progress - a.progress);

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        eyebrow="Leaderboard demo"
        title="A1 single-axis ranking"
        description="Bảng xếp hạng chỉ dùng A1 level và progress. Prototype không tính điểm A2-A5."
      />

      <div className="mb-5 flex flex-wrap gap-2">
        <button className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-white">A1 Active</button>
        {disabledFilters.map((filter) => (
          <button key={filter} disabled title="Coming soon" className="rounded-full bg-slate-200 px-4 py-2 text-sm font-bold text-slate-500">
            {filter} Coming soon
          </button>
        ))}
      </div>

      <section className="overflow-hidden rounded-lg border border-line bg-white">
        {ranked.map((learner, index) => (
          <div key={learner.name} className="grid gap-3 border-b border-line p-4 last:border-b-0 md:grid-cols-[80px_1fr_120px_180px] md:items-center">
            <div className="flex items-center gap-2 font-bold">
              <Trophy className={index === 0 ? "text-amber-500" : "text-muted"} size={18} />#{index + 1}
            </div>
            <div>
              <div className="font-bold">{learner.name}</div>
              <div className="text-sm text-muted">{learner.status}</div>
            </div>
            <div className="font-bold text-brand">{learner.level}</div>
            <div>
              <div className="h-2 rounded-full bg-slate-200">
                <div className="h-2 rounded-full bg-brand" style={{ width: `${learner.progress}%` }} />
              </div>
              <div className="mt-1 text-xs text-muted">{learner.progress}% progress</div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
