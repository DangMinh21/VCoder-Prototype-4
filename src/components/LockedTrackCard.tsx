import { Lock } from "lucide-react";
import type { RoadmapTrack } from "@/content/types";

export function LockedTrackCard({ track, title, status }: { track?: RoadmapTrack; title?: string; status?: string }) {
  return (
    <div className="rounded-3xl border border-hairline bg-pearl p-5 text-muted" aria-disabled="true">
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold">{track?.status ?? status ?? "Coming soon"}</span>
        <Lock size={18} />
      </div>
      <h3 className="text-lg font-semibold text-ink">{track ? `${track.id} — ${track.name}` : title}</h3>
      <p className="mt-2 text-sm leading-6">{track?.measuredBy ?? "Track này đang khóa trong prototype A1."}</p>
      <p className="mt-3 text-sm leading-6">{track?.lockReason ?? "A1 is being validated first before later tracks reuse the same engine."}</p>
    </div>
  );
}
