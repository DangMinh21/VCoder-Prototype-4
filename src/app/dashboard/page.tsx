import { AlertTriangle, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { A1_LEVELS } from "@/lib/a1Criteria";
import { mockLearners } from "@/data/mockLearners";

const disabledTabs = ["A2 Output Evaluation", "A3 Recovery & Debug", "A4 Engineering Foundations", "A5 AI Product Architecture"];

export default function MentorDashboardPage() {
  const distribution = A1_LEVELS.map((level) => ({
    level,
    count: mockLearners.filter((learner) => learner.level === level).length
  }));
  const atRisk = mockLearners.filter((learner) => learner.level === "L0" || learner.redFlag === "gate_stuck");
  const recentRedFlags = mockLearners.filter((learner) => learner.redFlag);
  const completionToL2 = Math.round((mockLearners.filter((learner) => ["L2", "L3", "L4"].includes(learner.level)).length / mockLearners.length) * 100);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Mentor Dashboard demo"
        title="Cohort A1 readiness"
        description="Dashboard mentor chỉ hiển thị trục A1: phân bố level, learner rủi ro, red flags và completion rate tới L2."
      />

      <div className="mb-5 flex flex-wrap gap-2">
        <button className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-white">A1 Active</button>
        {disabledTabs.map((tab) => (
          <button key={tab} disabled title="Coming soon" className="rounded-full bg-slate-200 px-4 py-2 text-sm font-bold text-slate-500">
            {tab}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-line bg-white p-5">
          <Users className="text-brand" size={24} />
          <div className="mt-3 text-3xl font-bold">{mockLearners.length}</div>
          <div className="text-sm text-muted">Learners trong cohort</div>
        </div>
        <div className="rounded-lg border border-line bg-white p-5">
          <div className="text-3xl font-bold">{completionToL2}%</div>
          <div className="text-sm text-muted">Completion rate tới L2</div>
        </div>
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-5">
          <AlertTriangle className="text-rose-700" size={24} />
          <div className="mt-3 text-3xl font-bold text-rose-800">{atRisk.length}</div>
          <div className="text-sm text-rose-800">At-risk dưới L1 hoặc kẹt gate</div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <section className="rounded-lg border border-line bg-white p-5">
          <h2 className="text-lg font-bold">Cohort distribution by A1 level</h2>
          <div className="mt-4 grid gap-3">
            {distribution.map((item) => (
              <div key={item.level}>
                <div className="mb-1 flex justify-between text-sm font-semibold">
                  <span>{item.level}</span>
                  <span>{item.count}</span>
                </div>
                <div className="h-3 rounded-full bg-slate-200">
                  <div className="h-3 rounded-full bg-brand" style={{ width: `${(item.count / mockLearners.length) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-line bg-white p-5">
          <h2 className="text-lg font-bold">At-risk learners</h2>
          <div className="mt-4 grid gap-3">
            {atRisk.map((learner) => (
              <div key={learner.name} className="rounded-lg border border-line bg-panel p-3">
                <div className="font-bold">{learner.name}</div>
                <div className="text-sm text-muted">
                  {learner.level} · {learner.status}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-line bg-white p-5 lg:col-span-2">
          <h2 className="text-lg font-bold">Recent red flags</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {recentRedFlags.map((learner) => (
              <div key={learner.name} className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
                <strong>{learner.name}</strong>: {learner.redFlag} · {learner.status}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
