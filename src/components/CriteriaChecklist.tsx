import { CheckCircle2, CircleAlert } from "lucide-react";
import { A1_CRITERIA } from "@/lib/a1Criteria";
import type { JudgeCriterion } from "@/lib/judge/types";

export function CriteriaChecklist({ criteria }: { criteria: JudgeCriterion[] }) {
  return (
    <div className="grid gap-3">
      {A1_CRITERIA.map((item) => {
        const result = criteria.find((criterion) => criterion.id === item.id);
        const met = result?.met ?? false;
        return (
          <div key={item.id} className="rounded-lg border border-line bg-white p-4">
            <div className="flex items-start gap-3">
              {met ? <CheckCircle2 className="mt-0.5 text-emerald-600" size={20} /> : <CircleAlert className="mt-0.5 text-rose-600" size={20} />}
              <div>
                <div className="font-semibold">
                  {item.id} {item.label}
                </div>
                <p className="mt-1 text-sm text-muted">{item.description}</p>
                <p className="mt-2 text-sm font-medium text-ink">Evidence: {result?.evidenceQuote ?? "Chưa có dữ liệu."}</p>
                <p className="mt-1 text-sm text-muted">{result?.note ?? "Chưa được chấm."}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
