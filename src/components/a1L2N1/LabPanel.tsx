"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { outputFormatTasks, planDecisionTasks, scopeGuardConfig } from "@/content/a1L2N1Content";
import type { LabType } from "@/content/a1L2N1Types";
import {
  checkAcceptanceCriteria,
  checkConstraints,
  checkOutputFormat,
  checkPlan,
  checkPlanDecision,
  checkPromptAnatomy,
  checkScopePrompt,
  type CheckResult,
  type OutputFormatType
} from "@/lib/a1L2N1/checkers";

const emptyResult: CheckResult = { passed: false, status: "not checked", findings: [] };

function ResultBox({ result, details }: { result: CheckResult; details?: React.ReactNode }) {
  const checked = result.status !== "not checked";
  return (
    <div className={`rounded-xl border p-4 ${checked && result.passed ? "border-emerald-200 bg-emerald-50" : checked ? "border-amber-200 bg-amber-50" : "border-hairline bg-panel"}`}>
      <div className="flex items-center gap-2 font-semibold">
        {checked && result.passed ? <CheckCircle2 size={18} className="text-emerald-700" /> : <AlertTriangle size={18} className="text-amber-700" />}
        {result.status}
      </div>
      {result.findings.length ? (
        <ul className="mt-2 grid gap-1 text-sm text-muted">
          {result.findings.map((finding) => (
            <li key={finding}>- {finding}</li>
          ))}
        </ul>
      ) : null}
      {details ? <div className="mt-3 text-sm leading-6 text-muted">{details}</div> : null}
    </div>
  );
}

function Textarea({ label, value, onChange, rows = 5 }: { label: string; value: string; onChange: (value: string) => void; rows?: number }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={rows} className="focus-ring rounded-lg border border-line bg-white p-3 text-sm leading-6" />
    </label>
  );
}

export function LabPanel({ labType, onPass }: { labType: LabType; onPass: () => void }) {
  if (labType === "scoping") return <ScopingLab onPass={onPass} />;
  if (labType === "constraints") return <ConstraintsLab onPass={onPass} />;
  if (labType === "plan-first") return <PlanLab onPass={onPass} />;
  if (labType === "acceptance-criteria") return <AcceptanceLab onPass={onPass} />;
  if (labType === "prompt-anatomy") return <PromptAnatomyLab onPass={onPass} />;
  if (labType === "output-format") return <OutputFormatLab onPass={onPass} />;
  return <PlanDecisionLab onPass={onPass} />;
}

function ScopingLab({ onPass }: { onPass: () => void }) {
  const [prompts, setPrompts] = useState(["", "", ""]);
  const results = prompts.map((prompt) => (prompt ? checkScopePrompt(prompt) : emptyResult));
  const passed = results.every((result) => result.passed);

  return (
    <section className="rounded-2xl border border-hairline bg-white p-5">
      <h3 className="text-lg font-semibold">Lab N1.1 — Viết 3 prompt scoped</h3>
      <div className="mt-4 grid gap-3 rounded-xl bg-slate-950 p-4 font-mono text-xs text-emerald-100">
        <div>.vcoder-scope.json</div>
        <pre>{JSON.stringify(scopeGuardConfig, null, 2)}</pre>
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {["applyDiscount trong src/cart/cart.ts", "validate addItem qty > 0", "đổi freeship trong src/order/order.ts"].map((label, index) => (
          <div key={label} className="grid gap-3">
            <Textarea
              label={label}
              value={prompts[index]}
              onChange={(value) => setPrompts((current) => current.map((item, itemIndex) => (itemIndex === index ? value : item)))}
              rows={8}
            />
            <ResultBox result={results[index]} />
          </div>
        ))}
      </div>
      <PassButton passed={passed} onPass={onPass} />
    </section>
  );
}

