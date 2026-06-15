"use client";

import type { CapstoneResult } from "@/lib/a1L2N1/checkers";

const STORAGE_KEY = "vcoder-a1-l2-n1-progress";

export type QuizProgress = {
  selected: Record<string, string>;
  submitted: boolean;
  correct: number;
};

export type A1L2N1Progress = {
  completedSections: string[];
  completedLabs: string[];
  completedLessons: string[];
  quizzes: Record<string, QuizProgress>;
  capstone?: {
    variantId: string;
    passed: boolean;
    completedAt: string;
    result: CapstoneResult;
  };
};

export const defaultA1L2N1Progress: A1L2N1Progress = {
  completedSections: [],
  completedLabs: [],
  completedLessons: [],
  quizzes: {}
};

const isBrowser = () => typeof window !== "undefined";

export function loadA1L2N1Progress(): A1L2N1Progress {
  if (!isBrowser()) return defaultA1L2N1Progress;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultA1L2N1Progress;
  try {
    return { ...defaultA1L2N1Progress, ...JSON.parse(raw) } as A1L2N1Progress;
  } catch {
    return defaultA1L2N1Progress;
  }
}

export function saveA1L2N1Progress(progress: A1L2N1Progress) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  window.dispatchEvent(new Event("vcoder-a1-l2-n1-progress"));
}

export function resetA1L2N1Progress() {
  saveA1L2N1Progress(defaultA1L2N1Progress);
}

export function markSectionComplete(sectionId: string) {
  const progress = loadA1L2N1Progress();
  if (progress.completedSections.includes(sectionId)) return progress;
  const next = { ...progress, completedSections: [...progress.completedSections, sectionId] };
  saveA1L2N1Progress(next);
  return next;
}

export function markLabComplete(lessonId: string) {
  const progress = loadA1L2N1Progress();
  if (progress.completedLabs.includes(lessonId)) return progress;
  const next = { ...progress, completedLabs: [...progress.completedLabs, lessonId] };
  saveA1L2N1Progress(next);
  return next;
}

export function markLessonComplete(lessonId: string) {
  const progress = loadA1L2N1Progress();
  if (progress.completedLessons.includes(lessonId)) return progress;
  const next = { ...progress, completedLessons: [...progress.completedLessons, lessonId] };
  saveA1L2N1Progress(next);
  return next;
}

export function saveQuizProgress(lessonId: string, quiz: QuizProgress) {
  const progress = loadA1L2N1Progress();
  const next = { ...progress, quizzes: { ...progress.quizzes, [lessonId]: quiz } };
  saveA1L2N1Progress(next);
  return next;
}

export function saveCapstoneProgress(variantId: string, result: CapstoneResult) {
  const progress = loadA1L2N1Progress();
  const next = {
    ...progress,
    capstone: {
      variantId,
      passed: result.passed,
      completedAt: new Date().toISOString(),
      result
    }
  };
  saveA1L2N1Progress(next);
  return next;
}
