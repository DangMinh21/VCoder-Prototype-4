import { describe, expect, it } from "vitest";
import { computeA1Level, createA1Profile, normalizeJudgeResultEvidence } from "@/lib/scoring/a1ComputeLevel";
import type { A1CriterionId, JudgeResult } from "@/lib/judge/types";

const allCriteria: A1CriterionId[] = ["C1", "C2", "C2a", "C2b", "C3", "C4", "C5", "C6", "C7", "C8"];

const resultWith = (met: A1CriterionId[], overrides: Partial<JudgeResult> = {}): JudgeResult => ({
  axis: "A1",
  confidence: 0.9,
  redFlags: [],
  criteria: allCriteria.map((id) => ({
    id,
    met: met.includes(id),
    evidenceQuote: met.includes(id) ? `${id} evidence quote` : "",
    note: met.includes(id) ? "Met" : "Not met"
  })),
  ...overrides
});

describe("computeA1Level", () => {
  it("uses C1+C2+C3+C5 as the hard L2 threshold while C4 is quality-only", () => {
    expect(computeA1Level(resultWith(["C1", "C2", "C3", "C5", "C8"])).level).toBe("L2");
    expect(computeA1Level(resultWith(["C1", "C2", "C3", "C4", "C8"])).level).toBe("L1");
  });

  it("uses C2a or C2b as positive L1 signals", () => {
    expect(computeA1Level(resultWith(["C2a", "C8"])).level).toBe("L1");
    expect(computeA1Level(resultWith(["C2b", "C8"])).level).toBe("L1");
    expect(computeA1Level(resultWith(["C8"])).level).toBe("L0");
  });

  it("downgrades one level when viva cross-check fails and adds viva_fail", () => {
    const computed = computeA1Level(resultWith(["C1", "C2", "C3", "C5", "C6"]));

    expect(computed.level).toBe("L2");
    expect(computed.redFlags.some((flag) => flag.type === "viva_fail")).toBe(true);
  });

  it("treats met criteria without evidence quotes as not-met in dev mode", () => {
    const raw = resultWith(["C1", "C2", "C3", "C5", "C8"]);
    raw.criteria.find((criterion) => criterion.id === "C5")!.evidenceQuote = "";

    const normalized = normalizeJudgeResultEvidence(raw, true);
    expect(normalized.criteria.find((criterion) => criterion.id === "C5")?.met).toBe(false);
    expect(computeA1Level(normalized).level).toBe("L1");
  });

  it("creates single-axis profile with source badges and quick wins", () => {
    const profile = createA1Profile(resultWith(["C1", "C2a", "C8"]));

    expect(profile.axis).toBe("A1");
    expect(profile.sourceBadges).toContain("Source: A1_Scoring_Guide_C1-C5.md");
    expect(profile.sourceBadges).toContain("Source: A1_Track_Spec_VCoder.md");
    expect(profile.quickWins.length).toBeGreaterThan(0);
  });
});
