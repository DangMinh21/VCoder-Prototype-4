"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { a1GateL2McqBank } from "@/content/a1GateL2McqBank";
import { a1Track } from "@/content/a1Track";
import type { DrawnGateQuestion } from "@/content/types";
import { drawGateExam } from "@/lib/exam/drawGateExam";
import type { A1Level } from "@/lib/judge/types";
import { loadProgress, saveGateResult, type A1DemoState } from "@/lib/progressStore";

export default function GatePage() {
  const params = useParams<{ level: string }>();
  const level = params.level.toUpperCase() as A1Level;
  const [state, setState] = useState<A1DemoState | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{ score: number; passed: boolean; weakestCriterion?: string } | null>(null);
  const attempt = useMemo(() => drawGateExam(a1GateL2McqBank, "stakeholder-demo-l2"), []);
  const levelContent = a1Track.find((item) => item.level === level);

  useEffect(() => {
    setState(loadProgress());
  }, []);

  if (level !== "L2") {
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader
          eyebrow="Gate Exam"
          title="Only L2 Gate is implemented in this docs-first prototype"
          description="L0, L1, L3 and L4 are visible as A1 roadmap levels, but the stakeholder-ready item bank is the L2 gate from the source docs."
          action={<Link href="/tracks/a1/learn" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white">Back to Learning Path</Link>}
        />
      </div>
    );
  }

  if (!levelContent || !state) {
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader
          eyebrow="L2 Gate Exam"
          title="Đang tải assessment"
          description="Gate L2 là bài test đánh giá năng lực, không yêu cầu pass capstone trước."
          action={<Link href="/tracks/a1/learn" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white">Quay lại Learning Path</Link>}
        />
      </div>
    );
  }

  const submitGate = () => {
    const correct = attempt.questions.filter((question) => answers[question.id] === question.correctOptionIndex).length;
    const score = Math.round((correct / attempt.questions.length) * 100);
    const missed = attempt.questions.filter((question) => answers[question.id] !== question.correctOptionIndex);
    const weakestCriterion = Object.entries(
      missed.reduce<Record<string, number>>((acc, question) => {
        acc[question.criterion] = (acc[question.criterion] ?? 0) + 1;
        return acc;
      }, {})
    ).sort((a, b) => b[1] - a[1])[0]?.[0];
    const passed = score >= attempt.threshold;
    saveGateResult("L2", score, passed, weakestCriterion);
    setState(loadProgress());
    setResult({ score, passed, weakestCriterion });
  };

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        eyebrow="L2 Gate Exam"
        title="Scoped, constrained, plan-first, CLAUDE.md"
        description="Assessment mở tự do: mỗi attempt rút 10/24 câu, phủ C1-C5, đảo câu/đáp án và ghi nhận kết quả năng lực ở ngưỡng 80%."
      />

      <section className="rounded-3xl border border-hairline bg-white p-5">
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-panel px-3 py-1">Source: A1_Gate_L2_MCQ_Bank.md</span>
          <span className="rounded-full bg-panel px-3 py-1">Draw: {attempt.questions.length}/24</span>
          <span className="rounded-full bg-panel px-3 py-1">Threshold: 80%</span>
        </div>
        <div className="mt-5 grid gap-4">
          {attempt.questions.map((question, index) => (
            <QuestionCard key={question.id} index={index} question={question} selected={answers[question.id]} onSelect={(optionIndex) => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))} showReview={Boolean(result)} />
          ))}
        </div>
      </section>

      <button type="button" onClick={submitGate} className="focus-ring mt-5 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white">
        Submit Gate Exam
      </button>

      {result ? (
        <section className={`mt-6 rounded-3xl border p-5 ${result.passed ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50"}`}>
          <h2 className="text-xl font-semibold">Score: {result.score}%</h2>
          <p className="mt-2 text-sm font-semibold">
            {result.passed ? "Passed: L2 Gate passed, profile updated to at least L2." : "Assessment chưa đạt ngưỡng; hệ thống ghi nhận điểm và gợi ý ôn lại tiêu chí yếu."}
          </p>
          {!result.passed ? (
            <>
              <p className="mt-2 text-sm">Review recommendation: revisit weakest criterion {result.weakestCriterion ?? "unknown"}.</p>
              <p className="mt-1 text-sm">Cooldown note: prototype displays the 24h cooldown policy but does not enforce real time.</p>
            </>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}

function QuestionCard({
  index,
  question,
  selected,
  onSelect,
  showReview
}: {
  index: number;
  question: DrawnGateQuestion;
  selected?: number;
  onSelect: (index: number) => void;
  showReview: boolean;
}) {
  return (
    <div className="rounded-2xl border border-hairline bg-panel p-4">
      <div className="flex flex-wrap gap-2 text-xs font-semibold">
        <span className="rounded-full bg-white px-3 py-1">Q{index + 1}</span>
        <span className="rounded-full bg-white px-3 py-1">{question.difficulty}</span>
        <span className="rounded-full bg-white px-3 py-1">{question.criterion}</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink">{question.scenario}</p>
      <div className="mt-3 grid gap-2">
        {question.options.map((option, optionIndex) => {
          const selectedThis = selected === optionIndex;
          const reviewClass = showReview && option.isCorrect ? "border-emerald-300 bg-emerald-50" : showReview && selectedThis && !option.isCorrect ? "border-rose-300 bg-rose-50" : "border-hairline bg-white";
          return (
            <label key={`${question.id}-${option.label}-${option.text}`} className={`flex gap-3 rounded-xl border p-3 text-sm ${reviewClass}`}>
              <input type="radio" name={question.id} checked={selectedThis} onChange={() => onSelect(optionIndex)} />
              <span>{option.text}</span>
            </label>
          );
        })}
      </div>
      {showReview ? <p className="mt-3 text-sm leading-6 text-muted">{question.explanation}</p> : null}
    </div>
  );
}
