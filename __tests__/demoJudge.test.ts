import { describe, expect, it } from "vitest";
import { judgeA1DiagnosticDemo } from "@/lib/judge/demoA1Judge";

describe("judgeA1DiagnosticDemo", () => {
  it("returns criteria evidence instead of directly deciding the level", () => {
    const result = judgeA1DiagnosticDemo({
      taskUnderstanding: "Thêm filter vào todo app trong thư mục src/app, chỉ sửa component liên quan.",
      scopedPrompt: "Scope: chỉ sửa src/app/todos và không đổi API hiện có.",
      constraints: "Dùng TypeScript, giữ Tailwind style hiện tại, không thêm library, off-limits auth.",
      planSteps: "1. Đọc flow hiện tại\n2. Viết plan\n3. Sửa component\n4. Chạy test",
      acceptanceCriteria: "- Có filter All/Active/Done kiểm được\n- Không regression thêm/xóa todo",
      contextNotes: "CLAUDE.md có sections tổng quan dự án, quy ước & style, ràng buộc & off-limits, lệnh & scripts, ghi chú kiến trúc.",
      vivaAnswer: "Tôi chọn plan-first vì giảm rủi ro sửa quá scope và tradeoff là mất thêm vài phút trước khi code."
    });

    expect(result.axis).toBe("A1");
    expect(result.criteria.find((item) => item.id === "C1")?.met).toBe(true);
    expect(result.criteria.find((item) => item.id === "C2")?.met).toBe(true);
    expect(result.criteria.find((item) => item.id === "C8")?.met).toBe(true);
    expect(Object.keys(result)).not.toContain("level");
    expect(result.criteria.filter((item) => item.met).every((item) => item.evidenceQuote.length > 0)).toBe(true);
  });
});
