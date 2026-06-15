"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { LessonTemplate } from "@/components/lesson/LessonTemplate";
import { PageHeader } from "@/components/PageHeader";
import { findLesson } from "@/content/a1Track";
import { markLessonPassed } from "@/lib/progressStore";

export default function LessonPage() {
  const params = useParams<{ lessonId: string }>();
  const router = useRouter();
  const found = findLesson(params.lessonId);

  if (!found) {
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader title="Lesson không tồn tại" description="Lesson id không thuộc Track A1 seed." />
        <Link href="/tracks/a1/learn" className="font-bold text-brand">
          Quay lại Learning Path
        </Link>
      </div>
    );
  }

  const { level, node, lesson, detailed } = found;

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader
        eyebrow={`${level.level} · ${node.title}`}
        title={lesson.title}
        description={`Objective: ${lesson.objective}`}
      />
      {detailed ? (
        <LessonTemplate lesson={detailed} />
      ) : (
        <article className="rounded-3xl border border-hairline bg-white p-6">
          <div className="mb-4 inline-flex rounded-full bg-panel px-3 py-1 text-sm font-semibold text-primary">
            {lesson.minutes} phút · Roadmap-level content
          </div>
          <h2 className="text-lg font-semibold">Roadmap-level node</h2>
          <p className="mt-3 leading-7 text-muted">
            Detailed lesson document is not available for this node yet. This page shows only the roadmap-level objective and checkpoint from {lesson.sourceDoc}.
          </p>
          <div className="mt-6 rounded-2xl border border-hairline bg-panel p-4">
            <h3 className="font-semibold">Checkpoint</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{lesson.checkpoint}</p>
          </div>
        </article>
      )}
      <div className="mt-6">
        <button
          type="button"
          onClick={() => {
            markLessonPassed(lesson.id);
            router.push("/tracks/a1/learn");
          }}
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white"
        >
          <Check size={18} />
          Ghi nhận đã học lesson
        </button>
      </div>
    </div>
  );
}
