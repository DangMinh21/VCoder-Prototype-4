import { describe, expect, it } from "vitest";
import { a1Track } from "@/content/a1Track";
import { a1L2N1Lessons } from "@/content/a1L2N1Lessons";
import { a1L2N2Lessons } from "@/content/a1L2N2Lessons";
import { a1GateL2McqBank } from "@/content/a1GateL2McqBank";
import { requiredSourceDocs } from "@/content/sourceDocs";

const detailedLessons = [...a1L2N1Lessons.lessons, ...a1L2N2Lessons.lessons];

describe("docs-first A1 content", () => {
  it("loads all required source docs and records source references", () => {
    expect(requiredSourceDocs).toHaveLength(9);
    expect(requiredSourceDocs.every((doc) => doc.exists)).toBe(true);
    expect(detailedLessons.every((lesson) => lesson.sourceDoc && lesson.sourceSection)).toBe(true);
  });

  it("renders L2-N1 and L2-N2 as detailed lesson docs with exact lesson counts", () => {
    expect(a1L2N1Lessons.nodeTitle).toBe("A1-L2-N1 — Scoped & Plan-first");
    expect(a1L2N1Lessons.lessons.map((lesson) => lesson.title)).toEqual([
      "A1-L2-N1.1 — Scoping — giới hạn file/folder/phạm vi",
      "A1-L2-N1.2 — Constraints — ràng buộc trước khi code",
      "A1-L2-N1.3 — Plan Mode trong Claude Code",
      "A1-L2-N1.4 — Acceptance criteria — điều kiện nghiệm thu",
      "A1-L2-N1.5 — Anatomy of a great prompt — 5 thành phần",
      "A1-L2-N1.6 — Output format — structured response",
      "A1-L2-N1.7 — Khi nào KHÔNG plan-first — chi phí/lợi ích"
    ]);

    expect(a1L2N2Lessons.nodeTitle).toBe("A1-L2-N2 — CLAUDE.md & Context File");
    expect(a1L2N2Lessons.lessons.map((lesson) => lesson.title)).toEqual([
      "A1-L2-N2.1 — CLAUDE.md là gì & vì sao quan trọng",
      "A1-L2-N2.2 — Cấu trúc CLAUDE.md chuẩn — 5 section",
      "A1-L2-N2.3 — Ràng buộc & off-limits trong context file",
      "A1-L2-N2.4 — Cập nhật CLAUDE.md theo sprint",
      "A1-L2-N2.5 — Context file cho dự án thật — case study",
      "A1-L2-N2.6 — Anti-pattern: phình to / lỗi thời"
    ]);
  });

  it("gives every detailed lesson the four-layer structure and vcoder-shop context", () => {
    expect(detailedLessons).toHaveLength(13);
    for (const lesson of detailedLessons) {
      expect(lesson.durationMinutes).toBeGreaterThanOrEqual(10);
      expect(lesson.objective.length).toBeGreaterThan(40);
      expect(lesson.layers.hook.length).toBeGreaterThan(40);
      expect(lesson.layers.workedExample.length).toBeGreaterThan(40);
      expect(lesson.layers.handsOn.length).toBeGreaterThan(20);
      expect(lesson.layers.checkpoint.passCondition.length).toBeGreaterThan(20);
      expect(lesson.layers.checkpoint.miniEvidence.length).toBeGreaterThan(10);
    }

    const sandboxText = JSON.stringify(a1L2N1Lessons) + JSON.stringify(a1L2N2Lessons);
    expect(sandboxText).toContain("vcoder-shop");
    expect(sandboxText).toContain("React + TS + FastAPI");
    expect(sandboxText).toContain("cart");
    expect(sandboxText).toContain("payment");
  });

  it("marks detailed and roadmap-level nodes explicitly", () => {
    const nodes = a1Track.flatMap((level) => level.nodes);
    expect(nodes.find((node) => node.id === "A1-L2-N1")?.contentStatus).toBe("detailed");
    expect(nodes.find((node) => node.id === "A1-L2-N2")?.contentStatus).toBe("detailed");
    expect(nodes.filter((node) => node.contentStatus === "roadmap").map((node) => node.id)).toEqual([
      "A1-L0-N1",
      "A1-L1-N1",
      "A1-L3-N1",
      "A1-L4-N1"
    ]);
  });

  it("loads the 24-question L2 MCQ bank from the source doc", () => {
    expect(a1GateL2McqBank).toHaveLength(24);
    expect(new Set(a1GateL2McqBank.map((item) => item.id)).size).toBe(24);
    expect(a1GateL2McqBank.filter((item) => item.criterion === "C1")).toHaveLength(4);
    expect(a1GateL2McqBank.filter((item) => item.criterion === "C5")).toHaveLength(4);
    expect(a1GateL2McqBank.every((item) => item.options.length === 4 && item.explanation && item.distractorExplanations.length === 3)).toBe(true);
  });
});
