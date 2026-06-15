"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { judgeA1DiagnosticDemo } from "@/lib/judge/demoJudge";
import { completeDiagnostic, getPendingDiagnostic } from "@/lib/progressStore";

const steps = [
  "Validate artifact",
  "Extract criteria",
  "Map criteria to A1 level",
  "Generate profile evidence",
  "Recommend learning path"
];

export default function JudgingPage() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);
  const pending = useMemo(() => getPendingDiagnostic(), []);

  useEffect(() => {
    if (!pending) {
      router.replace("/tracks/a1/test");
      return;
    }

    const timers = steps.map((_, index) =>
      window.setTimeout(() => {
        setActiveStep(index + 1);
        if (index === steps.length - 1) {
          const result = judgeA1DiagnosticDemo(pending);
          completeDiagnostic(pending, result);
          window.setTimeout(() => router.push("/profile"), 650);
        }
      }, 650 * (index + 1))
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [pending, router]);

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        eyebrow="Demo judge"
        title="Đang chấm bằng AI Judge..."
        description="Prototype đang dùng adapter demo deterministic. Nếu có AI provider key, interface judge có thể thay bằng provider thật mà không đổi scoring rule."
      />
      <div className="rounded-lg border border-line bg-white p-6">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
          <Loader2 className="animate-spin" size={14} />
          Demo judge
        </div>
        <div className="grid gap-4">
          {steps.map((step, index) => {
            const done = index < activeStep;
            return (
              <div key={step} className="flex items-center gap-3 rounded-lg border border-line bg-panel p-4">
                {done ? <CheckCircle2 className="text-emerald-600" size={22} /> : <Loader2 className="animate-spin text-muted" size={22} />}
                <span className={done ? "font-semibold text-ink" : "text-muted"}>{step}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
