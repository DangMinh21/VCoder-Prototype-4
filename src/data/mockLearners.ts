import type { A1Level } from "@/lib/judge/types";

export type MockLearner = {
  name: string;
  level: A1Level;
  progress: number;
  status: string;
  redFlag?: string;
};

export const mockLearners: MockLearner[] = [
  { name: "Minh Anh", level: "L3", progress: 72, status: "Đang đóng gói context pack" },
  { name: "Quang Huy", level: "L2", progress: 64, status: "Đã đạt ngưỡng AI-Ready" },
  { name: "Lan Chi", level: "L2", progress: 52, status: "Đang hoàn thành CLAUDE.md" },
  { name: "Hoàng Nam", level: "L1", progress: 35, status: "Kẹt ở L1 Gate", redFlag: "gate_stuck" },
  { name: "Gia Bảo", level: "L0", progress: 18, status: "Thiếu scope và constraints", redFlag: "below_l1" }
];
