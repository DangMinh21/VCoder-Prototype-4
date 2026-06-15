import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LockedTrackCard } from "@/components/LockedTrackCard";
import { PageHeader } from "@/components/PageHeader";
import { roadmapTracks } from "@/content/roadmapTracks";

export default function TracksPage() {
  const a1 = roadmapTracks.find((track) => track.id === "A1")!;
  const locked = roadmapTracks.filter((track) => track.id !== "A1");

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        eyebrow="Tracks"
        title="Five-axis roadmap, one vertical reference"
        description="A1 is available and fully demoable. A2-A5 are intentionally locked while the A1 engine, schema, capstone, gate exam and profile components are validated."
      />

      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <Link href="/tracks/a1" className="rounded-3xl bg-darktile p-8 text-white">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">{a1.status}</span>
          <h2 className="mt-8 text-4xl font-semibold">{a1.id} — {a1.name}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-200">{a1.measuredBy}</p>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold">
            Open A1
            <ArrowRight size={17} />
          </div>
        </Link>
        <div className="grid gap-4 md:grid-cols-2">
          {locked.map((track) => (
            <LockedTrackCard key={track.id} track={track} />
          ))}
        </div>
      </div>
    </div>
  );
}
