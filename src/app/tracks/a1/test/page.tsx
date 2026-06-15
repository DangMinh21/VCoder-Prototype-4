"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { setPendingDiagnostic } from "@/lib/progressStore";
import type { DiagnosticSubmission } from "@/lib/judge/types";

const fieldMeta: Array<{ key: keyof DiagnosticSubmission; label: string; placeholder: string; rows: number }> = [
  {
    key: "taskUnderstanding",
    label: "Task understanding",
    placeholder: "Ví dụ: Thêm filter cho todo app, chỉ tác động vào màn danh sách và giữ API hiện tại.",
    rows: 3
  },
  {
    key: "scopedPrompt",
    label: "Scoped prompt",
    placeholder: "Scope: chỉ sửa src/app/todos và components/TodoList.tsx; không thay đổi auth hoặc schema database.",
    rows: 4
  },
  {
    key: "constraints",
    label: "Constraints",
    placeholder: "Dùng TypeScript, giữ Tailwind style hiện tại, không thêm library, off-limits auth và migration.",
    rows: 4
  },
  {
    key: "planSteps",
    label: "Plan steps",
    placeholder: "1. Đọc flow hiện tại\n2. Đề xuất plan\n3. Chờ duyệt\n4. Sửa component\n5. Chạy test",
    rows: 5
  },
  {
    key: "acceptanceCriteria",
    label: "Acceptance criteria",
    placeholder: "- Filter All/Active/Done hiển thị đúng\n- Thêm/xóa todo không regression\n- npm test pass",
    rows: 4
  },
  {
    key: "contextNotes",
    label: "Context file / CLAUDE.md notes",
    placeholder: "CLAUDE.md có sections: architecture, commands, constraints, off-limits, acceptance criteria.",
    rows: 4
  },
  {
    key: "vivaAnswer",
    label: "Viva answer: Vì sao bạn chọn cách điều khiển AI như vậy?",
    placeholder: "Tôi chọn plan-first vì task có rủi ro sửa ngoài scope; tradeoff là mất thêm vài phút nhưng giảm regression.",
    rows: 4
  }
];

const emptySubmission: DiagnosticSubmission = {
  taskUnderstanding: "",
  scopedPrompt: "",
  constraints: "",
  planSteps: "",
  acceptanceCriteria: "",
  contextNotes: "",
  vivaAnswer: ""
};

export default function A1DiagnosticPage() {
  const router = useRouter();
  const [submission, setSubmission] = useState<DiagnosticSubmission>(emptySubmission);

  const update = (key: keyof DiagnosticSubmission, value: string) => {
    setSubmission((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        eyebrow="A1 Diagnostic Test"
        title="Đo năng lực điều khiển AI"
        description="Diagnostic A1 dùng P1 MCQ mô phỏng, P4 Prompt/Plan và P5 Mini-viva. Kết quả sẽ được judge thành criteria và map level bằng luật cứng."
      />

      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          setPendingDiagnostic(submission);
          router.push("/tracks/a1/judging");
        }}
      >
        <section className="rounded-lg border border-line bg-white p-5">
          <h2 className="text-lg font-bold">P1 A1 MCQ: basic prompting/context</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              "Prompt tốt có task, context và output mong muốn.",
              "Context file giúp AI giữ direction qua nhiều turn.",
              "Plan-first phù hợp khi task có nhiều file hoặc rủi ro regression."
            ].map((copy) => (
              <label key={copy} className="flex gap-3 rounded-lg border border-line bg-panel p-3 text-sm">
                <input type="checkbox" defaultChecked className="mt-1" />
                <span>{copy}</span>
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-line bg-white p-5">
          <h2 className="text-lg font-bold">P4 Prompt/Plan + P5 Mini-viva</h2>
          <div className="mt-4 grid gap-4">
            {fieldMeta.map((field) => (
              <label key={field.key} className="grid gap-2">
                <span className="text-sm font-semibold text-ink">{field.label}</span>
                <textarea
                  required={field.key !== "contextNotes"}
                  rows={field.rows}
                  value={submission[field.key]}
                  onChange={(event) => update(field.key, event.target.value)}
                  placeholder={field.placeholder}
                  className="focus-ring rounded-lg border border-line bg-white p-3 text-sm leading-6"
                />
              </label>
            ))}
          </div>
        </section>

        <div className="flex justify-end">
          <button type="submit" className="focus-ring inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-bold text-white">
            <Send size={18} />
            Submit diagnostic
          </button>
        </div>
      </form>
    </div>
  );
}
