"use client";

import { a1Track } from "@/content/a1Track";
import { A1_LEVEL_META, A1_LEVELS, createA1Profile, profileFromGatePass, type A1Profile } from "@/lib/scoring/a1ComputeLevel";
import type { A1Level, CapstoneJudgeResult, DiagnosticSubmission, JudgeResult } from "@/lib/judge/types";

const STORAGE_KEY = "vcoder-a1-docs-first-state";

export type Role = "Learner" | "Mentor" | "Admin";

export type GateProgress = {
  score: number;
  passed: boolean;
  completedAt: string;
  weakestCriterion?: string;
};

export type A1DemoState = {
  role: Role;
  showGoldLabels: boolean;
  useDemoJudge: boolean;
  unlockedLevel: A1Level;
  currentLevel: A1Level;
  a1GraduationReached: boolean;
  lessonsPassed: string[];
  capstones: Record<string, { score: number; passed: boolean; completedAt: string; result: CapstoneJudgeResult }>;
  gates: Partial<Record<A1Level, GateProgress>>;
  diagnostic?: {
    submission: DiagnosticSubmission;
    result: JudgeResult;
    completedAt: string;
  };
  pendingDiagnostic?: DiagnosticSubmission;
  profile: A1Profile | null;
};

export const defaultState: A1DemoState = {
  role: "Learner",
  showGoldLabels: false,
  useDemoJudge: true,
  unlockedLevel: "L0",
  currentLevel: "L0",
  a1GraduationReached: false,
  lessonsPassed: [],
  capstones: {},
  gates: {},
  profile: null
};

const isBrowser = () => typeof window !== "undefined";

export function loadProgress(): A1DemoState {
  if (!isBrowser()) return defaultState;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultState;
  try {
    return { ...defaultState, ...JSON.parse(raw) } as A1DemoState;
  } catch {
    return defaultState;
  }
}

export function saveProgress(state: A1DemoState) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new Event("vcoder-progress"));
}

export function resetProgress() {
  saveProgress(defaultState);
}

export function setRole(role: Role) {
  const state = loadProgress();
  saveProgress({ ...state, role });
}

export function toggleGoldLabels(showGoldLabels: boolean) {
  const state = loadProgress();
  saveProgress({ ...state, showGoldLabels });
}

export function toggleDemoJudge(useDemoJudge: boolean) {
  const state = loadProgress();
  saveProgress({ ...state, useDemoJudge });
}

export function setPendingDiagnostic(submission: DiagnosticSubmission) {
  const state = loadProgress();
  saveProgress({ ...state, pendingDiagnostic: submission });
}

export function getPendingDiagnostic() {
  return loadProgress().pendingDiagnostic;
}

export function completeDiagnostic(submission: DiagnosticSubmission, result: JudgeResult) {
  const profile = createA1Profile(result);
  saveProgress({
    ...loadProgress(),
    diagnostic: { submission, result, completedAt: new Date().toISOString() },
    pendingDiagnostic: undefined,
    profile,
    currentLevel: profile.level,
    unlockedLevel: profile.level,
    a1GraduationReached: profile.graduationReached
  });
}

export function markLessonPassed(lessonId: string) {
  const state = loadProgress();
  if (state.lessonsPassed.includes(lessonId)) return;
  saveProgress({ ...state, lessonsPassed: [...state.lessonsPassed, lessonId] });
}

export function markPreviousLessonsComplete(targetLessonId?: string) {
  const state = loadProgress();
  const allLessons = a1Track.flatMap((level) => level.nodes.flatMap((node) => node.lessons.map((lesson) => lesson.id)));
  const targetIndex = targetLessonId ? allLessons.indexOf(targetLessonId) : allLessons.length;
  const idsToMark = allLessons.slice(0, targetIndex >= 0 ? targetIndex : allLessons.length);
  saveProgress({ ...state, lessonsPassed: Array.from(new Set([...state.lessonsPassed, ...idsToMark])) });
}

export function saveCapstoneResult(nodeId: string, result: CapstoneJudgeResult) {
  const state = loadProgress();
  saveProgress({
    ...state,
    capstones: {
      ...state.capstones,
      [nodeId]: { score: result.score, passed: result.passed, completedAt: new Date().toISOString(), result }
    }
  });
}

export function saveGateResult(level: A1Level, score: number, passed: boolean, weakestCriterion?: string) {
  const state = loadProgress();
  const nextLevelIndex = Math.min(4, A1_LEVEL_META[level].index + (passed ? 1 : 0));
  const unlockedLevel = passed ? A1_LEVELS[nextLevelIndex] : state.unlockedLevel;
  const profileLevel: A1Level = passed && level === "L2" ? "L2" : passed ? unlockedLevel : state.currentLevel;
  saveProgress({
    ...state,
    gates: {
      ...state.gates,
      [level]: { score, passed, completedAt: new Date().toISOString(), weakestCriterion }
    },
    unlockedLevel,
    currentLevel: profileLevel,
    a1GraduationReached: state.a1GraduationReached || (level === "L2" && passed),
    profile: passed ? profileFromGatePass(profileLevel, state.profile) : state.profile
  });
}

export function levelIsUnlocked(level: A1Level, state: A1DemoState) {
  return A1_LEVEL_META[level].index <= A1_LEVEL_META[state.unlockedLevel].index;
}
