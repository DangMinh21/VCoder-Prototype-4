import { Quote } from "lucide-react";

export function EvidenceQuote({ quote, label = "Evidence quote" }: { quote: string; label?: string }) {
  return (
    <figure className="rounded-2xl border border-hairline bg-pearl p-4">
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-normal text-muted">
        <Quote size={14} />
        {label}
      </div>
      <blockquote className="text-sm leading-6 text-ink">{quote || "Chưa có evidence quote."}</blockquote>
    </figure>
  );
}
