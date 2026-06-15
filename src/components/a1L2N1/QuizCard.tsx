"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import type { Lesson } from "@/content/a1L2N1Types";
import type { QuizProgress } from "@/lib/a1L2N1/progressStore";

export function QuizCard({
  lesson,
  progress,
  onChange
}: {
  lesson: Lesson;
  progress?: QuizProgress;
  onChange: (progress: QuizProgress) => void;
}) {
  const selected = progress?.selected ?? {};
  const submitted = progress?.submitted ?? false;
  const correct = progress?.correct ?? 0;

  const updateSelected = (questionId: string, value: string) => {
    onChange({ selected: { ...selected, [questionId]: value }, submitted: false, correct: 0 });
  };

  const submit = () => {
    const score = lesson.quiz.filter((question) => selected[question.id] === question.answer).length;
    onChange({ selected, submitted: true, correct: score });
  };

  return (
    <section className="rounded-2xl border border-hairline bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">Checkpoint / Quiz</h3>
          <p className="mt-1 text-sm text-muted">Chọn đáp án rồi submit để xem đúng/sai và giải thích.</p>
        </div>
        {submitted ? (
          <span className="rounded-full bg-panel px-3 py-1 text-sm font-semibold">
            {correct}/{lesson.quiz.length} đúng
          </span>
        ) : null}
      </div>

      <div className="mt-5 grid gap-4">
        {lesson.quiz.map((question) => {
          const answer = selected[question.id];
          const isCorrect = submitted && answer === question.answer;
          const isWrong = submitted && Boolean(answer) && answer !== question.answer;
          return (
            <div key={question.id} className="rounded-xl border border-hairline bg-panel p-4">
              <div className="font-semibold">{question.question}</div>
              <div className="mt-3 grid gap-2">
                {question.choices.map((choice) => {
                  const label = choice.slice(0, 1);
                  return (
                    <label key={choice} className="flex items-start gap-2 rounded-lg bg-white p-3 text-sm leading-6">
                      <input
                        type="radio"
                        name={question.id}
                        value={label}
                        checked={answer === label}
                        disabled={submitted}
                        onChange={() => updateSelected(question.id, label)}
                        className="mt-1"
                      />
                      <span>{choice}</span>
                    </label>
                  );
                })}
              </div>
              {submitted ? (
                <div className={`mt-3 rounded-lg p-3 text-sm leading-6 ${isCorrect ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
                  <div className="flex items-center gap-2 font-semibold">
                    {isCorrect ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
                    {isCorrect ? "Đúng" : isWrong ? `Sai · Đáp án đúng: ${question.answer}` : `Chưa chọn · Đáp án đúng: ${question.answer}`}
                  </div>
                  <p className="mt-1">{question.explanation}</p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={submit}
        disabled={submitted || lesson.quiz.some((question) => !selected[question.id])}
        className="focus-ring mt-5 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Submit quiz
      </button>
    </section>
  );
}
