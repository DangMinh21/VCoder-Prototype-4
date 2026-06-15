import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { findNode } from "@/content/a1Track";

export default function NodePage({ params }: { params: { nodeId: string } }) {
  const found = findNode(params.nodeId);
  if (!found) notFound();

  const { level, node } = found;

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        eyebrow={`${level.level} · ${node.contentStatus === "detailed" ? "Detailed lesson doc available" : "Roadmap-level content"}`}
        title={node.title}
        description={node.outcome}
      />

      <section className="rounded-3xl border border-hairline bg-white p-6">
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-panel px-3 py-1">Source: {node.sourceDoc}</span>
          <span className="rounded-full bg-panel px-3 py-1">{node.sourceSection}</span>
        </div>
        {node.id === "A1-L2-N1" ? (
          <Link href="/learn/a1/l2/n1" className="mt-5 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white">
            Open full interactive simulator
          </Link>
        ) : null}
        <h2 className="mt-6 text-lg font-semibold">Lessons</h2>
        <div className="mt-4 grid gap-3">
          {node.lessons.map((lesson) => (
            <Link key={lesson.id} href={`/tracks/a1/lesson/${lesson.id}`} className="rounded-2xl border border-hairline bg-panel p-4">
              <div className="font-semibold">{lesson.id} · {lesson.title}</div>
              <p className="mt-2 text-sm leading-6 text-muted">{lesson.objective}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-5 rounded-3xl border border-hairline bg-white p-6">
        <h2 className="text-lg font-semibold">{node.capstone.title}</h2>
        <p className="mt-2 text-sm leading-6 text-muted">{node.capstone.purpose}</p>
        <p className="mt-4 text-sm leading-6">{node.capstone.prompt}</p>
        <div className="mt-4 grid gap-2 text-sm text-muted">
          {node.capstone.requiredEvidence.map((item) => (
            <div key={item} className="rounded-xl bg-panel p-3">{item}</div>
          ))}
        </div>
        <Link href={`/tracks/a1/capstone/${node.id}`} className="mt-5 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white">
          Open capstone
        </Link>
      </section>
    </div>
  );
}
