"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BookOpen, CheckCircle2, FlaskConical, GraduationCap, RotateCcw } from "lucide-react";
import { a1L2N1Content } from "@/content/a1L2N1Content";
import type { Lesson, LessonSection } from "@/content/a1L2N1Types";
import { CapstonePanel } from "@/components/a1L2N1/CapstonePanel";
import { LabPanel } from "@/components/a1L2N1/LabPanel";
import { QuizCard } from "@/components/a1L2N1/QuizCard";
import {
  loadA1L2N1Progress,
  markLabComplete,
  markLessonComplete,
  markSectionComplete,
  resetA1L2N1Progress,
  saveCapstoneProgress,
  saveQuizProgress,
  type A1L2N1Progress
} from "@/lib/a1L2N1/progressStore";
import type { CapstoneResult, CapstoneVariantId } from "@/lib/a1L2N1/checkers";

type ActiveView = "overview" | "capstone" | string;

export function A1L2N1Simulator() {
  const searchParams = useSearchParams();
  const [activeView, setActiveView] = useState<ActiveView>("overview");
  const [progress, setProgress] = useState<A1L2N1Progress | null>(null);
  const [instructorMode, setInstructorMode] = useState(false);

  useEffect(() => {
    setProgress(loadA1L2N1Progress());
    setInstructorMode(searchParams.get("instructor") === "1");
  }, [searchParams]);

  const completedSectionSet = useMemo(() => new Set(progress?.completedSections ?? []), [progress]);
  const completedLabSet = useMemo(() => new Set(progress?.completedLabs ?? []), [progress]);
  const completedLessonSet = useMemo(() => new Set(progress?.completedLessons ?? []), [progress]);
  const activeLesson = a1L2N1Content.lessons.find((lesson) => lesson.id === activeView);

  const refresh = () => setProgress(loadA1L2N1Progress());
  const reset = () => {
    resetA1L2N1Progress();
    refresh();
  };

  const visibleSections = (lesson: Lesson) => lesson.sections.filter((section) => instructorMode || !section.instructorOnly);

  const totalQuizCompleted = progress ? Object.values(progress.quizzes).filter((quiz) => quiz.submitted).length : 0;

  return (
    <div className="mx-auto max-w-7xl">
      <header className="mb-6 rounded-2xl border border-hairline bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-sm font-bold uppercase text-brand">{a1L2N1Content.level} · {a1L2N1Content.repo}</div>
            <h1 className="mt-2 text-3xl font-bold tracking-normal text-ink sm:text-4xl">{a1L2N1Content.title}</h1>
            <p className="mt-3 max-w-3xl leading-7 text-muted">{a1L2N1Content.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <label className="flex items-center gap-2 rounded-full bg-panel px-4 py-2 text-sm font-semibold">
              <input type="checkbox" checked={instructorMode} onChange={(event) => setInstructorMode(event.target.checked)} />
              Instructor mode
            </label>
            <button type="button" onClick={reset} className="focus-ring inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-muted">
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          <Metric label="Lessons completed" value={`${progress?.completedLessons.length ?? 0}/7`} />
          <Metric label="Labs completed" value={`${progress?.completedLabs.length ?? 0}/7`} />
          <Metric label="Quiz completed" value={`${totalQuizCompleted}/7`} />
          <Metric label="Capstone status" value={progress?.capstone?.passed ? "Passed" : progress?.capstone ? "Submitted" : "Not submitted"} />
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <nav className="rounded-2xl border border-hairline bg-white p-3">
            <NavButton active={activeView === "overview"} onClick={() => setActiveView("overview")} icon={<BookOpen size={17} />} label="Overview node" />
            <div className="my-3 h-px bg-line" />
            {a1L2N1Content.lessons.map((lesson, index) => (
              <NavButton
                key={lesson.id}
                active={activeView === lesson.id}
                onClick={() => setActiveView(lesson.id)}
                icon={completedLessonSet.has(lesson.id) ? <CheckCircle2 size={17} /> : <span className="grid h-5 w-5 place-items-center rounded-full bg-panel text-xs font-bold">{index + 1}</span>}
                label={lesson.title}
                sublabel={`${lesson.durationMinutes} phút · ${lesson.criteria.join("/")}`}
              />
            ))}
            <div className="my-3 h-px bg-line" />
            <NavButton active={activeView === "capstone"} onClick={() => setActiveView("capstone")} icon={<GraduationCap size={17} />} label="Capstone" sublabel={a1L2N1Content.capstone.passRule} />
          </nav>
        </aside>

        <main className="min-w-0">
          {activeView === "overview" ? (
            <Overview completedLessonSet={completedLessonSet} completedLabSet={completedLabSet} />
          ) : activeView === "capstone" ? (
            <CapstonePanel
              capstone={a1L2N1Content.capstone}
              onSubmit={(variantId: CapstoneVariantId, result: CapstoneResult) => {
                setProgress(saveCapstoneProgress(variantId, result));
              }}
            />
          ) : activeLesson ? (
            <LessonPlayer
              lesson={activeLesson}
              sections={visibleSections(activeLesson)}
              completedSectionSet={completedSectionSet}
              progress={progress}
              onProgress={refresh}
            />
          ) : null}
        </main>
      </div>
    </div>
  );
}

function Overview({ completedLessonSet, completedLabSet }: { completedLessonSet: Set<string>; completedLabSet: Set<string> }) {
  return (
    <section className="rounded-2xl border border-hairline bg-white p-6">
      <div className="flex flex-wrap gap-2">
        {a1L2N1Content.criteria.map((criterion) => (
          <span key={criterion} className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
            {criterion}
          </span>
        ))}
      </div>
      <h2 className="mt-5 text-2xl font-semibold">Overview node</h2>
      <p className="mt-3 leading-7 text-muted">
        Node gồm 7 micro-lesson khoảng 80 phút, luyện C1/C2/C3/C4 trên repo giả lập vcoder-shop. Capstone cuối node có 3 biến thể và gate cứng C1 ∧ C3 ∧ C4; C2 chỉ ghi chú củng cố.
      </p>
      <div className="mt-6 grid gap-3">
        {a1L2N1Content.lessons.map((lesson, index) => (
          <article key={lesson.id} className="rounded-xl border border-hairline bg-panel p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="font-semibold">{index + 1}. {lesson.title}</div>
                <p className="mt-1 text-sm leading-6 text-muted">{lesson.outcome}</p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="rounded-full bg-white px-3 py-1">{lesson.durationMinutes} phút</span>
                <span className={`rounded-full px-3 py-1 ${completedLessonSet.has(lesson.id) ? "bg-emerald-100 text-emerald-800" : "bg-white text-muted"}`}>
                  lesson {completedLessonSet.has(lesson.id) ? "done" : "open"}
                </span>
                <span className={`rounded-full px-3 py-1 ${completedLabSet.has(lesson.id) ? "bg-emerald-100 text-emerald-800" : "bg-white text-muted"}`}>
                  lab {completedLabSet.has(lesson.id) ? "done" : "open"}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-dashed border-primary bg-rose-50 p-4 text-sm leading-6 text-primary">
        Capstone: learner chọn hoặc random một biến thể. Submission gồm plan đã duyệt, prompt log, diff, scope + AC note. Pass khi C1, C3, C4 met và không có scope violation.
      </div>
    </section>
  );
}

function LessonPlayer({
  lesson,
  sections,
  completedSectionSet,
  progress,
  onProgress
}: {
  lesson: Lesson;
  sections: LessonSection[];
  completedSectionSet: Set<string>;
  progress: A1L2N1Progress | null;
  onProgress: () => void;
}) {
  const quiz = progress?.quizzes[lesson.id];
  const labDone = progress?.completedLabs.includes(lesson.id) ?? false;
  const quizDone = quiz?.submitted ?? false;
  const allVisibleSectionsDone = sections.every((section) => completedSectionSet.has(section.id));
  const canComplete = allVisibleSectionsDone;

  return (
    <div className="grid gap-5">
      <section className="rounded-2xl border border-hairline bg-white p-6">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-panel px-3 py-1 text-xs font-semibold text-primary">{lesson.durationMinutes} phút</span>
          {lesson.criteria.map((criterion) => (
            <span key={criterion} className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
              {criterion}
            </span>
          ))}
        </div>
        <h2 className="mt-4 text-2xl font-semibold">{lesson.title}</h2>
        <p className="mt-2 leading-7 text-muted">{lesson.outcome}</p>
      </section>

      {sections.map((section) => (
        <SectionCard
          key={section.id}
          section={section}
          completed={completedSectionSet.has(section.id)}
          onComplete={() => {
            markSectionComplete(section.id);
            onProgress();
          }}
        />
      ))}

      <LabPanel
        labType={lesson.labType}
        onPass={() => {
          markLabComplete(lesson.id);
          onProgress();
        }}
      />

      <QuizCard
        lesson={lesson}
        progress={quiz}
        onChange={(quizProgress) => {
          saveQuizProgress(lesson.id, quizProgress);
          onProgress();
        }}
      />

      <section className="rounded-2xl border border-hairline bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold">Lesson completion</h3>
            <p className="mt-1 text-sm text-muted">
              Lesson được ghi nhận khi learner đã đọc các section. Lab và quiz là assessment tùy chọn để hệ thống đánh giá năng lực.
              {labDone || quizDone ? ` Assessment đã ghi nhận: ${labDone ? "lab" : ""}${labDone && quizDone ? " + " : ""}${quizDone ? "quiz" : ""}.` : ""}
            </p>
          </div>
          <button
            type="button"
            disabled={!canComplete}
            onClick={() => {
              markLessonComplete(lesson.id);
              onProgress();
            }}
            className="focus-ring rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Mark lesson completed
          </button>
        </div>
      </section>
    </div>
  );
}

function SectionCard({ section, completed, onComplete }: { section: LessonSection; completed: boolean; onComplete: () => void }) {
  return (
    <section className={`rounded-2xl border p-5 ${section.instructorOnly ? "border-amber-200 bg-amber-50" : "border-hairline bg-white"}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-xs font-bold uppercase text-muted">{section.kind}</div>
          <h3 className="mt-1 text-lg font-semibold">{section.title}</h3>
        </div>
        <button type="button" onClick={onComplete} className={`focus-ring rounded-full px-3 py-2 text-xs font-semibold ${completed ? "bg-emerald-100 text-emerald-800" : "bg-panel text-muted"}`}>
          {completed ? "Completed" : "Mark section"}
        </button>
      </div>
      <div className="mt-4 whitespace-pre-line text-[15px] leading-7 text-muted">{section.body}</div>
    </section>
  );
}

function NavButton({ active, onClick, icon, label, sublabel }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string; sublabel?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`focus-ring flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left text-sm ${active ? "bg-primary text-white" : "text-muted hover:bg-panel hover:text-ink"}`}
    >
      <span className="mt-0.5 shrink-0">{icon}</span>
      <span className="min-w-0">
        <span className="block font-semibold">{label}</span>
        {sublabel ? <span className={`mt-1 block line-clamp-2 text-xs ${active ? "text-white/80" : "text-muted"}`}>{sublabel}</span> : null}
      </span>
    </button>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-hairline bg-panel p-4">
      <div className="text-xs font-semibold uppercase text-muted">{label}</div>
      <div className="mt-2 text-xl font-bold">{value}</div>
    </div>
  );
}
