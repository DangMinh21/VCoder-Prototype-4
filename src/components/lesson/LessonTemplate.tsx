import type { DetailedLesson } from "@/content/types";
import { Callout } from "./Callout";
import { CheckpointCard } from "./CheckpointCard";
import { WorkedExample } from "./WorkedExample";

export function LessonTemplate({ lesson }: { lesson: DetailedLesson }) {
  return (
    <article className="grid gap-5">
      <section className="rounded-3xl border border-hairline bg-white p-6">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-pearl px-3 py-1 text-xs font-semibold text-primary">{lesson.durationMinutes} phút</span>
          {lesson.anchoredCriteria.map((criterion) => (
            <span key={criterion} className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
              {criterion}
            </span>
          ))}
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary">Source: {lesson.sourceDoc}</span>
        </div>
        <h2 className="mt-5 text-lg font-semibold">Learning objective</h2>
        <p className="mt-2 text-[17px] leading-7 text-muted">{lesson.objective}</p>
      </section>

      {lesson.callouts.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {lesson.callouts.map((callout) => (
            <Callout key={callout.title} callout={callout} />
          ))}
        </div>
      ) : null}

      <section className="rounded-3xl border border-hairline bg-white p-6">
        <h2 className="text-lg font-semibold">Lớp 1 · Hook</h2>
        <p className="mt-3 text-[17px] leading-7 text-muted">{lesson.layers.hook}</p>
      </section>

      <section className="rounded-3xl border border-hairline bg-white p-6">
        <h2 className="text-lg font-semibold">Lớp 2 · Worked example</h2>
        <p className="mt-3 text-[17px] leading-7 text-muted">{lesson.layers.workedExample}</p>
        <div className="mt-5">
          <WorkedExample examples={lesson.workedExamples} />
        </div>
      </section>

      <section className="rounded-3xl border border-hairline bg-white p-6">
        <h2 className="text-lg font-semibold">Lớp 3 · Hands-on có ràng buộc</h2>
        <p className="mt-3 text-[17px] leading-7 text-muted">{lesson.layers.handsOn}</p>
        <ol className="mt-5 grid gap-2 text-sm leading-6 text-muted">
          {lesson.handsOnTasks.map((task, index) => (
            <li key={task} className="rounded-xl bg-pearl p-3">
              {index + 1}. {task}
            </li>
          ))}
        </ol>
      </section>

      <CheckpointCard checkpoint={lesson.layers.checkpoint} />
    </article>
  );
}
