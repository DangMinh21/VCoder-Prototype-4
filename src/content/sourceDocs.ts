import type { SourceDocName } from "./types";

export type RequiredSourceDoc = {
  name: SourceDocName;
  path: string;
  exists: boolean;
  usedBy: string[];
};

export const requiredSourceDocs: RequiredSourceDoc[] = [
  {
    name: "00_Source_of_Truth_VCoder.md",
    path: "docs/00_Source_of_Truth_VCoder.md",
    exists: true,
    usedBy: ["Landing", "A1 Profile", "Learning Path", "Docs audit"]
  },
  {
    name: "A1_Track_Spec_VCoder.md",
    path: "docs/A1_Track_Spec_VCoder.md",
    exists: true,
    usedBy: ["A1 track map", "Roadmap-level nodes", "Profile source badges"]
  },
  {
    name: "A1_L2_N1_Lessons.md",
    path: "docs/A1_L2_N1_Lessons.md",
    exists: true,
    usedBy: ["L2-N1 lesson pages", "Learning Path", "Node capstone"]
  },
  {
    name: "A1_L2_N2_Lessons.md",
    path: "docs/A1_L2_N2_Lessons.md",
    exists: true,
    usedBy: ["L2-N2 lesson pages", "CLAUDE.md canonical section UI", "Node capstone"]
  },
  {
    name: "A1_Scoring_Guide_C1-C5.md",
    path: "docs/A1_Scoring_Guide_C1-C5.md",
    exists: true,
    usedBy: ["Scoring rules", "Judge criteria", "Profile checklist"]
  },
  {
    name: "A1_Gate_L2_MCQ_Bank.md",
    path: "docs/A1_Gate_L2_MCQ_Bank.md",
    exists: true,
    usedBy: ["L2 Gate Exam", "Exam draw tests"]
  },
  {
    name: "A1_GroundTruth_Capstone_L2.md",
    path: "docs/A1_GroundTruth_Capstone_L2.md",
    exists: true,
    usedBy: ["L2 Capstone", "Gold-label mentor view"]
  },
  {
    name: "VCoder_Roadmap_5Truc.md",
    path: "docs/VCoder_Roadmap_5Truc.md",
    exists: true,
    usedBy: ["Landing track cards", "Locked A2-A5 details"]
  },
  {
    name: "DESIGN-apple.md",
    path: "docs/DESIGN-apple.md",
    exists: true,
    usedBy: ["Global visual tokens", "Docs audit"]
  }
];

export const contentCoverage = [
  { label: "Track spec loaded", doc: "A1_Track_Spec_VCoder.md" },
  { label: "L2-N1 lessons loaded", doc: "A1_L2_N1_Lessons.md" },
  { label: "L2-N2 lessons loaded", doc: "A1_L2_N2_Lessons.md" },
  { label: "Scoring guide loaded", doc: "A1_Scoring_Guide_C1-C5.md" },
  { label: "MCQ bank loaded", doc: "A1_Gate_L2_MCQ_Bank.md" },
  { label: "Ground-truth loaded", doc: "A1_GroundTruth_Capstone_L2.md" },
  { label: "Roadmap loaded", doc: "VCoder_Roadmap_5Truc.md" },
  { label: "Design tokens loaded", doc: "DESIGN-apple.md" }
] as const;