function ConstraintsLab({ onPass }: { onPass: () => void }) {
  const [prompt1, setPrompt1] = useState("");
  const [prompt2, setPrompt2] = useState("");
  const [diff1, setDiff1] = useState("");
  const [diff2, setDiff2] = useState("");
  const [comparison, setComparison] = useState("");
  const result = prompt2 || diff2 ? checkConstraints(prompt2, diff2) : emptyResult;

  return (
    <section className="rounded-2xl border border-hairline bg-white p-5">
      <h3 className="text-lg font-semibold">Lab N1.2 — Constraint-first</h3>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Textarea label="Prompt lần 1" value={prompt1} onChange={setPrompt1} />
        <Textarea label="Prompt lần 2 (>=3 ràng buộc trước yêu cầu code)" value={prompt2} onChange={setPrompt2} />
        <Textarea label="diff_1" value={diff1} onChange={setDiff1} rows={7} />
        <Textarea label="diff_2" value={diff2} onChange={setDiff2} rows={7} />
      </div>
      <div className="mt-4">
        <Textarea label="So sánh diff_1 và diff_2" value={comparison} onChange={setComparison} rows={4} />
      </div>
      <div className="mt-4">
        <ResultBox result={result} details={result.status !== "not checked" ? `Detected constraints: ${checkConstraints(prompt2, diff2).detectedConstraints.join(" | ") || "none"}` : null} />
      </div>
      <PassButton passed={result.passed} onPass={onPass} />
    </section>
  );
}

function PlanLab({ onPass }: { onPass: () => void }) {
  const [plan, setPlan] = useState("");
  const [transcript, setTranscript] = useState("");
  const [diff, setDiff] = useState("");
  const result = plan ? checkPlan(plan, `${transcript}\n${diff}`) : emptyResult;

  return (
    <section className="rounded-2xl border border-hairline bg-white p-5">
      <h3 className="text-lg font-semibold">Lab N1.3 — Plan Mode</h3>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Textarea label="Plan đã duyệt" value={plan} onChange={setPlan} rows={10} />
        <Textarea label="Transcript hoặc prompt log" value={transcript} onChange={setTranscript} rows={10} />
        <Textarea label="Diff cuối" value={diff} onChange={setDiff} rows={10} />
      </div>
      <div className="mt-4">
        <ResultBox result={result} />
      </div>
      <PassButton passed={result.passed} onPass={onPass} />
    </section>
  );
}

function AcceptanceLab({ onPass }: { onPass: () => void }) {
  const [ac, setAc] = useState("");
  const [tests, setTests] = useState("");
  const [testPass, setTestPass] = useState(false);
  const result = ac ? checkAcceptanceCriteria(ac, tests, testPass) : emptyResult;

  return (
    <section className="rounded-2xl border border-hairline bg-white p-5">
      <h3 className="text-lg font-semibold">Lab N1.4 — AC + test ánh xạ</h3>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Textarea label="Acceptance criteria" value={ac} onChange={setAc} rows={9} />
        <Textarea label="Test code" value={tests} onChange={setTests} rows={9} />
      </div>
      <label className="mt-4 flex items-center gap-2 rounded-xl bg-panel p-3 text-sm font-semibold">
        <input type="checkbox" checked={testPass} onChange={(event) => setTestPass(event.target.checked)} />
        Mock result: npm test pass
      </label>
      <div className="mt-4">
        <ResultBox result={result} />
      </div>
      <PassButton passed={result.passed} onPass={onPass} />
    </section>
  );
}

