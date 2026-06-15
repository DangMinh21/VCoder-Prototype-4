export type A1CriterionId = "C1" | "C2" | "C2a" | "C2b" | "C3" | "C4" | "C5" | "C6" | "C7" | "C8";

export type A1Level = "L0" | "L1" | "L2" | "L3" | "L4";

export type JudgeCriterion = {
  id: A1CriterionId;
  met: boolean;
  evidenceQuote: string;
  note: string;
};

export type JudgeRedFlag = {
  type: string;
  note: string;
};

export type JudgeResult = {
  axis: "A1";
  criteria: JudgeCriterion[];
  redFlags: JudgeRedFlag[];
  confidence: number;
};

export type DiagnosticSubmission = {
  taskUnderstanding: string;
  scopedPrompt: string;
  constraints: string;
  planSteps: string;
  acceptanceCriteria: string;
  contextNotes: string;
  vivaAnswer: string;
};

export type CapstoneJudgeResult = JudgeResult & {
  score: number;
  passed: boolean;
  requiredCriteria: A1CriterionId[];
};
