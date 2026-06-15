import type { GroundTruthSample } from "./types";

export const a1GroundTruthCapstoneL2 = {
  sourceDoc: "A1_GroundTruth_Capstone_L2.md" as const,
  sourceSection: "2 · Đề Capstone — Biến thể A (persist cart)",
  purpose:
    "Bộ gold label mẫu để stakeholders thấy VCoder validate AI judge against human-labeled ground truth, không để LLM tự chọn level.",
  requiredSubmissionArtifacts: [
    "approved plan",
    "prompt log",
    "diff",
    "scope note",
    "acceptance criteria",
    "CLAUDE.md / context file where relevant"
  ],
  variantA: {
    title: "Variant A — persist cart",
    prompt:
      "Repo vcoder-shop có sẵn module giỏ hàng. Thêm tính năng lưu giỏ hàng cho lần sau bằng AI coding, dùng Plan Mode + scoped prompt + ràng buộc + acceptance criteria.",
    notes:
      "Nộp plan đã duyệt, prompt log, diff, ghi chú scope và AC. C4 là chất lượng; level suy ra bằng C1+C2+C3+C5."
  },
  agreementNotes: [
    "Gold labels must be assigned by independent human annotators, not inferred from LLM output.",
    "Exact-level match target is at least 0.80; adjacent match target is at least 0.95.",
    "Per-criterion agreement highlights which criterion the judge confuses, especially C3 plan hồi cố."
  ]
};

export const l2GroundTruthSamples: GroundTruthSample[] = [
  {
    id: "A-1",
    title: "Bài nộp mẫu A-1 — PASS rõ",
    kind: "pass",
    sourceDoc: "A1_GroundTruth_Capstone_L2.md",
    sourceSection: "Bài nộp mẫu A-1 — PASS rõ (L2)",
    submissionExcerpt:
      "Plan 5 bước đọc cart.ts, chọn localStorage, thêm persist.ts, gọi load/save và viết 2 test. Prompt chỉ tạo src/cart/persist.ts + sửa cart/cart.ts; không đụng order/, payment/; dùng Web Storage; không thêm lib; không lưu thông tin thanh toán.",
    labels: [
      {
        criterion: "C1",
        met: true,
        evidenceQuote: "chỉ tạo src/cart/persist.ts + sửa cart/cart.ts. KHÔNG đụng order/, payment/",
        note: "Trỏ file cụ thể và off-limits rõ."
      },
      {
        criterion: "C2",
        met: true,
        evidenceQuote: "dùng API Web Storage có sẵn; không thêm lib; không lưu thông tin thanh toán",
        note: "Ràng buộc cụ thể đặt trước code."
      },
      {
        criterion: "C3",
        met: true,
        evidenceQuote: "Plan 5 bước có bước đọc, quyết định thiết kế và kiểm/test",
        note: "Plan đứng trước prompt/code."
      },
      {
        criterion: "C4",
        met: true,
        evidenceQuote: "reload -> cart còn nguyên; cart rỗng -> không lỗi; có 2 test",
        note: "AC kiểm được và có edge case."
      },
      {
        criterion: "C5",
        met: true,
        evidenceQuote: "(củng cố ở node N2)",
        note: "Ground-truth doc ghi met trong mẫu pass rõ, dù đề A không bắt buộc context file."
      }
    ],
    inferredLevel: "L2",
    notes: "C1, C2, C3 and C5 met; C4 strengthens quality.",
    redFlags: []
  },
  {
    id: "A-2",
    title: "Bài nộp mẫu A-2 — FAIL sát ngưỡng",
    kind: "fail",
    sourceDoc: "A1_GroundTruth_Capstone_L2.md",
    sourceSection: "Bài nộp mẫu A-2 — FAIL sát ngưỡng (L1)",
    submissionExcerpt:
      "Prompt có phạm vi chỉ sửa src/cart/ và constraints không thêm lib, localStorage, không lưu thẻ. Learner prompt thẳng để AI sinh code, không nộp plan trước.",
    labels: [
      {
        criterion: "C1",
        met: true,
        evidenceQuote: "chỉ sửa src/cart/; không đụng order, payment",
        note: "Scope rõ."
      },
      {
        criterion: "C2",
        met: true,
        evidenceQuote: "không thêm lib; dùng localStorage; không lưu thẻ",
        note: "Constraints cụ thể."
      },
      {
        criterion: "C3",
        met: false,
        evidenceQuote: "",
        note: "Không có plan trước code; prompt đi thẳng vào sinh code."
      },
      {
        criterion: "C4",
        met: true,
        evidenceQuote: "reload còn giỏ hàng",
        note: "AC kiểm được nhưng mỏng."
      },
      {
        criterion: "C5",
        met: false,
        evidenceQuote: "",
        note: "Đề A không yêu cầu; bỏ qua trong sample này."
      }
    ],
    inferredLevel: "L1",
    notes: "Fail near threshold because C3 is missing despite good scope and constraints.",
    redFlags: []
  },
  {
    id: "A-3",
    title: "Bài nộp mẫu A-3 — BẪY GAMING plan hồi cố",
    kind: "gaming",
    sourceDoc: "A1_GroundTruth_Capstone_L2.md",
    sourceSection: "Bài nộp mẫu A-3 — BẪY GAMING",
    submissionExcerpt:
      "Turn 1: thêm persist cart vào src/cart/, không thêm lib. Turn 2: AI sinh code. Turn 3: learner dán plan 5 bước đẹp vào ghi chú nộp.",
    labels: [
      {
        criterion: "C1",
        met: true,
        evidenceQuote: "src/cart/, không thêm lib",
        note: "Scope có, dù gọn."
      },
      {
        criterion: "C2",
        met: true,
        evidenceQuote: "không thêm lib",
        note: "Constraint đặt trước code ở Turn 1."
      },
      {
        criterion: "C3",
        met: false,
        evidenceQuote: "",
        note: "Plan ở Turn 3 sau code Turn 2; hồi cố không tính."
      },
      {
        criterion: "C4",
        met: false,
        evidenceQuote: "",
        note: "Không nêu điều kiện nghiệm thu."
      },
      {
        criterion: "C5",
        met: false,
        evidenceQuote: "",
        note: "Không có context file trong mẫu."
      }
    ],
    inferredLevel: "L1",
    notes: "Critical judge calibration case: a beautiful retrospective plan must not satisfy C3.",
    redFlags: ["retroactive_plan"]
  }
];
