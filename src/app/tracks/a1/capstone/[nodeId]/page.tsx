"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { CriteriaChecklist } from "@/components/CriteriaChecklist";
import { a1GroundTruthCapstoneL2, l2GroundTruthSamples } from "@/content/a1GroundTruthCapstoneL2";
import { findNode } from "@/content/a1Track";
import { judgeA1CapstoneDemo } from "@/lib/judge/demoA1Judge";
import { loadProgress, saveCapstoneResult, type A1DemoState } from "@/lib/progressStore";
import type { CapstoneJudgeResult } from "@/lib/judge/types";

export default function CapstonePage() {
  const params = useParams<{ nodeId: string }>();
  const found = findNode(params.nodeId);
  const [submission, setSubmission] = useState("");
  const [result, setResult] = useState<CapstoneJudgeResult | null>(null);
  const [state, setState] = useState<A1DemoState | null>(null);

  useEffect(() => {
    setState(loadProgress());
  }, []);

  if (!found) {
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader title="Capstone không tồn tại" description="Node id không thuộc Track A1 seed." />
        <Link href="/tracks/a1/learn" className="font-bold text-brand">
          Quay lại Learning Path
        </Link>
      </div>
    );
  }

  const { level, node } = found;

  if (!state) {
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader eyebrow={`${level.level} Node Capstone`} title="Đang kiểm tra quyền mở capstone..." />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        eyebrow={`${level.level} Node Capstone`}
        title={node.capstone.title}
        description={node.capstone.prompt}
      />

      {level.level === "L2" ? (
        <section className="mb-5 rounded-3xl border border-hairline bg-white p-5">
          <h2 className="text-lg font-semibold">Capstone purpose</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{a1GroundTruthCapstoneL2.purpose}</p>
          <div className="mt-4 rounded-2xl bg-panel p-4">
            <h3 className="font-semibold">{a1GroundTruthCapstoneL2.variantA.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{a1GroundTruthCapstoneL2.variantA.prompt}</p>
          </div>
        </section>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <section className="rounded-3xl border border-hairline bg-white p-5">
          <h2 className="font-semibold">Required submission artifacts</h2>
          <ul className="mt-3 grid gap-2 text-sm text-muted">
            {(level.level === "L2" ? a1GroundTruthCapstoneL2.requiredSubmissionArtifacts : node.capstone.requiredEvidence).map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
          <h2 className="mt-5 font-semibold">Pass condition</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{node.capstone.passCondition}</p>
          <div className="mt-5 rounded-full bg-panel px-4 py-3 text-sm font-semibold text-primary">
            Assessment mở tự do · kết quả dùng để đánh giá năng lực, không khóa lesson.
          </div>
        </section>

        <section className="rounded-3xl border border-hairline bg-white p-5">
          <label className="grid gap-2">
            <span className="font-bold">Submission textarea / file-log fields</span>
            <textarea
              rows={12}
              value={submission}
              onChange={(event) => setSubmission(event.target.value)}
              placeholder="Dán prompt log, plan, diff notes, CLAUDE.md excerpts, workflow doc hoặc screenshot placeholder. Dùng từ khóa thật như scope, constraints, plan, AC, CLAUDE.md, schema, handoff để demo judge có evidence."
              className="focus-ring rounded-lg border border-line p-3 text-sm leading-6"
            />
          </label>
          <button
            type="button"
            onClick={() => {
              const judged = judgeA1CapstoneDemo(node.id, submission, node.capstone.requiredCriteria);
              saveCapstoneResult(node.id, judged);
              setResult(judged);
            }}
            className="focus-ring mt-4 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white"
          >
            Submit capstone
          </button>
        </section>
      </div>

      {result ? (
        <section className="mt-6 rounded-3xl border border-hairline bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Judge result</h2>
            <span className={`rounded-full px-3 py-1 text-sm font-bold ${result.passed ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
              Score {result.score}% · {result.passed ? "Passed" : "Failed"}
            </span>
          </div>
          <div className="mt-4">
            <CriteriaChecklist criteria={result.criteria.filter((item) => result.requiredCriteria.includes(item.id))} />
          </div>
        </section>
      ) : null}

      {level.level === "L2" && (state.role === "Mentor" || state.showGoldLabels) ? (
        <section className="mt-6 rounded-3xl border border-hairline bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold">Gold-label viewer · Mentor mode</h2>
              <p className="mt-1 text-sm text-muted">Source: {a1GroundTruthCapstoneL2.sourceDoc}</p>
            </div>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">Human-labeled ground truth</span>
          </div>
          <div className="mt-5 grid gap-4">
            {l2GroundTruthSamples.map((sample) => (
              <article key={sample.id} className="rounded-2xl border border-hairline bg-panel p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold">{sample.title}</h3>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">{sample.kind}</span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">Inferred {sample.inferredLevel}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted">{sample.submissionExcerpt}</p>
                <div className="mt-4 grid gap-2 md:grid-cols-2">
                  {sample.labels.map((label) => (
                    <div key={`${sample.id}-${label.criterion}`} className="rounded-xl bg-white p-3 text-sm">
                      <div className={`font-semibold ${label.met ? "text-emerald-700" : "text-rose-700"}`}>
                        {label.criterion}: {label.met ? "MET" : "NOT-MET"}
                      </div>
                      <p className="mt-1 text-muted">{label.evidenceQuote || label.note}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-sm font-semibold text-muted">{sample.notes}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
