import { a1L2N1Lessons } from "./a1L2N1Lessons";
import { a1L2N2Lessons } from "./a1L2N2Lessons";
import type { A1LevelContent, A1Node, A1TrackLessonSummary, DetailedLesson } from "./types";

const sourceDoc = "A1_Track_Spec_VCoder.md" as const;

const summaryFromDetailed = (lesson: DetailedLesson): A1TrackLessonSummary => ({
  id: lesson.id,
  title: lesson.title.replace(`${lesson.id} — `, ""),
  objective: lesson.objective,
  minutes: lesson.durationMinutes,
  checkpoint: lesson.layers.checkpoint.passCondition,
  sourceDoc: lesson.sourceDoc,
  sourceSection: lesson.sourceSection
});

const roadmapLesson = (
  id: string,
  title: string,
  minutes: number,
  objective: string,
  checkpoint: string,
  sourceSection: string
): A1TrackLessonSummary => ({ id, title, minutes, objective, checkpoint, sourceDoc, sourceSection });

const node = (data: A1Node): A1Node => data;

export const a1Track: A1LevelContent[] = [
  {
    level: "L0",
    name: "AI-Curious",
    nodes: [
      node({
        id: "A1-L0-N1",
        title: "A1-L0-N1 — Prompt đầu tiên",
        level: "L0",
        outcome: "Prompt đơn, mô tả yêu cầu bằng lời và chạy ra code; biết báo lỗi cho AI sửa.",
        contentStatus: "roadmap",
        sourceDoc,
        sourceSection: "4.1 Level L0 — AI-Curious",
        lessons: [
          roadmapLesson("A1-L0-N1.1", "AI coding tools là gì — ChatGPT vs Cursor vs Claude Code", 10, "Chọn đúng tool theo tình huống.", "Quiz chọn tool cho 3 scenario.", "4.1 Level L0 — AI-Curious"),
          roadmapLesson("A1-L0-N1.2", "Prompt đầu tiên — mô tả yêu cầu bằng tiếng Việt", 12, "Viết prompt tối thiểu để AI sinh code chạy được.", "Code chạy ra kết quả đúng.", "4.1 Level L0 — AI-Curious"),
          roadmapLesson("A1-L0-N1.3", "Cấu trúc một prompt tối thiểu — việc gì, ngôn ngữ gì", 12, "Nêu task và ngôn ngữ trong prompt.", "3 prompt ra code chạy được.", "4.1 Level L0 — AI-Curious"),
          roadmapLesson("A1-L0-N1.4", "Khi code AI lỗi — cách báo lỗi cho AI", 12, "Đưa lỗi thực tế để AI sửa đúng vòng sau.", "AI sửa được, code chạy lại OK.", "4.1 Level L0 — AI-Curious"),
          roadmapLesson("A1-L0-N1.5", "Nhận ra giới hạn: vì sao prompt mơ hồ cho kết quả sai", 10, "Phân biệt prompt mơ hồ và prompt đủ rõ.", "Quiz chấm good/bad prompt.", "4.1 Level L0 — AI-Curious")
        ],
        capstone: {
          title: "Capstone A1-L0-N1",
          purpose: "Kiểm hành vi L0: mô tả yêu cầu rõ tối thiểu và chạy code AI sinh.",
          prompt: "Dùng AI sinh một script nhỏ, ví dụ đọc CSV và in tổng theo cột, chỉ bằng prompt mô tả.",
          requiredEvidence: ["Prompt log", "Code", "Screenshot hoặc output kết quả"],
          passCondition: "Code chạy đúng yêu cầu; chưa cần scoping repo.",
          requiredCriteria: ["C8"]
        }
      })
    ]
  },
  {
    level: "L1",
    name: "Vibe Coder",
    nodes: [
      node({
        id: "A1-L1-N1",
        title: "A1-L1-N1 — Iterate & cấp context",
        level: "L1",
        outcome: "Iterate nhiều prompt khi AI sai; cấp context cơ bản bằng @mention hoặc paste code; build prototype 3 feature.",
        contentStatus: "roadmap",
        sourceDoc,
        sourceSection: "4.2 Level L1 — Vibe Coder",
        lessons: [
          roadmapLesson("A1-L1-N1.1", "Multi-turn dialog — iterate khi AI chưa đúng", 15, "Sửa hướng AI qua nhiều turn có chủ đích.", "Feature hoàn chỉnh + log cho thấy iterate.", "4.2 Level L1 — Vibe Coder"),
          roadmapLesson("A1-L1-N1.2", "Cấp context — @mention file / paste code cũ", 12, "Cấp đủ context để AI sửa đúng.", "AI sửa đúng vì có đủ context.", "4.2 Level L1 — Vibe Coder"),
          roadmapLesson("A1-L1-N1.3", "Giải thích VẤN ĐỀ thay vì yêu cầu SOLUTION", 12, "Chuyển prompt từ ra lệnh sang mô tả vấn đề.", "Quiz viết lại 3 prompt.", "4.2 Level L1 — Vibe Coder"),
          roadmapLesson("A1-L1-N1.4", "Few-shot đơn giản — đưa ví dụ cho AI", 12, "Cho AI thấy format mong muốn qua ví dụ.", "AI ra output đúng format mẫu.", "4.2 Level L1 — Vibe Coder"),
          roadmapLesson("A1-L1-N1.5", "3 mode Cursor + Claude Code first session", 12, "Biết khi nào dùng từng mode.", "Screenshot 3 mode + case dùng.", "4.2 Level L1 — Vibe Coder"),
          roadmapLesson("A1-L1-N1.6", "Composer multi-file — cấp context nhiều file", 13, "Điều khiển AI sửa nhiều file không bỏ sót.", "4 file update đúng, không miss.", "4.2 Level L1 — Vibe Coder")
        ],
        capstone: {
          title: "Capstone A1-L1-N1",
          purpose: "Kiểm L1: iterate có chủ đích và cấp context cơ bản.",
          prompt: "Build prototype 3 feature như todo app thêm/xóa/lọc bằng AI qua nhiều turn.",
          requiredEvidence: ["Repo hoặc diff", "Prompt/dialog log", "Ghi chú context đã cấp"],
          passCondition: "3 feature chạy; log cho thấy C2a hoặc C2b.",
          requiredCriteria: ["C2a", "C2b"]
        }
      })
    ]
  },
  {
    level: "L2",
    name: "AI-Ready Engineer 🎓",
    nodes: [
      node({
        id: "A1-L2-N1",
        title: "A1-L2-N1 — Scoped & Plan-first",
        level: "L2",
        outcome: "Scoped prompt, ràng buộc, Plan Mode trước code và acceptance criteria.",
        contentStatus: "detailed",
        sourceDoc: "A1_L2_N1_Lessons.md",
        sourceSection: "Node A1-L2-N1 — Scoped & Plan-first",
        detailedLessonIds: a1L2N1Lessons.lessons.map((lesson) => lesson.id),
        lessons: a1L2N1Lessons.lessons.map(summaryFromDetailed),
        capstone: {
          title: "Capstone A1-L2-N1 — persist cart",
          purpose: "Chấm tổ hợp C1, C3 và C4 trên codebase có sẵn; C2 được củng cố.",
          prompt:
            "Repo vcoder-shop có sẵn module giỏ hàng. Thêm tính năng lưu giỏ hàng cho lần sau bằng AI coding, dùng Plan Mode + scoped prompt + ràng buộc + AC.",
          requiredEvidence: ["approved plan", "prompt log", "diff", "scope note", "acceptance criteria"],
          passCondition: "PASS khi C1, C3, C4 đều met và diff nằm trong scope khai báo; C2 không hard-fail nhưng được ghi chú.",
          requiredCriteria: ["C1", "C3", "C4"]
        }
      }),
      node({
        id: "A1-L2-N2",
        title: "A1-L2-N2 — CLAUDE.md & Context File",
        level: "L2",
        outcome: "CLAUDE.md chuẩn 5 section, cập nhật theo sprint và chứng minh context file cải thiện output.",
        contentStatus: "detailed",
        sourceDoc: "A1_L2_N2_Lessons.md",
        sourceSection: "Node A1-L2-N2 — CLAUDE.md & Context File",
        detailedLessonIds: a1L2N2Lessons.lessons.map((lesson) => lesson.id),
        lessons: a1L2N2Lessons.lessons.map(summaryFromDetailed),
        capstone: {
          title: "Capstone A1-L2-N2 — context file improves output",
          purpose: "Chấm C5 ở mức áp dụng: file đủ section và chứng minh cải thiện output AI thật.",
          prompt:
            "Viết CLAUDE.md hoàn chỉnh cho một repo, rồi chạy cùng một task có và không có context file để chứng minh output AI được cải thiện.",
          requiredEvidence: ["CLAUDE.md / context file", "prompt log without context file", "prompt log with context file", "comparison notes"],
          passCondition: "PASS khi C5a cấu trúc đủ và C5c cải thiện thực đều met; off-limits là chất lượng củng cố.",
          requiredCriteria: ["C5"]
        }
      })
    ]
  },
  {
    level: "L3",
    name: "Context Engineer",
    nodes: [
      node({
        id: "A1-L3-N1",
        title: "A1-L3-N1 — Context pack & SKILL files",
        level: "L3",
        outcome: "4 SKILL.md, context pack cho team, schema/examples, off-limits zone và quản context window.",
        contentStatus: "roadmap",
        sourceDoc,
        sourceSection: "4.4 Level L3 — Context Engineer",
        lessons: [
          roadmapLesson("A1-L3-N1.1", "SKILL.md là gì — đóng gói workflow lặp lại", 12, "Hiểu cách đóng gói workflow AI.", "Quiz 3 câu.", "4.4 Level L3 — Context Engineer"),
          roadmapLesson("A1-L3-N1.2", "Schema + examples trong context — few-shot có cấu trúc", 12, "Dùng schema và ví dụ để giữ output đúng format.", "AI follow đúng schema.", "4.4 Level L3 — Context Engineer"),
          roadmapLesson("A1-L3-N1.3", "Quản context window — cái gì giữ, cái gì cắt", 12, "Tối ưu context dài mà không mất chất lượng.", "Tối ưu 1 context dài.", "4.4 Level L3 — Context Engineer"),
          roadmapLesson("A1-L3-N1.4", "Off-limits zone & anchor reference app", 12, "Bảo vệ vùng cấm trong repo.", "AI tôn trọng vùng cấm trong test.", "4.4 Level L3 — Context Engineer"),
          roadmapLesson("A1-L3-N1.5", "Build 4 SKILL.md (test/security/refactor/migration)", 15, "Tạo skill reusable cho team.", "4 skill work end-to-end.", "4.4 Level L3 — Context Engineer"),
          roadmapLesson("A1-L3-N1.6", "Context pack — đóng gói full cho team onboard", 15, "Đóng gói context pack để teammate tự onboard.", "Teammate onboard thành công.", "4.4 Level L3 — Context Engineer")
        ],
        capstone: {
          title: "Capstone A1-L3-N1",
          purpose: "Chấm C6 advanced context engineering.",
          prompt: "Đóng gói context pack gồm CLAUDE.md, 4 SKILL.md, schema, examples, off-limits zone và quy tắc context window.",
          requiredEvidence: ["Context pack", "Log teammate dùng thử", "Schema and examples", "Context window notes"],
          passCondition: "Judge xác nhận C6 met; teammate dùng pack hoàn thành task nhỏ.",
          requiredCriteria: ["C6"]
        }
      })
    ]
  },
  {
    level: "L4",
    name: "Agentic Engineer",
    nodes: [
      node({
        id: "A1-L4-N1",
        title: "A1-L4-N1 — Multi-agent direction",
        level: "L4",
        outcome: "Workflow multi-agent có role, structured handoff, system prompt và meta-prompt review.",
        contentStatus: "roadmap",
        sourceDoc,
        sourceSection: "4.5 Level L4 — Agentic Engineer",
        lessons: [
          roadmapLesson("A1-L4-N1.1", "Vì sao multi-agent — chia direction theo role", 12, "Map task sang role agent phù hợp.", "Quiz map 3 task.", "4.5 Level L4 — Agentic Engineer"),
          roadmapLesson("A1-L4-N1.2", "System prompt cho từng role (planner/coder/reviewer)", 13, "Viết system prompt theo vai.", "3 system prompt phân vai rõ.", "4.5 Level L4 — Agentic Engineer"),
          roadmapLesson("A1-L4-N1.3", "Structured handoff — hợp đồng dữ liệu giữa agent", 12, "Định nghĩa schema handoff.", "Schema handoff.", "4.5 Level L4 — Agentic Engineer"),
          roadmapLesson("A1-L4-N1.4", "Meta-prompting — đánh giá output giữa các bước", 12, "Tạo review gate bắt lỗi.", "Review step bắt lỗi inject.", "4.5 Level L4 — Agentic Engineer"),
          roadmapLesson("A1-L4-N1.5", "Build workflow 3-agent end-to-end", 15, "Chạy workflow multi-agent đầy đủ.", "Workflow có review gate.", "4.5 Level L4 — Agentic Engineer"),
          roadmapLesson("A1-L4-N1.6", "Lặp lại cho team — đóng thành template", 12, "Đóng workflow thành template reusable.", "Template được team dùng lại.", "4.5 Level L4 — Agentic Engineer")
        ],
        capstone: {
          title: "Capstone A1-L4-N1",
          purpose: "Chấm C7 multi-agent direction.",
          prompt: "Thiết kế và chạy workflow multi-agent cho task thật với planner, coder, reviewer, handoff schema và meta-review gate.",
          requiredEvidence: ["Workflow doc", "System prompt từng role", "Structured handoff log", "Meta-review verdict"],
          passCondition: "Judge xác nhận C7 met; review gate chặn ít nhất một lỗi inject hoặc scope drift.",
          requiredCriteria: ["C7"]
        }
      })
    ]
  }
];

export function findLesson(lessonId: string) {
  for (const level of a1Track) {
    for (const node of level.nodes) {
      const lesson = node.lessons.find((item) => item.id === lessonId);
      if (!lesson) continue;
      const detailed =
        node.id === "A1-L2-N1"
          ? a1L2N1Lessons.lessons.find((item) => item.id === lessonId)
          : node.id === "A1-L2-N2"
            ? a1L2N2Lessons.lessons.find((item) => item.id === lessonId)
            : undefined;
      return { level, node, lesson, detailed };
    }
  }
  return null;
}

export function findNode(nodeId: string) {
  for (const level of a1Track) {
    const foundNode = level.nodes.find((item) => item.id === nodeId);
    if (foundNode) return { level, node: foundNode };
  }
  return null;
}
