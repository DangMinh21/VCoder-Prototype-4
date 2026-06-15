import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function TrackCard() {
  return (
    <Link href="/tracks/a1" className="group block rounded-3xl border border-primary bg-white p-5 transition hover:-translate-y-0.5">
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Available</span>
        <ArrowRight className="text-brand transition group-hover:translate-x-1" size={20} />
      </div>
      <h3 className="text-xl font-semibold">A1 — AI Direction</h3>
      <p className="mt-2 text-sm leading-6 text-muted">
        Available. Vertical reference prototype for scope, constraints, plan-first, context file and A1 evidence.
      </p>
    </Link>
  );
}
