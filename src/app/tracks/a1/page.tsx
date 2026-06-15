import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { a1Track } from "@/content/a1Track";

export default function A1TrackPage() {
  const lessonCount = a1Track.reduce((sum, level) => sum + level.nodes.reduce((nodeSum, node) => nodeSum + node.lessons.length, 0), 0);
  const nodeCount = a1Track.reduce((sum, level) => sum + level.nodes.length, 0);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Track A1"
        title="AI Direction & Context Engineering"
        description="Đi từ prompt đầu tiên đến workflow multi-agent. Demo flow: Diagnostic Test → AI Judge → Profile → Learning Path → Lesson → Capstone → Gate Exam."
        action={
          <Link href="/tracks/a1/test" className="focus-ring inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-bold text-white">
            Làm Diagnostic
            <ArrowRight size={18} />
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-line bg-white p-5">
          <div className="text-3xl font-bold">{a1Track.length}</div>
          <div className="mt-1 text-sm text-muted">Levels L0-L4</div>
        </div>
        <div className="rounded-lg border border-line bg-white p-5">
          <div className="text-3xl font-bold">{nodeCount}</div>
          <div className="mt-1 text-sm text-muted">Nodes có capstone</div>
        </div>
        <div className="rounded-lg border border-line bg-white p-5">
          <div className="text-3xl font-bold">{lessonCount}</div>
          <div className="mt-1 text-sm text-muted">Lessons có checkpoint</div>
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        {a1Track.map((level) => (
            <section key={level.level} className="rounded-3xl border border-hairline bg-white p-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-panel px-3 py-1 text-sm font-bold text-brand">{level.level}</span>
              <h2 className="text-xl font-bold">{level.name}</h2>
            </div>
            <div className="mt-4 grid gap-3">
              {level.nodes.map((node) => (
                <div key={node.id} className="rounded-2xl border border-hairline bg-panel p-4">
                  <div className="flex items-start gap-3">
                    <BadgeCheck className="mt-0.5 text-brand" size={20} />
                    <div>
                      <h3 className="font-bold">
                        {node.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted">{node.outcome}</p>
                      <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                        <span className="rounded-full bg-white px-3 py-1">{node.lessons.length} lessons</span>
                        <span className="rounded-full bg-white px-3 py-1">Capstone threshold 80%</span>
                        <span className={`rounded-full px-3 py-1 ${node.contentStatus === "detailed" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                          {node.contentStatus === "detailed" ? "Detailed lesson doc available" : "Roadmap-level content"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
