"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import type { CapstoneConfig } from "@/content/a1L2N1Types";
import { checkCapstoneSubmission, type CapstoneResult, type CapstoneVariantId } from "@/lib/a1L2N1/checkers";

type SubmissionState = {
  plan: string;
  promptLog: string;
  diff: string;
  scopeAndAcNote: string;
};

const blankSubmission: SubmissionState = {
  plan: "",
  promptLog: "",
  diff: "",
  scopeAndAcNote: ""
};

export function CapstonePanel({
  capstone,
  onSubmit
}: {
  capstone: CapstoneConfig;
  onSubmit: (variantId: CapstoneVariantId, result: CapstoneResult) => void;
}) {
  const [variantId, setVariantId] = useState<CapstoneVariantId>(capstone.variants[0].id);
  const [submission, setSubmission] = useState<SubmissionState>(blankSubmission);
  const [result, setResult] = useState<CapstoneResult | null>(null);
  const variant = capstone.variants.find((item) => item.id === variantId) ?? capstone.variants[0];

  const update = (key: keyof SubmissionState, value: string) => setSubmission((current) => ({ ...current, [key]: value }));
  const submit = () => {
    const judged = checkCapstoneSubmission(variantId, submission);
    setResult(judged);
    onSubmit(variantId, judged);
  };

  return (
    <section className="rounded-2xl border border-hairline bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">{capstone.title}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{capstone.passRule}</p>
        </div>
        <select value={variantId} onChange={(event) => setVariantId(event.target.value as CapstoneVariantId)} className="focus-ring rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold">
          {capstone.variants.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-xl border border-hairline bg-panel p-4">
          <h3 className="font-semibold">{variant.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{variant.prompt}</p>
          <div className="mt-4 grid gap-3 text-sm">
            <InfoBlock title="Expected scope" items={[variant.expectedScope]} />
            <InfoBlock title="Off-limits" items={variant.offLimits} />
            <InfoBlock title="Constraints" items={variant.constraints} />
            <InfoBlock title="Acceptance criteria" items={variant.acceptanceCriteria} />
          </div>
        </div>

        <div className="grid gap-4">
          <TextArea label="Plan đã duyệt" value={submission.plan} onChange={(value) => update("plan", value)} />
          <TextArea label="Prompt log" value={submission.promptLog} onChange={(value) => update("promptLog", value)} />
          <TextArea label="Diff" value={submission.diff} onChange={(value) => update("diff", value)} />
          <TextArea label="Scope + AC note" value={submission.scopeAndAcNote} onChange={(value) => update("scopeAndAcNote", value)} />
          <button type="button" onClick={submit} className="focus-ring rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white">
            Submit capstone
          </button>
        </div>
      </div>

      {result ? (
        <div className={`mt-5 rounded-2xl border p-5 ${result.passed ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50"}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-lg font-semibold">
              {result.passed ? <CheckCircle2 className="text-emerald-700" /> : <XCircle className="text-rose-700" />}
              {result.passed ? "Capstone passed" : "Capstone not passed"}
            </div>
            {result.scopeViolation ? <span className="rounded-full bg-rose-100 px-3 py-1 text-sm font-semibold text-rose-800">scope_violation</span> : null}
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            {(["C1", "C2", "C3", "C4"] as const).map((criterion) => {
              const item = result.criteria[criterion];
              return (
                <div key={criterion} className="rounded-xl bg-white p-4 text-sm">
                  <div className={`font-semibold ${item.passed ? "text-emerald-700" : criterion === "C2" ? "text-amber-700" : "text-rose-700"}`}>
                    {criterion}: {item.passed ? "MET" : criterion === "C2" ? "WARNING" : "NOT-MET"}
                  </div>
                  <div className="mt-1 text-muted">{item.status}</div>
                  {item.findings.length ? <div className="mt-2 text-xs text-muted">{item.findings.join(", ")}</div> : null}
                </div>
              );
            })}
          </div>
          {result.warnings.length ? (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-amber-100 p-3 text-sm font-semibold text-amber-900">
              <AlertTriangle size={18} />
              {result.warnings.join(", ")}
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

function InfoBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="font-semibold">{title}</div>
      <ul className="mt-1 grid gap-1 text-muted">
        {items.map((item) => (
          <li key={item}>- {item}</li>
        ))}
      </ul>
    </div>
  );
}

function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={7} className="focus-ring rounded-lg border border-line bg-white p-3 text-sm leading-6" />
    </label>
  );
}
