import { Activity, BrainCircuit, CheckCircle2 } from "lucide-react";

export function AcademicDashboardMock() {
  return (
    <div className="relative">
      <div className="absolute -left-8 top-10 hidden h-36 w-36 rounded-full border border-accentGold/40 lg:block" />
      <div className="absolute -right-6 bottom-8 hidden h-24 w-24 rounded-full bg-accentGold/15 lg:block" />
      <div className="relative overflow-hidden rounded-[2rem] border border-primary/10 bg-white p-5 shadow-2xl shadow-primary/10">
        <div className="rounded-[1.5rem] bg-primaryDark p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-accentGold">AI Readiness Studio</div>
              <div className="mt-2 text-2xl font-semibold">A1 Direction Review</div>
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-full bg-white/10">
              <BrainCircuit className="text-accentGold" size={24} />
            </div>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {["Scope", "Plan", "Evidence"].map((item, index) => (
              <div key={item} className="rounded-2xl bg-white/10 p-3">
                <div className="text-xs text-white/70">{item}</div>
                <div className="mt-3 h-2 rounded-full bg-white/15">
                  <div className="h-2 rounded-full bg-accentGold" style={{ width: `${82 - index * 9}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_0.8fr]">
          <div className="rounded-3xl border border-border bg-background p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-text">
              <Activity size={16} className="text-primary" />
              Rubric signal
            </div>
            <div className="mt-4 grid gap-3">
              {[
                ["C1", "Scope boundary", 92],
                ["C3", "Plan-first", 88],
                ["C5", "Context file", 84]
              ].map(([id, label, score]) => (
                <div key={id} className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-white text-xs font-semibold text-primary">{id}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between text-xs font-medium text-muted">
                      <span>{label}</span>
                      <span>{score}%</span>
                    </div>
                    <div className="mt-1 h-2 rounded-full bg-white">
                      <div className="h-2 rounded-full bg-primary" style={{ width: `${score}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-white p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-text">
              <CheckCircle2 size={16} className="text-accentGold" />
              Gate status
            </div>
            <div className="mt-5 text-4xl font-semibold text-primary">L2</div>
            <p className="mt-2 text-sm leading-6 text-muted">AI-Ready threshold reached after capstone and MCQ gate.</p>
            <div className="mt-5 rounded-2xl bg-background p-3 text-xs font-semibold text-primary">Mentor review ready</div>
          </div>
        </div>
      </div>
    </div>
  );
}
