import { CheckCircle2 } from "lucide-react";
import type { DetailedLesson } from "@/content/types";

export function CheckpointCard({ checkpoint }: { checkpoint: DetailedLesson["layers"]["checkpoint"] }) {
  return (
    <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 text-primary" size={22} />
        <div>
          <h2 className="text-lg font-semibold">Lớp 4 · Checkpoint — mini-evidence</h2>
          <p className="mt-2 text-sm leading-6 text-blue-950">{checkpoint.prompt}</p>
          <div className="mt-4 rounded-xl bg-white p-4">
            <div className="text-sm font-semibold">Pass condition</div>
            <p className="mt-1 text-sm leading-6 text-muted">{checkpoint.passCondition}</p>
          </div>
          <div className="mt-3 text-sm font-semibold text-blue-900">Mini-evidence generated: {checkpoint.miniEvidence}</div>
        </div>
      </div>
    </section>
  );
}
