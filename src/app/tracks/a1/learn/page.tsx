"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { a1Track } from "@/content/a1Track";
import { loadProgress, resetProgress, toggleDemoJudge, toggleGoldLabels, type A1DemoState } from "@/lib/progressStore";

export default function LearningPathPage() {
  const [state, setState] = useState<A1DemoState | null>(null);

  useEffect(() => {
    setState(loadProgress());
  }, []);

  const learnedLessons = useMemo(() => new Set(state?.lessonsPassed ?? []), [state]);

  const refreshAfterReset = () => {
    resetProgress();
    setState(loadProgress());
  };

  const refresh = () => setState(loadProgress());

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="A1 Learning Path"
        title="Lộ trình học mở từ L0 đến L4"
        description="Learner có thể mở bất kỳ lesson, capstone hoặc gate assessment nào. Test dùng để đánh giá năng lực và ghi nhận tiến độ, không dùng để khóa nội dung học."
        action={
          <button type="button" onClick={refreshAfterReset} className="focus-ring inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-3 text-sm font-bold text-muted">
            <RotateCcw size={17} />
            Reset demo progress
          </button>
        }
      />

      <section className="mb-6 rounded-3xl border border-hairline bg-white p-5">
        <h2 className="text-lg font-semibold">Demo controls</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={refreshAfterReset} className="focus-ring inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2 text-sm font-semibold text-muted">
            <RotateCcw size={16} />
            Reset progress
          </button>
          <label className="flex items-center gap-2 rounded-full bg-panel px-4 py-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={state?.showGoldLabels ?? false}
              onChange={(event) => {
                toggleGoldLabels(event.target.checked);
                refresh();
              }}
            />
            Gold labels
          </label>
          <label className="flex items-center gap-2 rounded-full bg-panel px-4 py-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={state?.useDemoJudge ?? true}
              onChange={(event) => {
                toggleDemoJudge(event.target.checked);
                refresh();
              }}
            />
            Demo judge
          </label>
        </div>
      </section>

      <div className="grid gap-5">
        {a1Track.map((level) => {
          const capstonesPassed = level.nodes.filter((node) => state?.capstones[node.id]?.passed).length;
          const gateStatus = state?.gates[level.level]?.passed ? "Passed" : "Open assessment";
          const current = state?.currentLevel === level.level;

          return (
            <section
              key={level.level}
              className={`rounded-3xl border p-5 ${current ? "border-primary bg-white" : "border-hairline bg-white"}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-panel px-3 py-1 text-sm font-bold text-brand">{level.level}</span>
                    <h2 className="text-xl font-semibold">{level.name}</h2>
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    {level.nodes.length} node · {level.nodes.reduce((sum, node) => sum + node.lessons.length, 0)} lessons · {capstonesPassed}/{level.nodes.length} capstone passed
                  </p>
                </div>
                <div className="text-right text-sm">
                  <div className="font-bold">Gate Exam: {gateStatus}</div>
                  <Link href={`/tracks/a1/gate/${level.level.toLowerCase()}`} className="mt-2 inline-block rounded-full border border-hairline px-3 py-2 font-semibold text-primary">
                    Làm assessment
                  </Link>
                </div>
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                {level.nodes.map((node) => (
                  <div key={node.id} className="rounded-2xl border border-hairline bg-panel p-4">
                    {(() => {
                      return (
                        <>
                    <h3 className="font-semibold">{node.title}</h3>
                    <span className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${node.contentStatus === "detailed" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                      {node.contentStatus === "detailed" ? "Detailed lesson doc available" : "Roadmap-level content"}
                    </span>
                    <p className="mt-2 text-sm leading-6 text-muted">{node.outcome}</p>
                    <div className="mt-4 grid gap-2">
                      {node.lessons.map((lesson) => {
                        const passed = learnedLessons.has(lesson.id);
                        return (
                          <Link
                            key={lesson.id}
                            href={`/tracks/a1/lesson/${lesson.id}`}
                            className={`rounded-md border px-3 py-2 text-sm ${
                              passed ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-line bg-white text-ink"
                            }`}
                          >
                            {lesson.id} · {passed ? "Đã học" : "Open"} · {lesson.title}
                          </Link>
                        );
                      })}
                    </div>
                    <Link
                      href={`/tracks/a1/capstone/${node.id}`}
                      className={`mt-4 inline-block rounded-full px-3 py-2 text-sm font-semibold ${
                        state?.capstones[node.id]?.passed
                          ? "bg-emerald-600 text-white"
                          : "bg-brand text-white"
                      }`}
                    >
                      Capstone: {state?.capstones[node.id]?.passed ? "Passed" : "Open assessment"}
                    </Link>
                        </>
                      );
                    })()}
                  </div>
                ))}
              </div>
              <div className="mt-4 text-xs text-muted">Open learning mode · Gate/capstone results only update assessment state.</div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
