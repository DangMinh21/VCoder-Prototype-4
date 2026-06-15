import type { RoadmapTrack } from "./types";

export const roadmapTracks: RoadmapTrack[] = [
  {
    id: "A1",
    name: "AI Direction",
    fullName: "AI Direction & Context Engineering",
    status: "Available",
    measuredBy: "Giao việc rõ, chia task, quản context, đặt ràng buộc trước khi agent code.",
    graduationThreshold: "≥ L2 (bắt buộc)",
    sourceDoc: "VCoder_Roadmap_5Truc.md",
    sourceSection: "1 · Bức tranh tổng — VCoder đo gì"
  },
  {
    id: "A2",
    name: "Output Evaluation",
    fullName: "AI Output Evaluation & Critical Review",
    status: "Coming soon",
    measuredBy: "Review diff, phát hiện lỗi logic, security bug và hallucination.",
    graduationThreshold: "≥ L2 (bắt buộc)",
    lockReason:
      "Track intentionally locked in vertical-1. A1 is being validated first; A2 will reuse the same engine, schema, capstone, gate exam and profile components.",
    sourceDoc: "VCoder_Roadmap_5Truc.md",
    sourceSection: "3.2 Trục A2 — AI Output Evaluation & Critical Review"
  },
  {
    id: "A3",
    name: "Recovery & Debug",
    fullName: "Recovery, Debug & Resilience",
    status: "Coming soon",
    measuredBy: "Khi agent sai: tìm nguyên nhân, giới hạn scope, rollback hoặc fix-forward có lý do.",
    graduationThreshold: "≥ L1",
    lockReason:
      "Track intentionally locked in vertical-1. A1 is being validated first; later tracks reuse the same tested learning and scoring skeleton.",
    sourceDoc: "VCoder_Roadmap_5Truc.md",
    sourceSection: "3.4 Trục A3 — Recovery, Debug & Resilience"
  },
  {
    id: "A4",
    name: "Engineering Foundations",
    fullName: "Engineering Foundations (Production-grade)",
    status: "Coming soon",
    measuredBy: "Test, Git hygiene, secret management and basic data-access checks.",
    graduationThreshold: "≥ L2 (bắt buộc)",
    lockReason:
      "Track intentionally locked in vertical-1. A1 is being validated first; A4 can later plug into the same profile and gate exam framework.",
    sourceDoc: "VCoder_Roadmap_5Truc.md",
    sourceSection: "3.3 Trục A4 — Engineering Foundations"
  },
  {
    id: "A5",
    name: "AI Product Architecture",
    fullName: "AI Product & System Architecture",
    status: "Coming soon",
    measuredBy: "Tool boundary, MCP, human approval and workflow agent design at system level.",
    graduationThreshold: "Đo, không gate",
    lockReason:
      "Track intentionally locked in vertical-1. A1 is being validated first; A5 remains measured but not a graduation gate in the full roadmap.",
    sourceDoc: "VCoder_Roadmap_5Truc.md",
    sourceSection: "3.5 Trục A5 — AI Product & System Architecture"
  }
];

export const lockedRoadmapTracks = roadmapTracks.filter((track) => track.status === "Coming soon");
