import type { CapstoneVariantId, OutputFormatType } from "@/lib/a1L2N1/checkers";

export type LessonSectionKind = "why" | "theory" | "worked-example" | "faded-example" | "lab" | "quiz" | "reading";

export type LessonSection = {
  id: string;
  title: string;
  body: string;
  kind?: LessonSectionKind;
  instructorOnly?: boolean;
};

export type QuizQuestion = {
  id: string;
  question: string;
  choices: string[];
  answer: string;
  explanation: string;
};

export type LabType =
  | "scoping"
  | "constraints"
  | "plan-first"
  | "acceptance-criteria"
  | "prompt-anatomy"
  | "output-format"
  | "plan-decision";

export type Lesson = {
  id: string;
  title: string;
  durationMinutes: number;
  criteria: string[];
  outcome: string;
  sections: LessonSection[];
  quiz: QuizQuestion[];
  labType: LabType;
};

export type PlanDecisionTask = {
  id: string;
  task: string;
  expected: "PLAN" | "NO-PLAN";
};

export type OutputFormatTask = {
  id: OutputFormatType;
  title: string;
  prompt: string;
};

export type CapstoneVariant = {
  id: CapstoneVariantId;
  title: string;
  prompt: string;
  expectedScope: string;
  offLimits: string[];
  constraints: string[];
  acceptanceCriteria: string[];
};

export type CapstoneConfig = {
  title: string;
  passRule: string;
  variants: CapstoneVariant[];
};

export type NodeContent = {
  nodeId: string;
  title: string;
  level: string;
  repo: string;
  description: string;
  criteria: string[];
  lessons: Lesson[];
  capstone: CapstoneConfig;
};