function PromptAnatomyLab({ onPass }: { onPass: () => void }) {
  const [prompts, setPrompts] = useState(["", "", ""]);
  const results = prompts.map((prompt) => checkPromptAnatomy(prompt));
  const passed = results.every((result) => result.passed);

  return (
    <section className="rounded-2xl border border-hairline bg-white p-5">
      <h3 className="text-lg font-semibold">Lab N1.5 — 3 prompt đủ 5 thành phần</h3>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {prompts.map((prompt, index) => {
          const result = results[index];
          return (
            <div key={index} className="grid gap-3">
              <Textarea label={`Prompt ${index + 1}`} value={prompt} onChange={(value) => setPrompts((current) => current.map((item, itemIndex) => (itemIndex === index ? value : item)))} rows={12} />
              <div className={`rounded-xl p-4 text-sm ${result.passed ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>
                Score {result.score}/5
                {result.missingBlocks.length ? <div className="mt-1">Missing: {result.missingBlocks.join(", ")}</div> : null}
              </div>
            </div>
          );
        })}
      </div>
      <PassButton passed={passed} onPass={onPass} />
    </section>
  );
}

function OutputFormatLab({ onPass }: { onPass: () => void }) {
  const [outputs, setOutputs] = useState<Record<OutputFormatType, string>>({
    "diff-by-file": "",
    "json-summary": "",
    table: "",
    "test-list": "",
    "code-only-no-prose": ""
  });
  const results = outputFormatTasks.map((task) => ({ task, result: checkOutputFormat(task.id, outputs[task.id]) }));
  const passed = results.every((item) => item.result.passed);

  return (
    <section className="rounded-2xl border border-hairline bg-white p-5">
      <h3 className="text-lg font-semibold">Lab N1.6 — 5 prompt ép format</h3>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {outputFormatTasks.map((task) => (
          <div key={task.id} className="grid gap-3 rounded-xl border border-hairline bg-panel p-4">
            <div>
              <div className="font-semibold">{task.title}</div>
              <p className="mt-1 text-sm text-muted">{task.prompt}</p>
            </div>
            <Textarea label="Output AI giả lập" value={outputs[task.id]} onChange={(value) => setOutputs((current) => ({ ...current, [task.id]: value }))} rows={7} />
            <ResultBox result={checkOutputFormat(task.id, outputs[task.id])} />
          </div>
        ))}
      </div>
      <PassButton passed={passed} onPass={onPass} />
    </section>
  );
}

function PlanDecisionLab({ onPass }: { onPass: () => void }) {
  const [answers, setAnswers] = useState<Record<string, "PLAN" | "NO-PLAN">>({});
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const evaluations = useMemo(
    () =>
      planDecisionTasks.map((task) => ({
        task,
        result: answers[task.id] ? checkPlanDecision(task.expected, answers[task.id], reasons[task.id] ?? "") : { passed: false, classificationCorrect: false, reasonAccepted: false }
      })),
    [answers, reasons]
  );
  const correctCount = evaluations.filter((item) => item.result.classificationCorrect).length;
  const reasonsOk = evaluations.every((item) => !answers[item.task.id] || item.result.reasonAccepted);
  const passed = correctCount >= 6 && reasonsOk;

  return (
    <section className="rounded-2xl border border-hairline bg-white p-5">
      <h3 className="text-lg font-semibold">Lab N1.7 — Bảng phán đoán 8 task</h3>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[760px] border-separate border-spacing-y-2 text-sm">
          <thead>
            <tr className="text-left text-muted">
              <th className="px-3">Task</th>
              <th className="px-3">Decision</th>
              <th className="px-3">Lý do</th>
              <th className="px-3">Result</th>
            </tr>
          </thead>
          <tbody>
            {evaluations.map(({ task, result }) => (
              <tr key={task.id} className="bg-panel">
                <td className="rounded-l-xl px-3 py-3">{task.task}</td>
                <td className="px-3 py-3">
                  <select className="focus-ring rounded-lg border border-line bg-white px-3 py-2" value={answers[task.id] ?? ""} onChange={(event) => setAnswers((current) => ({ ...current, [task.id]: event.target.value as "PLAN" | "NO-PLAN" }))}>
                    <option value="">Chọn</option>
                    <option value="PLAN">PLAN</option>
                    <option value="NO-PLAN">NO-PLAN</option>
                  </select>
                </td>
                <td className="px-3 py-3">
                  <input className="focus-ring w-full rounded-lg border border-line bg-white px-3 py-2" value={reasons[task.id] ?? ""} onChange={(event) => setReasons((current) => ({ ...current, [task.id]: event.target.value }))} />
                </td>
                <td className="rounded-r-xl px-3 py-3">
                  {answers[task.id] ? `${result.classificationCorrect ? "đúng" : "sai"} / lý do ${result.reasonAccepted ? "ok" : "yếu"}` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 rounded-xl bg-panel p-4 text-sm font-semibold">Đúng {correctCount}/8 · Pass nếu {">="}6/8 và lý do bám chi phí-rủi ro.</div>
      <PassButton passed={passed} onPass={onPass} />
    </section>
  );
}

function PassButton({ passed, onPass }: { passed: boolean; onPass: () => void }) {
  return (
    <button
      type="button"
      disabled={!passed}
      onClick={onPass}
      className="focus-ring mt-5 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
    >
      Mark lab completed
    </button>
  );
}
