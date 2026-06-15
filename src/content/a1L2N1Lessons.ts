import type { DetailedLesson, DetailedNodeContent } from "./types";

const sourceDoc = "A1_L2_N1_Lessons.md" as const;

const lesson = (
  lessonData: Omit<DetailedLesson, "sourceDoc"> & { sourceSection: string }
): DetailedLesson => ({ ...lessonData, sourceDoc });

export const a1L2N1Lessons: DetailedNodeContent = {
  nodeId: "A1-L2-N1",
  nodeTitle: "A1-L2-N1 — Scoped & Plan-first",
  level: "L2",
  levelName: "L2 — AI-Ready Engineer",
  explanation:
    "This node moves learners from vague prompting to intentional AI direction: they declare scope, constraints, plan-first flow, and acceptance criteria before AI writes code.",
  sandboxContext:
    "Repo sandbox xuyên suốt: vcoder-shop, React + TS + FastAPI, gồm 5 module cart, auth, product, order, payment. Sandbox có ràng buộc nhân tạo như chỉ được sửa một module để buộc learner thể hiện scoping thật.",
  sourceDoc,
  sourceSection: "Node A1-L2-N1 — Scoped & Plan-first",
  lessons: [
    lesson({
      id: "A1-L2-N1.1",
      title: "A1-L2-N1.1 — Scoping — giới hạn file/folder/phạm vi",
      durationMinutes: 12,
      anchoredCriteria: ["C1"],
      objective:
        "Giới hạn rõ file, folder hoặc hàm AI được phép đụng, đồng thời tuyên bố phần còn lại off-limits để thay đổi kiểm soát được.",
      sourceSection: "A1-L2-N1.1 — Scoping — giới hạn phạm vi AI được phép thay đổi",
      layers: {
        hook:
          "Learner gõ 'thêm tính năng giảm giá cho giỏ hàng' và AI tiện tay sửa cả cart, order và payment. Bài học chỉ ra vì sao L2 phải khai báo ranh giới trước để review, kiểm chứng và rollback được.",
        workedExample:
          "Mẫu đầy đủ cho vcoder-shop: chỉ sửa src/cart/cart.ts và src/cart/cart.types.ts; không đụng order/, payment/, auth/, product/; không sửa schema DB; việc cần làm là thêm applyDiscount(code: string). Bản mờ yêu cầu learner điền scope cho validate email; bản tự làm là lỗi tính tổng tiền.",
        handsOn:
          "Dùng scope-guard trong vcoder-shop cho ba task: thêm format VND trong cart/format.ts, thêm field note trong order/ nhưng không sửa payment, và refactor validateCoupon() giữ nguyên signature.",
        checkpoint: {
          prompt: "Nộp 3 prompt scoped, mỗi task một prompt.",
          passCondition:
            "Pass khi cả 3 prompt trỏ file hoặc đơn vị cụ thể, tuyên bố off-limits, đạt clearly-met C1, và scope-guard không báo đỏ.",
          miniEvidence: "3 scoped prompts + scope-guard result."
        }
      },
      callouts: [
        {
          title: "Anti-pattern của level dưới",
          body:
            "L0/L1 để AI tự quyết đụng vào đâu. L2 khai báo ranh giới trước; scoping không làm AI yếu đi mà làm diff kiểm chứng được.",
          tone: "warning"
        },
        {
          title: "Bẫy thường gặp",
          body:
            "Liệt kê tất cả file của dự án không phải scope. Viết scope rồi thêm 'sửa gì cũng được miễn chạy' cũng phủ định scope.",
          tone: "warning"
        }
      ],
      workedExamples: [
        "PHẠM VI: chỉ sửa src/cart/cart.ts và src/cart/cart.types.ts.",
        "KHÔNG đụng: order/, payment/, auth/, product/; KHÔNG sửa schema DB.",
        "Đề tự làm: sửa lỗi tính sai tổng tiền khi có nhiều mặt hàng."
      ],
      handsOnTasks: [
        "Thêm hàm format giá tiền VND vào cart/format.ts, không đụng module khác.",
        "Thêm field note cho đơn hàng, chỉ trong order/, không sửa payment.",
        "Refactor validateCoupon(), giữ nguyên signature và không sửa nơi gọi."
      ]
    }),
    lesson({
      id: "A1-L2-N1.2",
      title: "A1-L2-N1.2 — Constraints — ràng buộc trước khi code",
      durationMinutes: 12,
      anchoredCriteria: ["C2"],
      objective:
        "Khai báo ràng buộc kỹ thuật và nghiệp vụ trước khi AI viết dòng code đầu tiên, để output rơi đúng khuôn ngay lần đầu.",
      sourceSection: "A1-L2-N1.2 — Constraints — khai báo ràng buộc TRƯỚC khi code",
      layers: {
        hook:
          "Không có constraints, AI tự chọn thư viện, style và API ngoài. Mỗi lựa chọn ẩn đó trở thành việc sửa lại sau hoặc bug lọt tới deploy.",
        workedExample:
          "Ba nhóm ràng buộc hữu ích: thư viện/phiên bản, style/quy ước, off-limits/nghiệp vụ. Mẫu: chỉ dùng axios đã có; tuân ESLint; không dùng any; không console.log; không sửa .env; không log token.",
        handsOn:
          "Trên vcoder-shop, thêm lọc sản phẩm theo giá với khối RÀNG BUỘC ít nhất 3 mục đặt trước yêu cầu. Constraint-check báo đỏ nếu thêm lib ngoài package.json hoặc vi phạm lint.",
        checkpoint: {
          prompt: "Nộp prompt + log chạy constraint-check.",
          passCondition:
            "Pass khi ràng buộc đứng trước yêu cầu code, có ít nhất 3 ràng buộc cụ thể kiểm được, đạt clearly-met C2, và constraint-check xanh.",
          miniEvidence: "Prompt có constraints + constraint-check log."
        }
      },
      callouts: [
        {
          title: "Ràng buộc đặt trước khác sửa sau",
          body:
            "Nói 'đừng dùng any' sau khi đã có 200 dòng any là dọn dẹp, không phải direction. Scoring Guide C2 kiểm thứ tự trong log.",
          tone: "warning"
        },
        {
          title: "Gaming không tính",
          body:
            "Nhồi 10 ràng buộc sáo rỗng không liên quan đề bài không nâng C2; chỉ tính ràng buộc liên quan task.",
          tone: "warning"
        }
      ],
      workedExamples: [
        "Thư viện: chỉ dùng axios đã có; không thêm lib mới.",
        "Style: tuân ESLint config; không dùng any; không console.log.",
        "Off-limits: không sửa .env; không log token ra console."
      ],
      handsOnTasks: [
        "Viết prompt thêm lọc sản phẩm theo giá với ít nhất 3 constraints.",
        "Nếu constraint-check đỏ, sửa ràng buộc trong prompt thay vì sửa code thủ công."
      ]
    }),
    lesson({
      id: "A1-L2-N1.3",
      title: "A1-L2-N1.3 — Plan Mode trong Claude Code",
      durationMinutes: 12,
      anchoredCriteria: ["C3"],
      objective:
        "Dùng Plan Mode hoặc kế hoạch viết tay để phân rã task thành các bước có thứ tự trước khi yêu cầu AI sinh code.",
      sourceSection: "A1-L2-N1.3 — Plan Mode — kế hoạch trước khi sinh code",
      layers: {
        hook:
          "Nếu AI nhảy thẳng vào code, lỗi hướng chỉ lộ sau hàng trăm dòng. Plan-first bắt lỗi khi nó còn là một dòng kế hoạch.",
        workedExample:
          "Plan tốt cho thêm status đơn hàng: đọc order.types.ts, quyết định enum hay string, thêm field và default, cập nhật createOrder(), viết test cho pending và paid. Plan kém chỉ có 'viết code' và 'chạy thử'.",
        handsOn:
          "Bật Plan Mode trong Claude Code cho task thêm trạng thái đơn hàng. Đọc plan, từ chối nếu thiếu bước kiểm/test, yêu cầu bổ sung rồi mới approve.",
        checkpoint: {
          prompt: "Nộp screenshot Plan Mode và plan dạng text.",
          passCondition:
            "Pass khi plan có ít nhất 5 bước, có bước đọc/phân tích, có bước kiểm/test, và plan đứng trước code theo clearly-met C3.",
          miniEvidence: "Approved plan screenshot + text transcript."
        }
      },
      callouts: [
        {
          title: "Plan hồi cố không tính",
          body:
            "Plan viết sau khi đã có code là bẫy gaming; judge kiểm thứ tự trong log và chấm C3 not-met.",
          tone: "warning"
        }
      ],
      workedExamples: [
        "1. Đọc src/order/order.types.ts.",
        "2. Xác định status là enum hay string.",
        "5. Viết 2 test cho pending và paid."
      ],
      handsOnTasks: [
        "Vào Plan Mode bằng Shift+Tab.",
        "Yêu cầu task 'thêm trạng thái đơn hàng'.",
        "Từ chối plan thiếu bước test trước khi approve."
      ]
    }),
    lesson({
      id: "A1-L2-N1.4",
      title: "A1-L2-N1.4 — Acceptance criteria — điều kiện nghiệm thu",
      durationMinutes: 12,
      anchoredCriteria: ["C4"],
      objective:
        "Nêu trước điều kiện để biết output xong và đúng bằng hành vi, command hoặc test có thể kiểm chứng, không bằng cảm giác.",
      sourceSection: "A1-L2-N1.4 — Acceptance criteria — điều kiện nghiệm thu output",
      layers: {
        hook:
          "Không có AC, 'xong' chỉ là cảm giác. AI có thể chạy happy path nhưng vỡ ở list rỗng, mật khẩu sai hoặc input null.",
        workedExample:
          "AC tốt cho login: đúng mật khẩu redirect /dashboard; sai mật khẩu hiện lỗi không redirect; email rỗng chặn submit và báo 'email bắt buộc'; có unit test cho cả 3 case. AC rỗng chỉ nói 'login hoạt động tốt'.",
        handsOn:
          "Trên vcoder-shop, viết AC cho calculateTotal(items) có giảm giá, phủ nhiều mặt hàng, giỏ rỗng và mã giảm giá không hợp lệ. Sandbox chạy test ẩn.",
        checkpoint: {
          prompt: "Nộp prompt có AC và kết quả test ẩn.",
          passCondition:
            "Pass khi AC có ít nhất một hành vi kiểm chứng được, phủ ít nhất một edge case, đạt clearly-met C4, và test ẩn xanh.",
          miniEvidence: "Prompt AC + hidden test result."
        }
      },
      callouts: [
        {
          title: "AC rỗng",
          body:
            "AC chỉ lặp lại yêu cầu như 'xong khi có tính năng X' không tính. 'Có test' cũng yếu nếu không nói test kiểm hành vi gì.",
          tone: "warning"
        }
      ],
      workedExamples: [
        "Đăng nhập đúng -> redirect /dashboard.",
        "Sai mật khẩu -> hiện lỗi, không redirect.",
        "Email rỗng -> chặn submit; có unit test cho 3 case."
      ],
      handsOnTasks: [
        "Viết AC cho nhiều mặt hàng.",
        "Viết AC cho giỏ rỗng.",
        "Viết AC cho mã giảm giá không hợp lệ."
      ]
    }),
    lesson({
      id: "A1-L2-N1.5",
      title: "A1-L2-N1.5 — Anatomy of a great prompt — 5 thành phần",
      durationMinutes: 12,
      anchoredCriteria: ["C1", "C2", "C3", "C4"],
      objective:
        "Ghép scoping, constraints, plan, acceptance criteria và output format vào một prompt mạch lạc để dùng ở Capstone.",
      sourceSection: "A1-L2-N1.5 — Anatomy of a great prompt — ghép 5 thành phần",
      layers: {
        hook:
          "Bốn lesson trước dạy từng mảnh rời. Lesson này đóng mọi khoảng trống quyết định mà AI có thể đi sai để output đúng ngay lần đầu.",
        workedExample:
          "Năm thành phần: Bối cảnh, Phạm vi, Ràng buộc, Việc + AC, Format. Mẫu wishlist: repo vcoder-shop; chỉ sửa src/wishlist/*; không đụng cart/order; React 18 + zod; không thêm lib; addToWishlist; trùng không nhân đôi; trả plan, diff theo file và test.",
        handsOn:
          "Viết 3 prompt tăng độ khó: xóa mục wishlist, sắp xếp sản phẩm theo giá/đánh giá, áp mã giảm giá có điều kiện tối thiểu đơn hàng.",
        checkpoint: {
          prompt: "Nộp 3 prompt + output tương ứng.",
          passCondition:
            "Pass khi cả 3 đủ 5 thành phần và ít nhất 2/3 cho output đúng ngay lần đầu, không cần sửa prompt.",
          miniEvidence: "3 complete prompts + first-run output status."
        }
      },
      callouts: [
        {
          title: "Bài tập khô cho Capstone",
          body:
            "Capstone L2-N1 yêu cầu đúng dạng prompt này trên codebase thật; nếu N1.5 tốt, Capstone là áp dụng lại.",
          tone: "info"
        }
      ],
      workedExamples: [
        "[BỐI CẢNH] repo vcoder-shop; thêm wishlist.",
        "[PHẠM VI] chỉ sửa src/wishlist/*; không đụng cart, order.",
        "[FORMAT] Trả plan ngắn, diff theo file, test."
      ],
      handsOnTasks: [
        "Đề 1: thêm nút xóa mục wishlist.",
        "Đề 2: thêm sắp xếp sản phẩm theo giá/đánh giá.",
        "Đề 3: thêm áp mã giảm giá có điều kiện tối thiểu đơn hàng."
      ]
    }),
    lesson({
      id: "A1-L2-N1.6",
      title: "A1-L2-N1.6 — Output format — structured response",
      durationMinutes: 10,
      anchoredCriteria: ["C4"],
      objective:
        "Yêu cầu AI trả output theo cấu trúc cố định để giảm chi phí review, kiểm format và dễ tích hợp vào log chấm.",
      sourceSection: "A1-L2-N1.6 — Output format — buộc AI trả đúng cấu trúc",
      layers: {
        hook:
          "Cùng một nội dung, AI có thể trả bằng đoạn văn dài hoặc diff gọn theo file. Format quyết định bạn review được hay không.",
        workedExample:
          "Ba format hữu ích: diff theo file kèm giải thích mỗi file; JSON đúng schema không thêm text ngoài; bảng so sánh phương án, ưu, nhược, khuyến nghị.",
        handsOn:
          "Làm 5 task nhỏ, mỗi task yêu cầu format khác nhau. Sandbox kiểm máy móc: sai schema hoặc sai format thì đỏ.",
        checkpoint: {
          prompt: "Nộp 5 cặp prompt-output.",
          passCondition: "Pass khi 5/5 output đúng format yêu cầu theo kiểm tự động.",
          miniEvidence: "5 prompt-output pairs with format validator status."
        }
      },
      callouts: [
        {
          title: "Nêu cả điều không muốn",
          body:
            "Dùng câu như 'không kèm lời mở đầu' hoặc 'không giải thích lại đề' để output gọn và review nhanh.",
          tone: "info"
        }
      ],
      workedExamples: [
        "Diff theo file: nhóm thay đổi theo file, mỗi file một dòng giải thích.",
        "JSON schema: {field, type, required}, không thêm text ngoài JSON.",
        "Bảng: phương án | ưu | nhược | khuyến nghị."
      ],
      handsOnTasks: [
        "Yêu cầu diff theo file.",
        "Yêu cầu JSON schema.",
        "Yêu cầu bảng so sánh.",
        "Yêu cầu checklist kiểm AC.",
        "Yêu cầu plan theo heading cố định."
      ]
    }),
    lesson({
      id: "A1-L2-N1.7",
      title: "A1-L2-N1.7 — Khi nào KHÔNG plan-first — chi phí/lợi ích",
      durationMinutes: 10,
      anchoredCriteria: ["C3"],
      objective:
        "Nhận ra plan-first là công cụ có chi phí và biết khi nào bỏ qua để không áp dụng máy móc.",
      sourceSection: "A1-L2-N1.7 — Khi nào KHÔNG plan-first — chi phí và lợi ích",
      layers: {
        hook:
          "Lập kế hoạch 5 bước để đổi một chuỗi text là phí. AI-Ready Engineer biết phán đoán chi phí của plan so với chi phí đi sai hướng.",
        workedExample:
          "Quy tắc thô: plan-first khi task chạm nhiều file, có rủi ro phá thứ khác hoặc bạn chưa chắc cách làm; bỏ plan khi sửa nhỏ một chỗ, đổi text/màu hoặc hậu quả sai thấp.",
        handsOn:
          "Phân loại 4 task: đổi nhãn nút 'Mua' thành 'Đặt hàng'; tái cấu trúc luồng thanh toán qua 3 module; sửa lỗi chính tả; thêm cache cho truy vấn sản phẩm.",
        checkpoint: {
          prompt: "Nộp phân loại 4 task + 1 câu lý do mỗi task.",
          passCondition:
            "Pass khi đúng ít nhất 3/4 và lý do bám vào chi phí-vs-rủi ro, không chỉ nói 'vì nó nhỏ'.",
          miniEvidence: "Quiz classification + cost/risk explanations."
        }
      },
      callouts: [
        {
          title: "Đáp án tham khảo cho mentor",
          body:
            "Đổi nhãn và sửa chính tả là no-plan; luồng thanh toán nhiều module và cache truy vấn sản phẩm nên plan-first.",
          tone: "info"
        }
      ],
      workedExamples: [
        "Plan-first: nhiều file, rủi ro regression, chưa chắc hướng làm.",
        "No-plan: sửa text/màu nhỏ, hậu quả sai thấp."
      ],
      handsOnTasks: [
        "Đổi nhãn nút từ Mua thành Đặt hàng.",
        "Tái cấu trúc luồng thanh toán qua 3 module.",
        "Sửa lỗi chính tả trong thông báo lỗi.",
        "Thêm tầng cache cho truy vấn sản phẩm."
      ]
    })
  ]
};
