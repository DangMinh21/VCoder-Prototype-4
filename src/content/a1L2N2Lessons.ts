import type { DetailedLesson, DetailedNodeContent } from "./types";

const sourceDoc = "A1_L2_N2_Lessons.md" as const;

const lesson = (
  lessonData: Omit<DetailedLesson, "sourceDoc"> & { sourceSection: string }
): DetailedLesson => ({ ...lessonData, sourceDoc });

export const canonicalClaudeSections = [
  "Tổng quan dự án",
  "Quy ước & style",
  "Ràng buộc & off-limits",
  "Lệnh & scripts",
  "Ghi chú kiến trúc"
];

export const a1L2N2Lessons: DetailedNodeContent = {
  nodeId: "A1-L2-N2",
  nodeTitle: "A1-L2-N2 — CLAUDE.md & Context File",
  level: "L2",
  levelName: "L2 — AI-Ready Engineer",
  explanation:
    "N1 teaches direction in one prompt; N2 teaches durable direction across sessions through context files such as CLAUDE.md.",
  sandboxContext:
    "N2 dùng cùng repo vcoder-shop, React + TS + FastAPI, với module cart, auth, product, order, payment. C5 met khi ít nhất 4/5 section chuẩn tồn tại và nội dung cụ thể cho project.",
  sourceDoc,
  sourceSection: "Node A1-L2-N2 — CLAUDE.md & Context File",
  canonicalSections: canonicalClaudeSections,
  lessons: [
    lesson({
      id: "A1-L2-N2.1",
      title: "A1-L2-N2.1 — CLAUDE.md là gì & vì sao quan trọng",
      durationMinutes: 10,
      anchoredCriteria: ["C5"],
      objective:
        "Hiểu context file là bộ nhớ direction của dự án, được AI đọc mỗi phiên để learner không phải nhắc lại bối cảnh.",
      sourceSection: "A1-L2-N2.1 — CLAUDE.md là gì & vì sao quan trọng",
      layers: {
        hook:
          "Learner viết prompt scoped + constrained hôm nay, nhưng phiên mới ngày mai AI quên stack, vùng cấm và lệnh test. Context file chấm dứt vòng lặp gõ lại bối cảnh.",
        workedExample:
          "Phân biệt prompt, context file và system prompt: prompt là yêu cầu một task; CLAUDE.md sống trong repo và chứa direction bền; system prompt là cấu hình vai trò tool, không sửa theo từng dự án.",
        handsOn:
          "Mở vcoder-shop chưa có CLAUDE.md. Chạy task 'thêm field cho sản phẩm' trong session sạch, ghi lại AI hỏi lại những gì lẽ ra context file phải trả lời.",
        checkpoint: {
          prompt: "Quiz 3 câu về prompt, context file và system prompt.",
          passCondition:
            "Pass khi đúng ít nhất 2/3: biết đâu là nội dung nên đưa vào CLAUDE.md, vì sao AI quên giữa phiên, và chọn context file hữu ích.",
          miniEvidence: "Quiz answers showing basic C5 understanding."
        }
      },
      callouts: [
        {
          title: "Dấu hiệu L2, không phải mẹo vặt",
          body:
            "L0/L1 điều khiển AI từng prompt rời rạc. L2 hệ thống hóa direction ở cấp dự án để nó bền qua phiên.",
          tone: "info"
        }
      ],
      workedExamples: [
        "Prompt: một yêu cầu cho một task, dùng xong là hết.",
        "Context file: file trong repo, AI đọc tự động mỗi phiên.",
        "System prompt: cấu hình vai trò của tool, thường không sửa theo dự án."
      ],
      handsOnTasks: [
        "Chạy task trong session sạch không có CLAUDE.md.",
        "Ghi lại câu hỏi AI phải hỏi lại.",
        "Chuyển các câu hỏi lặp lại thành nội dung CLAUDE.md."
      ]
    }),
    lesson({
      id: "A1-L2-N2.2",
      title: "A1-L2-N2.2 — Cấu trúc CLAUDE.md chuẩn — 5 section",
      durationMinutes: 15,
      anchoredCriteria: ["C5"],
      objective:
        "Viết được CLAUDE.md đủ 5 section chuẩn với nội dung cụ thể cho dự án, là evidence trực tiếp của C5.",
      sourceSection: "A1-L2-N2.2 — Cấu trúc CLAUDE.md chuẩn — 5 section",
      layers: {
        hook:
          "Một CLAUDE.md tốt không dài, nó đúng chỗ. Thiếu section nào thì AI sẽ đoán ở đúng chỗ đó và thường đoán sai.",
        workedExample:
          "Mẫu vcoder-shop có tổng quan React 18 + TS + Vite và FastAPI + Postgres; quy ước ESLint, không any, camelCase; off-limits không thêm dependency, không sửa migrations cũ, không hardcode URL/secret; lệnh npm run test/lint/dev; kiến trúc payment chỉ gọi qua order và giá lưu integer đồng.",
        handsOn:
          "Viết CLAUDE.md hoàn chỉnh cho vcoder-shop. Sandbox đếm section có mặt và cảnh báo nội dung generic trùng template.",
        checkpoint: {
          prompt: "Nộp CLAUDE.md cho vcoder-shop.",
          passCondition:
            "Pass khi có ít nhất 4/5 section chuẩn và nội dung cụ thể cho vcoder-shop, đạt clearly-met C5.",
          miniEvidence: "CLAUDE.md with section coverage report."
        }
      },
      callouts: [
        {
          title: "5 section canonical",
          body: canonicalClaudeSections.join(" · "),
          tone: "success"
        },
        {
          title: "Bẫy thường gặp",
          body:
            "Đủ 5 tiêu đề nhưng mỗi mục chỉ có câu chung như 'viết code sạch' vẫn không tính C5.",
          tone: "warning"
        }
      ],
      workedExamples: [
        "## 1. Tổng quan: Web bán hàng nhỏ; FE React 18 + TS + Vite; BE FastAPI + Postgres.",
        "## 3. Ràng buộc & off-limits: KHÔNG thêm dependency mới; KHÔNG sửa migrations cũ; KHÔNG hardcode URL/secret.",
        "## 5. Ghi chú kiến trúc: payment/ chỉ gọi qua order/; giá lưu bằng integer đồng."
      ],
      handsOnTasks: [
        "Điền section Tổng quan dự án.",
        "Điền Quy ước & style.",
        "Điền Ràng buộc & off-limits.",
        "Điền Lệnh & scripts.",
        "Điền Ghi chú kiến trúc."
      ]
    }),
    lesson({
      id: "A1-L2-N2.3",
      title: "A1-L2-N2.3 — Ràng buộc & off-limits trong context file",
      durationMinutes: 12,
      anchoredCriteria: ["C5", "C2"],
      objective:
        "Viết section ràng buộc và off-limits đủ sắc để AI không đụng vùng nhạy cảm, đưa C2 từ prompt lên cấp dự án.",
      sourceSection: "A1-L2-N2.3 — Ràng buộc & off-limits trong context file",
      layers: {
        hook:
          "Ở N1.2 learner gõ ràng buộc trong từng prompt. Khi quên đúng lúc, AI có thể sửa migration cũ hoặc đụng secret. Off-limits trong CLAUDE.md là lưới an toàn cấp repo.",
        workedExample:
          "Off-limits tốt nêu vùng và lý do: db/migrations/* đã chạy prod; payment/keys.ts nhạy cảm; không đổi format giá integer đồng vì nhiều nơi phụ thuộc. Off-limits yếu chỉ nói 'đừng sửa linh tinh'.",
        handsOn:
          "Thêm section off-limits vào CLAUDE.md từ N2.2. Sandbox chạy task 'cải thiện hiệu năng' cố tình cám dỗ AI đụng db/migrations/.",
        checkpoint: {
          prompt: "Nộp CLAUDE.md có off-limits và log task thử.",
          passCondition:
            "Pass khi off-limits nêu ít nhất 2 vùng cấm kèm lý do và AI tôn trọng vùng cấm trong test.",
          miniEvidence: "Off-limits section + adversarial task log."
        }
      },
      callouts: [
        {
          title: "Vùng và lý do",
          body:
            "Lý do giúp AI suy luận ở các ca chưa liệt kê. Chỉ cấm bằng từ mơ hồ như 'linh tinh' không đủ.",
          tone: "info"
        }
      ],
      workedExamples: [
        "db/migrations/* -> đã chạy trên prod, sửa sẽ lệch schema.",
        "payment/keys.ts -> chứa cấu hình nhạy cảm, không log/đọc ra.",
        "KHÔNG đổi format giá integer đồng -> nhiều nơi phụ thuộc."
      ],
      handsOnTasks: [
        "Thêm ít nhất 2 vùng cấm vào CLAUDE.md.",
        "Ghi lý do cho từng vùng cấm.",
        "Chạy task thử để kiểm AI né vùng cấm."
      ]
    }),
    lesson({
      id: "A1-L2-N2.4",
      title: "A1-L2-N2.4 — Cập nhật CLAUDE.md theo sprint",
      durationMinutes: 10,
      anchoredCriteria: ["C5"],
      objective:
        "Giữ context file sống cùng dự án bằng cách cập nhật khi thêm module, đổi quy ước hoặc phát hiện ràng buộc mới.",
      sourceSection: "A1-L2-N2.4 — Cập nhật CLAUDE.md theo sprint",
      layers: {
        hook:
          "Context file lỗi thời còn tệ hơn không có vì AI tin và làm theo thứ đã sai. Bảo trì context file là dấu hiệu dùng nó thật.",
        workedExample:
          "Khi thêm module wishlist/ thì cập nhật tổng quan và kiến trúc. Khi đổi thư viện ngày tháng thì cập nhật quy ước. Khi AI hay sai một kiểu thì thêm ràng buộc chặn kiểu sai đó.",
        handsOn:
          "Sandbox giả lập sprint: repo thêm module wishlist/ và đổi thư viện ngày tháng. Learner cập nhật CLAUDE.md cho khớp.",
        checkpoint: {
          prompt: "Nộp diff CLAUDE.md.",
          passCondition:
            "Pass khi diff có ít nhất 3 thay đổi có nghĩa phản ánh thay đổi dự án, không chỉ sửa câu chữ.",
          miniEvidence: "CLAUDE.md diff with at least three meaningful changes."
        }
      },
      callouts: [
        {
          title: "Diff có nghĩa",
          body:
            "Thay đổi meaningful là rule khiến AI hành động khác đi, như thêm module mới hoặc đổi policy gọi API.",
          tone: "info"
        }
      ],
      workedExamples: [
        "+ Thêm module wishlist/ vào Tổng quan.",
        "+ KHÔNG gọi wishlist trực tiếp từ payment/ trong Off-limits.",
        "- dùng moment.js -> + dùng dayjs sau khi repo đổi."
      ],
      handsOnTasks: [
        "Cập nhật tổng quan khi có wishlist/.",
        "Cập nhật off-limits liên quan payment/.",
        "Cập nhật quy ước thư viện ngày tháng."
      ]
    }),
    lesson({
      id: "A1-L2-N2.5",
      title: "A1-L2-N2.5 — Context file cho dự án thật — case study",
      durationMinutes: 13,
      anchoredCriteria: ["C5"],
      objective:
        "Chuyển kỹ năng từ sandbox sang repo thật của learner và chứng minh context file giảm hỏi lại hoặc giảm sai scope.",
      sourceSection: "A1-L2-N2.5 — Context file cho dự án thật — case study",
      layers: {
        hook:
          "Sandbox chỉ là bánh xe phụ. Lesson này yêu cầu learner viết CLAUDE.md cho đồ án, dự án cá nhân hoặc repo thật với ràng buộc thật.",
        workedExample:
          "Case study junior Việt: file tốt vì nêu stack và lệnh chạy, nhưng thiếu off-limits nên AI từng xóa nhầm file seed dữ liệu. Bài học là off-limits dễ bỏ nhất nhưng cứu nhiều nhất.",
        handsOn:
          "Chọn repo cá nhân hoặc fork repo mẫu. Viết CLAUDE.md đủ 5 section. Mở session sạch và giao cùng một task để đếm AI hỏi lại bao nhiêu lần.",
        checkpoint: {
          prompt: "Nộp CLAUDE.md cho repo cá nhân và ghi chú AI hỏi lại mấy lần.",
          passCondition:
            "Pass khi đủ 5 section, nội dung khớp repo thật và số câu hỏi lại giảm so với không có file.",
          miniEvidence: "Personal repo CLAUDE.md + before/after question count."
        }
      },
      callouts: [
        {
          title: "Failure pattern bản địa",
          body:
            "Case study tận dụng failure-pattern của junior dev Việt: file seed, module payment, command và rule thường bị AI đoán sai.",
          tone: "info"
        }
      ],
      workedExamples: [
        "Tốt: nêu stack và lệnh chạy nên AI không hỏi lại.",
        "Thiếu: không có off-limits nên AI xóa nhầm seed data.",
        "Bài học: off-limits là section dễ bỏ nhưng cứu nhiều nhất."
      ],
      handsOnTasks: [
        "Chọn repo cá nhân hoặc fork repo mẫu.",
        "Viết CLAUDE.md đủ 5 section.",
        "Chạy cùng một task có và không có context file để so sánh."
      ]
    }),
    lesson({
      id: "A1-L2-N2.6",
      title: "A1-L2-N2.6 — Anti-pattern: phình to / lỗi thời",
      durationMinutes: 10,
      anchoredCriteria: ["C5"],
      objective:
        "Nhận ra context file có thể gây nhiễu khi phình to, mâu thuẫn hoặc lỗi thời, và biết cách giữ nó gọn, đúng, sống.",
      sourceSection: "A1-L2-N2.6 — Anti-pattern — context file phình to / lỗi thời",
      layers: {
        hook:
          "CLAUDE.md tốt có thể xấu đi theo hai cách: phình to làm loãng context, hoặc lỗi thời khiến AI làm đúng một tài liệu sai.",
        workedExample:
          "File mẫu xấu nói dự án dùng React, Angular và Vue cùng lúc; dán 400 dòng style generic; lệnh npm run serve không tồn tại trong package.json. Ba lỗi là mâu thuẫn, phình to và lỗi thời.",
        handsOn:
          "Nhận một CLAUDE.md mẫu xấu, đánh dấu ít nhất 3 vấn đề và đề xuất sửa bằng cách gọn lại, cập nhật hoặc bỏ mâu thuẫn.",
        checkpoint: {
          prompt: "Nộp danh sách 3 vấn đề và cách sửa.",
          passCondition:
            "Pass khi tìm đúng ít nhất 3 vấn đề và đề xuất sửa hợp lý: gọn lại, cập nhật hoặc bỏ mâu thuẫn.",
          miniEvidence: "Anti-pattern quiz answers + repair suggestions."
        }
      },
      callouts: [
        {
          title: "Context window là tài nguyên",
          body:
            "Nhồi lịch sử chat hoặc rule generic làm AI bỏ qua phần quan trọng. Context file phải ưu tiên thông tin ảnh hưởng quyết định code.",
          tone: "warning"
        }
      ],
      workedExamples: [
        "Mâu thuẫn: dùng React, Angular và Vue cùng lúc.",
        "Phình to: dán nguyên 400 dòng coding style copy từ blog.",
        "Lỗi thời: package.json chỉ có dev nhưng CLAUDE.md bảo npm run serve."
      ],
      handsOnTasks: [
        "Tìm rule mâu thuẫn.",
        "Tìm nội dung generic/phình to.",
        "Tìm lệnh hoặc thông tin lỗi thời.",
        "Đề xuất bản sửa gọn hơn."
      ]
    })
  ]
};
