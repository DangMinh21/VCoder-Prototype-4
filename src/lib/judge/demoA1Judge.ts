import { a1CriteriaDefinitions } from "@/content/a1ScoringGuide";
import type { A1CriterionId, CapstoneJudgeResult, DiagnosticSubmission, JudgeCriterion, JudgeResult } from "./types";

const normalize = (value: string) => value.toLowerCase();
const includesAny = (text: string, words: string[]) => words.some((word) => text.includes(word));

const quote = (value: string) => {
  const trimmed = value.trim().replace(/\s+/g, " ");
  if (!trimmed) return "";
  return trimmed.length > 150 ? `${trimmed.slice(0, 150)}...` : trimmed;
};

const countNumberedSteps = (text: string) =>
  text
    .split(/\n|;/)
    .filter((line) => /^\s*(\d+[\).]|-|•)/.test(line.trim()))
    .length;

const countCheckableBullets = (text: string) =>
  text
    .split(/\n|;/)
    .filter((line) => /^\s*(-|•|\d+[\).])/.test(line.trim()) && /\b(chạy|hiển thị|không|pass|test|đúng|lọc|lưu|kiểm|redirect|reload|edge)\b/i.test(line))
    .length;

const criterion = (id: A1CriterionId, met: boolean, evidenceQuote: string, note: string): JudgeCriterion => ({
  id,
  met,
  evidenceQuote: met ? evidenceQuote : "",
  note
});

const emptyCriteria = new Set<A1CriterionId>(a1CriteriaDefinitions.map((item) => item.id));

export function judgeA1DiagnosticDemo(input: DiagnosticSubmission): JudgeResult {
  const combined = normalize(Object.values(input).join("\n"));
  const scoped = normalize(`${input.taskUnderstanding}\n${input.scopedPrompt}`);
  const constraints = normalize(input.constraints);
  const context = normalize(input.contextNotes);
  const viva = normalize(input.vivaAnswer);

  const c1 =
    includesAny(scoped, ["file", "folder", "scope", "phạm vi", "thư mục", "chỉ sửa", "không sửa", "src/", "components/", "hàm"]) &&
    includesAny(scoped, ["limit", "giới hạn", "chỉ", "không", "off-limits", "không đụng"]);
  const c2Signals = ["library", "style", "off-limits", "không thêm", "typescript", "tailwind", "ràng buộc", "không đổi", "không dùng any"].filter(
    (word) => constraints.includes(word)
  ).length;
  const c2 = c2Signals >= 2;
  const c2a = includesAny(combined, ["lần trước", "turn trước", "output trước", "lỗi cụ thể", "regression", "thiếu validate"]);
  const c2b = includesAny(combined, ["@mention", "paste", "dán code", "file liên quan", "stack trace", "đoạn code", "context"]);
  const c3 = countNumberedSteps(input.planSteps) >= 3 && includesAny(normalize(input.planSteps), ["đọc", "plan", "kiểm", "test", "chạy"]);
  const c4 = countCheckableBullets(input.acceptanceCriteria) >= 2;
  const canonicalSections = ["tổng quan", "quy ước", "style", "off-limits", "lệnh", "scripts", "kiến trúc", "architecture", "commands", "constraints"];
  const c5 = includesAny(context, ["claude.md", "agents.md", "context file"]) && canonicalSections.filter((word) => context.includes(word)).length >= 4;
  const c6 = includesAny(combined, ["schema"]) && includesAny(combined, ["examples", "ví dụ"]) && includesAny(combined, ["context window", "cửa sổ context"]) && includesAny(combined, ["off-limits"]);
  const c7 =
    includesAny(combined, ["planner"]) &&
    includesAny(combined, ["coder"]) &&
    includesAny(combined, ["reviewer"]) &&
    includesAny(combined, ["handoff"]) &&
    includesAny(combined, ["meta-review", "meta prompt", "meta-prompt"]);
  const c8 = input.vivaAnswer.trim().length >= 70 && includesAny(viva, ["vì", "tradeoff", "rủi ro", "đánh đổi", "chọn", "giảm"]);

  const criteria: JudgeCriterion[] = [
    criterion("C1", c1, quote(input.scopedPrompt || input.taskUnderstanding), c1 ? "Có giới hạn phạm vi rõ." : "Chưa nêu rõ file/folder/hàm hoặc off-limits."),
    criterion("C2", c2, quote(input.constraints), c2 ? "Có constraints cụ thể." : "Cần constraints cụ thể, kiểm chứng được và đặt trước code."),
    criterion("C2a", c2a, quote(`${input.taskUnderstanding}\n${input.vivaAnswer}`), c2a ? "Có iterate dựa trên lỗi cụ thể." : "Chưa thấy iterate có chủ đích."),
    criterion("C2b", c2b, quote(`${input.taskUnderstanding}\n${input.contextNotes}`), c2b ? "Có cấp context cơ bản." : "Chưa thấy file/code/log context cụ thể."),
    criterion("C3", c3, quote(input.planSteps), c3 ? "Plan có bước và kiểm." : "Plan thiếu phân rã hoặc chưa rõ thứ tự trước code."),
    criterion("C4", c4, quote(input.acceptanceCriteria), c4 ? "Có AC kiểm được." : "AC còn mơ hồ hoặc chưa đủ case kiểm."),
    criterion("C5", c5, quote(input.contextNotes), c5 ? "Có context file với section chuẩn." : "Chưa chứng minh CLAUDE.md/agents.md đủ section cụ thể."),
    criterion("C6", c6, quote(input.contextNotes), c6 ? "Có context engineering nâng cao." : "Chưa có schema/examples/context-window đủ rõ."),
    criterion("C7", c7, quote(Object.values(input).join(" ")), c7 ? "Có workflow multi-agent." : "Chưa có planner/coder/reviewer/handoff/meta-review."),
    criterion("C8", c8, quote(input.vivaAnswer), c8 ? "Viva giải thích được tradeoff." : "Viva yếu hoặc trống.")
  ];

  for (const item of criteria) emptyCriteria.delete(item.id);

  const redFlags = [
    !c1 && { type: "scope_missing", note: "Prompt có nguy cơ khiến AI sửa ngoài phạm vi mong muốn." },
    !c2 && { type: "constraints_missing", note: "Thiếu ràng buộc trước code khiến output khó kiểm soát." },
    !c8 && { type: "viva_fail", note: "Learner chưa giải thích được lý do chọn hướng điều khiển AI." }
  ].filter(Boolean) as JudgeResult["redFlags"];

  return { axis: "A1", criteria, redFlags, confidence: 0.82 };
}

export function judgeA1CapstoneDemo(_nodeId: string, submission: string, requiredCriteria: A1CriterionId[]): CapstoneJudgeResult {
  const result = judgeA1DiagnosticDemo({
    taskUnderstanding: submission,
    scopedPrompt: submission,
    constraints: submission,
    planSteps: submission,
    acceptanceCriteria: submission,
    contextNotes: submission,
    vivaAnswer: submission
  });
  const required: A1CriterionId[] = requiredCriteria.length ? requiredCriteria : ["C8"];
  const metRequired = required.filter((id) => result.criteria.find((item) => item.id === id)?.met).length;
  const score = Math.round((metRequired / required.length) * 100);

  return {
    ...result,
    requiredCriteria: required,
    score,
    passed: score >= 80
  };
}
