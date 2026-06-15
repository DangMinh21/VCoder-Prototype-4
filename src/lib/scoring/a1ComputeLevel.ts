import { a1CriteriaDefinitions } from "@/content/a1ScoringGuide";
import type { A1CriterionId, A1Level, JudgeResult } from "@/lib/judge/types";

export const A1_LEVELS: A1Level[] = ["L0", "L1", "L2", "L3", "L4"];

export const A1_LEVEL_META: Record<A1Level, { name: string; index: number }> = {
  L0: { name: "AI-Curious", index: 0 },
  L1: { name: "Vibe Coder", index: 1 },
  L2: { name: "AI-Ready Engineer", index: 2 },
  L3: { name: "Context Engineer", index: 3 },
  L4: { name: "Agentic Engineer", index: 4 }
};

export type A1Profile = {
  axis: "A1";
  level: A1Level;
  levelName: string;
  levelIndex: number;
  graduationReached: boolean;
  readinessMessage: "Chưa đạt ngưỡng A1" | "Đạt ngưỡng A1 cho AI-Ready";
  criteria: JudgeResult["criteria"];
  evidenceQuotes: string[];
  redFlags: JudgeResult["redFlags"];
  quickWins: string[];
  sourceBadges: string[];
  updatedAt: string;
};

const QUICK_WIN_BY_CRITERION: Record<A1CriterionId, string> = {
  C1: "Viết scope trước prompt: file/folder nào được sửa và phần nào off-limits.",
  C2: "Thêm constraints đặt trước code: lib/style/off-limits hoặc command kiểm.",
  C2a: "Ghi rõ lỗi cụ thể của turn trước trước khi yêu cầu AI sửa turn sau.",
  C2b: "Cấp file, code hoặc stack trace liên quan thay vì để AI đoán.",
  C3: "Yêu cầu plan trước code, có bước đọc/phân tích và bước test.",
  C4: "Thêm AC kiểm được bằng hành vi, test, command hoặc edge case.",
  C5: "Tạo CLAUDE.md có ít nhất 4/5 section chuẩn và nội dung cụ thể cho repo.",
  C6: "Đóng gói schema, examples, off-limits zone và context-window rule.",
  C7: "Tách planner/coder/reviewer với handoff schema và review gate.",
  C8: "Chuẩn bị viva ngắn nêu lý do, rủi ro và tradeoff của direction."
};

const criterionMet = (result: JudgeResult, id: A1CriterionId) =>
  result.criteria.find((criterion) => criterion.id === id)?.met ?? false;

const downgrade = (level: A1Level): A1Level => {
  const index = Math.max(0, A1_LEVEL_META[level].index - 1);
  return A1_LEVELS[index];
};

export function normalizeJudgeResultEvidence(result: JudgeResult, devMode = process.env.NODE_ENV !== "production"): JudgeResult {
  if (!devMode) return result;

  let hadMissingEvidence = false;
  const criteria = result.criteria.map((criterion) => {
    if (!criterion.met || criterion.evidenceQuote.trim().length > 0) return criterion;
    hadMissingEvidence = true;
    return {
      ...criterion,
      met: false,
      note: `${criterion.note} Dev-mode evidence guard: met criteria without evidenceQuote are treated as not-met.`
    };
  });

  return {
    ...result,
    criteria,
    redFlags: hadMissingEvidence
      ? [
          ...result.redFlags,
          {
            type: "missing_evidence_quote",
            note: "At least one met criterion lacked an evidence quote and was demoted in dev mode."
          }
        ]
      : result.redFlags
  };
}

export function computeA1Level(rawResult: JudgeResult) {
  const result = normalizeJudgeResultEvidence(rawResult);
  const c1 = criterionMet(result, "C1");
  const c2 = criterionMet(result, "C2");
  const c2a = criterionMet(result, "C2a");
  const c2b = criterionMet(result, "C2b");
  const c3 = criterionMet(result, "C3");
  const c5 = criterionMet(result, "C5");
  const c6 = criterionMet(result, "C6");
  const c7 = criterionMet(result, "C7");
  const c8 = criterionMet(result, "C8");

  let level: A1Level = "L0";
  const hasL2 = c1 && c2 && c3 && c5;
  if (hasL2 && c6 && c7) level = "L4";
  else if (hasL2 && c6) level = "L3";
  else if (hasL2) level = "L2";
  else if (c2a || c2b || c1 || c2 || c3 || c5) level = "L1";
  else if (!c1 && !c2) level = "L0";

  const redFlags = [...result.redFlags];
  if (!c8 && A1_LEVEL_META[level].index > 0) {
    level = downgrade(level);
    if (!redFlags.some((flag) => flag.type === "viva_fail")) {
      redFlags.push({
        type: "viva_fail",
        note: "Artifact reaches a higher level, but viva is weak or empty; downgraded one level."
      });
    }
  }

  return {
    level,
    result: { ...result, redFlags },
    redFlags
  };
}

export function createA1Profile(result: JudgeResult, overrideLevel?: A1Level): A1Profile {
  const computed = computeA1Level(result);
  const level = overrideLevel ?? computed.level;
  const profileResult = computed.result;
  const quickWins = a1CriteriaDefinitions
    .filter((criterion) => !criterionMet(profileResult, criterion.id))
    .slice(0, 3)
    .map((criterion) => QUICK_WIN_BY_CRITERION[criterion.id]);

  return {
    axis: "A1",
    level,
    levelName: A1_LEVEL_META[level].name,
    levelIndex: A1_LEVEL_META[level].index,
    graduationReached: A1_LEVEL_META[level].index >= A1_LEVEL_META.L2.index,
    readinessMessage: A1_LEVEL_META[level].index >= A1_LEVEL_META.L2.index ? "Đạt ngưỡng A1 cho AI-Ready" : "Chưa đạt ngưỡng A1",
    criteria: profileResult.criteria,
    evidenceQuotes: profileResult.criteria.filter((criterion) => criterion.met).map((criterion) => criterion.evidenceQuote),
    redFlags: profileResult.redFlags,
    quickWins,
    sourceBadges: ["Source: A1_Scoring_Guide_C1-C5.md", "Source: A1_Track_Spec_VCoder.md"],
    updatedAt: new Date().toISOString()
  };
}

export function profileFromGatePass(level: A1Level, previous: A1Profile | null): A1Profile {
  const required: A1CriterionId[] =
    level === "L2" ? ["C1", "C2", "C3", "C4", "C5", "C8"] : level === "L3" ? ["C1", "C2", "C3", "C4", "C5", "C6", "C8"] : ["C8"];
  const criteria = a1CriteriaDefinitions.map((definition) => {
    const previousCriterion = previous?.criteria.find((criterion) => criterion.id === definition.id);
    const met = previousCriterion?.met || required.includes(definition.id);
    return {
      id: definition.id,
      met,
      evidenceQuote: previousCriterion?.met ? previousCriterion.evidenceQuote : met ? `Gate ${level} confirmed ${definition.label}.` : "",
      note: met ? "Đạt qua diagnostic hoặc gate exam." : "Cần bổ sung bằng chứng."
    };
  });

  return createA1Profile(
    {
      axis: "A1",
      confidence: 0.88,
      redFlags: previous?.redFlags.filter((flag) => flag.type !== "viva_fail") ?? [],
      criteria
    },
    level
  );
}
