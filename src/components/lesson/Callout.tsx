import type { LessonCallout } from "@/content/types";

const toneClass: Record<NonNullable<LessonCallout["tone"]>, string> = {
  info: "border-blue-100 bg-blue-50 text-blue-950",
  warning: "border-amber-200 bg-amber-50 text-amber-950",
  success: "border-emerald-200 bg-emerald-50 text-emerald-950"
};

export function Callout({ callout }: { callout: LessonCallout }) {
  return (
    <aside className={`rounded-2xl border p-4 ${toneClass[callout.tone ?? "info"]}`}>
      <div className="font-semibold">{callout.title}</div>
      <p className="mt-2 text-sm leading-6">{callout.body}</p>
    </aside>
  );
}
