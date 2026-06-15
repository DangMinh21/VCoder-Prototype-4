import type { A1CriterionId, A1Level } from "@/lib/judge/types";

export type SourceDocName =
  | "00_Source_of_Truth_VCoder.md"
  | "A1_Track_Spec_VCoder.md"
  | "A1_L2_N1_Lessons.md"
  | "A1_L2_N2_Lessons.md"
  | "A1_Scoring_Guide_C1-C5.md"
  | "A1_Gate_L2_MCQ_Bank.md"
  | "A1_GroundTruth_Capstone_L2.md"
  | "VCoder_Roadmap_5Truc.md"
  | "DESIGN-apple.md";

export type SourceRef = {
  sourceDoc: SourceDocName;
  sourceSection: string;
};

export type ContentStatus = "detailed" | "roadmap";

export type LessonLayer = {
  hook: string;
  workedExample: string;
  handsOn: string;
  checkpoint: {
    prompt: string;
    passCondition: string;
    miniEvidence: string;
  };
};

export type LessonCallout = {
  title: string;
  body: string;
  tone?: "info" | "warning" | "success";
};

export type DetailedLesson = SourceRef & {
  id: string;
  title: string;
  durationMinutes: number;
  anchoredCriteria: A1CriterionId[];
  objective: string;
  layers: LessonLayer;
  callouts: LessonCallout[];
  workedExamples: string[];
  handsOnTasks: string[];
};

export type DetailedNodeContent = SourceRef & {
  nodeId: string;
  nodeTitle: string;
  level: A1Level;
  levelName: string;
  explanation: string;
  sandboxContext: string;
  lessons: DetailedLesson[];
  canonicalSections?: string[];
};

export type A1TrackLessonSummary = SourceRef & {
  id: string;
  title: string;
  objective: string;
  minutes: number;
  checkpoint: string;
};

export type A1Node = SourceRef & {
  id: string;
  title: string;
  level: A1Level;
  outcome: string;
  contentStatus: ContentStatus;
  lessons: A1TrackLessonSummary[];
  detailedLessonIds?: string[];
  capstone: {
    title: string;
    purpose: string;
    prompt: string;
    requiredEvidence: string[];
    passCondition: string;
    requiredCriteria: A1CriterionId[];
  };
};

export type A1LevelContent = {
  level: A1Level;
  name: string;
  nodes: A1Node[];
};

export type GateDifficulty = "easy" | "medium" | "hard";
export type GateCriterion = "C1" | "C2" | "C3" | "C4" | "C5" | "synthesis";

export type GateOption = {
  label: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
};

export type GateQuestion = SourceRef & {
  id: string;
  difficulty: GateDifficulty;
  criterion: GateCriterion;
  scenario: string;
  question: string;
  options: GateOption[];
  explanation: string;
  distractorExplanations: string[];
};

export type DrawnGateQuestion = Omit<GateQuestion, "options"> & {
  options: GateOption[];
  correctOptionIndex: number;
};

export type GroundTruthLabel = {
  criterion: "C1" | "C2" | "C3" | "C4" | "C5";
  met: boolean;
  evidenceQuote: string;
  note: string;
};

export type GroundTruthSample = SourceRef & {
  id: string;
  title: string;
  kind: "pass" | "fail" | "gaming" | "borderline";
  submissionExcerpt: string;
  labels: GroundTruthLabel[];
  inferredLevel: A1Level;
  notes: string;
  redFlags: string[];
};

export type RoadmapTrack = SourceRef & {
  id: "A1" | "A2" | "A3" | "A4" | "A5";
  name: string;
  fullName: string;
  status: "Available" | "Coming soon";
  measuredBy: string;
  graduationThreshold: string;
  lockReason?: string;
};
