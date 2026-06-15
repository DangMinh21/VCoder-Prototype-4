import { describe, expect, it } from "vitest";
import { a1GateL2McqBank } from "@/content/a1GateL2McqBank";
import { drawGateExam } from "@/lib/exam/drawGateExam";

describe("drawGateExam", () => {
  it("draws 10 L2 questions covering all hard criteria and preserving answer keys after shuffle", () => {
    const attempt = drawGateExam(a1GateL2McqBank, "attempt-1");

    expect(attempt.questions).toHaveLength(10);
    expect(new Set(attempt.questions.map((question) => question.id)).size).toBe(10);
    for (const criterion of ["C1", "C2", "C3", "C4", "C5"]) {
      expect(attempt.questions.some((question) => question.criterion === criterion)).toBe(true);
    }

    for (const question of attempt.questions) {
      expect(question.options[question.correctOptionIndex].isCorrect).toBe(true);
      expect(question.options.filter((option) => option.isCorrect)).toHaveLength(1);
    }
  });

  it("keeps the requested approximate difficulty mix", () => {
    const attempt = drawGateExam(a1GateL2McqBank, "attempt-2");
    const counts = {
      easy: attempt.questions.filter((item) => item.difficulty === "easy").length,
      medium: attempt.questions.filter((item) => item.difficulty === "medium").length,
      hard: attempt.questions.filter((item) => item.difficulty === "hard").length
    };

    expect(counts.easy).toBeGreaterThanOrEqual(2);
    expect(counts.easy).toBeLessThanOrEqual(4);
    expect(counts.medium).toBeGreaterThanOrEqual(3);
    expect(counts.medium).toBeLessThanOrEqual(5);
    expect(counts.hard).toBeGreaterThanOrEqual(2);
    expect(counts.hard).toBeLessThanOrEqual(4);
  });
});
