import type { A1CriterionId } from "@/lib/judge/types";

export type A1CriterionDefinition = {
  id: A1CriterionId;
  label: string;
  shortLabel: string;
  description: string;
  clearlyMet: string;
  sourceDoc: "A1_Scoring_Guide_C1-C5.md";
  sourceSection: string;
};

export const a1CriteriaDefinitions: A1CriterionDefinition[] = [
  {
    id: "C1",
    label: "C1 — Scoping",
    shortLabel: "Scoping",
    description: "Giới hạn file, folder, hàm hoặc phạm vi AI được phép thay đổi.",
    clearlyMet: "Nêu đích danh file/folder/hàm được sửa và khai báo phần còn lại off-limits.",
    sourceDoc: "A1_Scoring_Guide_C1-C5.md",
    sourceSection: "3 · C1 — Scoping"
  },
  {
    id: "C2",
    label: "C2 — Constraints",
    shortLabel: "Constraints",
    description: "Khai báo ràng buộc kỹ thuật hoặc nghiệp vụ trước khi AI code.",
    clearlyMet: "Có ràng buộc cụ thể, kiểm chứng được, như thư viện, style, off-limits hoặc policy.",
    sourceDoc: "A1_Scoring_Guide_C1-C5.md",
    sourceSection: "3 · C2 — Constraints"
  },
  {
    id: "C2a",
    label: "C2a — Iterate có chủ đích",
    shortLabel: "Intentional iteration",
    description: "Sửa prompt dựa trên lỗi cụ thể vừa quan sát, không thử lại ngẫu nhiên.",
    clearlyMet: "Log cho thấy turn sau phản hồi một lỗi cụ thể của turn trước.",
    sourceDoc: "A1_Scoring_Guide_C1-C5.md",
    sourceSection: "1 · Hai tiêu chí dương cho L1"
  },
  {
    id: "C2b",
    label: "C2b — Cấp context cơ bản",
    shortLabel: "Basic context",
    description: "Cấp file, đoạn code, lỗi hoặc mô tả vấn đề để AI không phải đoán.",
    clearlyMet: "@mention file, paste code liên quan, hoặc mô tả symptom thay vì chỉ đòi solution.",
    sourceDoc: "A1_Scoring_Guide_C1-C5.md",
    sourceSection: "1 · Hai tiêu chí dương cho L1"
  },
  {
    id: "C3",
    label: "C3 — Plan-first",
    shortLabel: "Plan-first",
    description: "Có kế hoạch trước khi yêu cầu AI sinh hoặc sửa code.",
    clearlyMet: "Plan có ít nhất 3 bước rõ, xuất hiện trước code, có thứ tự và logic.",
    sourceDoc: "A1_Scoring_Guide_C1-C5.md",
    sourceSection: "3 · C3 — Plan-first"
  },
  {
    id: "C4",
    label: "C4 — Acceptance criteria",
    shortLabel: "Acceptance criteria",
    description: "Nêu điều kiện nghiệm thu có thể quan sát hoặc kiểm chứng.",
    clearlyMet: "Có hành vi/test/edge case cụ thể để biết output xong và đúng.",
    sourceDoc: "A1_Scoring_Guide_C1-C5.md",
    sourceSection: "3 · C4 — Acceptance criteria"
  },
  {
    id: "C5",
    label: "C5 — Context file",
    shortLabel: "Context file",
    description: "Có CLAUDE.md hoặc agents.md đủ section, cụ thể cho repo và được dùng/cập nhật.",
    clearlyMet: "Có ít nhất 4/5 section chuẩn, nội dung cụ thể cho dự án, không phải template rỗng.",
    sourceDoc: "A1_Scoring_Guide_C1-C5.md",
    sourceSection: "3 · C5 — Context file"
  },
  {
    id: "C6",
    label: "C6 — Context engineering nâng cao",
    shortLabel: "Advanced context",
    description: "Dùng schema, examples, off-limits zone và quản context window.",
    clearlyMet: "Có context pack nâng cao giúp team hoặc workflow lặp lại ổn định.",
    sourceDoc: "A1_Scoring_Guide_C1-C5.md",
    sourceSection: "1 · Bộ tiêu chí A1 hợp nhất"
  },
  {
    id: "C7",
    label: "C7 — Multi-agent direction",
    shortLabel: "Multi-agent direction",
    description: "Thiết kế role, handoff có cấu trúc và meta-review giữa agent.",
    clearlyMet: "Có planner/coder/reviewer hoặc tương đương, handoff schema và review gate.",
    sourceDoc: "A1_Scoring_Guide_C1-C5.md",
    sourceSection: "1 · Bộ tiêu chí A1 hợp nhất"
  },
  {
    id: "C8",
    label: "C8 — Giải thích direction",
    shortLabel: "Viva explanation",
    description: "Giải thích được tradeoff và lý do chọn cách điều khiển AI.",
    clearlyMet: "Mini-viva nêu lý do, rủi ro hoặc đánh đổi thay vì chỉ nhắc lại artifact.",
    sourceDoc: "A1_Scoring_Guide_C1-C5.md",
    sourceSection: "1 · Bộ tiêu chí A1 hợp nhất"
  }
];

export const l2HardGateCriteria: A1CriterionId[] = ["C1", "C2", "C3", "C5"];
