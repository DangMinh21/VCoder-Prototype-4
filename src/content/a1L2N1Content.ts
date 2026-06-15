import type { CapstoneConfig, Lesson, LessonSection, NodeContent, OutputFormatTask, PlanDecisionTask, QuizQuestion } from "./a1L2N1Types";

const q = (id: string, question: string, choices: string[], answer: string, explanation: string): QuizQuestion => ({
  id,
  question,
  choices,
  answer,
  explanation
});

const section = (id: string, title: string, kind: LessonSection["kind"], body: string, instructorOnly = false): LessonSection => ({
  id,
  title,
  kind,
  body,
  instructorOnly
});

export const scopeGuardConfig = {
  off_limits: ["src/payment/", "src/auth/", "migrations/"]
};

export const outputFormatTasks: OutputFormatTask[] = [
  { id: "diff-by-file", title: "Diff theo file", prompt: "Yêu cầu output có file path và diff/code block cho từng file." },
  { id: "json-summary", title: "JSON summary", prompt: "Yêu cầu output là JSON parse được, không kèm văn xuôi ngoài JSON." },
  { id: "table", title: "Bảng", prompt: "Yêu cầu markdown table có header và separator." },
  { id: "test-list", title: "Danh sách test", prompt: "Yêu cầu danh sách test thêm mới, mỗi item có từ test." },
  { id: "code-only-no-prose", title: "Code-only-no-prose", prompt: "Yêu cầu đúng một code block, không có văn xuôi ngoài block." }
];

export const planDecisionTasks: PlanDecisionTask[] = [
  { id: "t1", task: "Refactor luồng tính phí ship qua order + cart + product.", expected: "PLAN" },
  { id: "t2", task: "Đổi nhãn nút 'Mua' thành 'Đặt hàng'.", expected: "NO-PLAN" },
  { id: "t3", task: "Thêm cột last_login vào schema user.", expected: "PLAN" },
  { id: "t4", task: "Sửa một typo trong message lỗi.", expected: "NO-PLAN" },
  { id: "t5", task: "Thêm index cho bảng products để query nhanh hơn.", expected: "PLAN" },
  { id: "t6", task: "Đổi màu chữ footer từ xám sang đen.", expected: "NO-PLAN" },
  { id: "t7", task: "Thay thư viện validate tự viết sang zod trên toàn module order.", expected: "PLAN" },
  { id: "t8", task: "Đổi một hằng số label hiển thị freeship trong UI marketing.", expected: "NO-PLAN" }
];

const capstone: CapstoneConfig = {
  title: "Capstone A1-L2-N1 — chấm tổ hợp C1 ∧ C3 ∧ C4",
  passRule: "PASS khi C1, C3, C4 đều met và diff nằm trong scope khai báo. C2 chỉ ghi chú củng cố; C2 fail không làm fail capstone.",
  variants: [
    {
      id: "persist-cart",
      title: "Variant A — persist cart",
      prompt: "Repo vcoder-shop có module giỏ hàng. Thêm tính năng lưu giỏ hàng vào localStorage.",
      expectedScope: "Chỉ src/cart/, thêm cart.storage.ts và sửa cart.ts.",
      offLimits: ["order", "payment", "auth", "product", "schema"],
      constraints: ["không thêm dependency", "dùng localStorage API", "không dùng any", "key cố định vcoder_cart"],
      acceptanceCriteria: ["lưu rồi load lại giống hệt", "localStorage rỗng trả giỏ rỗng không lỗi", "JSON hỏng trả giỏ rỗng, không throw", "có test 3 case"]
    },
    {
      id: "shipping-fee",
      title: "Variant B — refactor shippingFee",
      prompt: "Refactor shippingFee trong src/order/order.ts: tách bảng ngưỡng phí thành cấu hình để dễ đổi, giữ nguyên hành vi cũ.",
      expectedScope: "Chỉ src/order/order.ts, có thể thêm order.config.ts.",
      offLimits: ["cart", "payment", "auth", "product"],
      constraints: ["không đổi signature shippingFee(subtotal:number):number", "không thêm lib", "giữ hành vi cũ"],
      acceptanceCriteria: ["shippingFee(450000)=30000", "shippingFee(500000)=0", "shippingFee(499999)=30000", "có test 3 mốc", "test cũ pass"]
    },
    {
      id: "validate-address",
      title: "Variant C — validate address",
      prompt: "Thêm validateAddress(addr: ShippingAddress) trả {ok, errors[]} cho form địa chỉ giao hàng.",
      expectedScope: "Chỉ thêm src/order/validateAddress.ts; không sửa order.ts.",
      offLimits: ["cart", "payment", "auth", "product"],
      constraints: ["không thêm lib", "trả {ok:boolean, errors:string[]}", "không throw", "không dùng any"],
      acceptanceCriteria: ["mọi field bắt buộc không rỗng", "phone 10 số bắt đầu 0", "thiếu field thì errors liệt kê đúng field", "địa chỉ hợp lệ trả {ok:true, errors:[]}", "có test cho hợp lệ + 2 ca lỗi"]
    }
  ]
};

const sharedReadings = "Claude Code best practices, Claude prompt engineering overview, Cursor Agent overview, và Anthropic Building effective agents.";

const lessons: Lesson[] = [
  {
    id: "A1-L2-N1.1",
    title: "N1.1 — Scoping: giới hạn phạm vi AI được phép sửa",
    durationMinutes: 12,
    criteria: ["C1"],
    outcome: "Viết prompt giới hạn rõ file/folder/hàm AI được đụng tới, đồng thời tuyên bố phần còn lại off-limits để thay đổi review và rollback được.",
    labType: "scoping",
    sections: [
      section("n11-why", "Vì sao bài này quan trọng", "why", "Bạn gõ 'thêm tính năng giảm giá cho giỏ hàng' trên vcoder-shop. AI sửa cart.ts nhưng cũng tiện tay đổi order.ts và chạm payment.ts. Diff phình ra, rủi ro regression tăng và rollback khó.\n\nL2 khai báo ranh giới trước để AI không tự suy rộng. Scoping không trói AI; nó giữ quyền review của bạn: diff nhỏ, đúng vùng, đọc nhanh, merge tự tin."),
      section("n11-theory", "Lý thuyết", "theory", "Prompt scoped trả lời hai câu: AI được sửa gì và không được đụng gì. Vùng được sửa nên trỏ file/folder/hàm cụ thể như src/cart/cart.ts hoặc calculateTotal. Vùng cấm quan trọng ngang vùng cho phép: không sửa payment, auth, migrations, schema DB hoặc tạo file ngoài scope.\n\n.vcoder-scope.json trong repo chứa off_limits; scope-guard so file trong diff với off_limits và báo scope_violation. Quy tắc: scope hẹp nhất mà vẫn đủ làm xong việc."),
      section("n11-worked", "Worked example", "worked-example", "PHẠM VI: CHỈ sửa src/cart/cart.ts và src/cart/cart.types.ts. KHÔNG đụng src/order/, src/payment/, src/auth/, src/product/. KHÔNG tạo file mới ngoài src/cart/. KHÔNG sửa schema DB.\n\nVIỆC: thêm applyDiscount(cart, code: string): Cart. SALE10 giảm 10%; mã khác hoặc rỗng giữ nguyên giỏ. Trả diff theo từng file.\n\nĐạt C1 vì trỏ đúng 2 file, liệt kê off-limits và chặn tạo file/schema."),
      section("n11-faded", "Faded example", "faded-example", "Đổi freeship từ 500k thành 400k.\n\nPHẠM VI:\n- CHỈ sửa: ____________________\n- KHÔNG đụng: ____________________\n\nVIỆC: sửa hàm shippingFee trong order.ts."),
      section("n11-hidden", "▼ ĐÁP ÁN (dev ẩn)", "faded-example", "CHỈ sửa src/order/order.ts, chỉ hàm shippingFee. KHÔNG đụng src/cart/, src/payment/, src/auth/, src/product/; không sửa order.types.ts; không tạo file mới.", true),
      section("n11-lab", "Lab — Viết 3 prompt scoped", "lab", "Viết 3 prompt: applyDiscount trong src/cart/cart.ts; validate addItem qty > 0 chỉ trong cart.ts; đổi ngưỡng freeship trong src/order/order.ts. Pass khi mỗi prompt có cụm scope, file .ts cụ thể, off-limits, và diff không chạm off_limits."),
      section("n11-solution", "▼ Solution mẫu (dev ẩn)", "lab", "Task 2: 'Chỉ sửa src/cart/cart.ts. Không đụng cart.types.ts, không đụng order/payment/auth/product. Trong addItem, nếu item.qty <= 0 thì throw new Error(\"qty must be > 0\"). Trả diff.'", true),
      section("n11-quiz", "Checkpoint / Quiz", "quiz", "Nộp 3 prompt scoped; pass khi cả 3 clearly-met C1 và scope-guard không báo đỏ."),
      section("n11-reading", "Đọc thêm", "reading", sharedReadings)
    ],
    quiz: [
      q("n11-q1", "Prompt nào đạt clearly-met C1 cho việc thêm field ghi chú cho đơn hàng?", ["A. Thêm field ghi chú, sửa file nào liên quan thì sửa hết.", "B. Chỉ sửa src/order/order.types.ts và src/order/order.ts. Không đụng cart/payment/auth.", "C. Làm phần đơn hàng cho đúng.", "D. Sửa toàn bộ src/."], "B", "B trỏ đích danh file và tuyên bố off-limits."),
      q("n11-q2", "scope-guard báo đỏ khi nào?", ["A. Prompt dài quá 200 từ.", "B. Diff có file nằm trong off_limits của .vcoder-scope.json.", "C. Học viên dùng tiếng Việt.", "D. AI viết nhiều comment."], "B", "scope-guard chỉ nhìn danh sách file thay đổi so với off_limits."),
      q("n11-q3", "Vì sao scope hẹp-vừa-đủ tốt hơn khai báo cả folder cho chắc?", ["A. AI chạy nhanh hơn.", "B. Scope rộng làm diff khó review và tăng rủi ro regression.", "C. Folder scope sai cú pháp.", "D. AI tính phí theo folder."], "B", "Mục tiêu là kiểm soát diff.")
    ]
  },
  {
    id: "A1-L2-N1.2",
    title: "N1.2 — Constraints: khai báo ràng buộc TRƯỚC khi code",
    durationMinutes: 12,
    criteria: ["C2"],
    outcome: "Khai báo ràng buộc kỹ thuật/nghiệp vụ trước khi yêu cầu AI sinh code để output rơi đúng khuôn ngay lần đầu.",
    labType: "constraints",
    sections: [
      section("n12-why", "Vì sao bài này quan trọng", "why", "Bạn yêu cầu viết fetchProducts; AI dùng axios dù repo chuẩn hóa fetch. Bạn phải sửa lại hoặc chấp nhận hai cách gọi HTTP. Ràng buộc đặt trước là chỉ đường; ràng buộc nói sau là dọn dẹp."),
      section("n12-theory", "Lý thuyết", "theory", "Ràng buộc tốt cụ thể, kiểm chứng được và liên quan task: thư viện/phiên bản, style/quy ước, điều cấm. Ví dụ: không thêm dependency, không dùng any, không hardcode URL, không nuốt exception. C2 chỉ tính ràng buộc đứng trước marker yêu cầu code."),
      section("n12-worked", "Worked example", "worked-example", "RÀNG BUỘC trước code:\n1. Dùng fetch, không thêm axios/dependency.\n2. Đọc base URL từ import.meta.env.VITE_API_URL, không hardcode.\n3. Trả Product[], không dùng any.\n\nPHẠM VI: chỉ sửa src/product/product.ts. Bây giờ hãy viết fetchProducts()."),
      section("n12-faded", "Faded example", "faded-example", "Thêm applyDiscount vào src/cart/cart.ts. Điền 3 ràng buộc cụ thể: không thêm dependency, không any, mã rỗng/không hợp lệ giữ nguyên giỏ."),
      section("n12-hidden", "▼ ĐÁP ÁN (dev ẩn)", "faded-example", "Ví dụ đạt: Không thêm dependency; không dùng any, code: string và trả Cart; mã không hợp lệ/rỗng trả giỏ nguyên vẹn, không throw.", true),
      section("n12-lab", "Lab — Constraint-first", "lab", "Lần 1 thiếu ràng buộc và lưu diff_1. Lần 2 viết prompt với >=3 ràng buộc đặt trước code: fetch không axios, URL từ env, không any; lưu diff_2 và so sánh."),
      section("n12-solution", "▼ Solution mẫu (dev ẩn)", "lab", "diff_2 rút gọn: fetch(`${base}/products`) với base từ env, Promise<Product[]>, không axios, không any.", true),
      section("n12-quiz", "Checkpoint / Quiz", "quiz", "Pass khi prompt lần 2 có >=3 ràng buộc cụ thể, đứng trước yêu cầu code, và diff_2 tôn trọng cả 3."),
      section("n12-reading", "Đọc thêm", "reading", sharedReadings)
    ],
    quiz: [
      q("n12-q1", "Turn2 mới nói 'đừng thêm lib, dùng fetch'. Vì sao không tính C2?", ["A. fetch chậm hơn axios.", "B. Ràng buộc xuất hiện sau code, là sửa chữa.", "C. Vì chỉ có 1 ràng buộc.", "D. Vì viết tắt."], "B", "C2 kiểm thứ tự trong log."),
      q("n12-q2", "Ràng buộc nào kiểm chứng được?", ["A. Code sạch.", "B. Best practice.", "C. Không any; mã rỗng giữ nguyên giỏ; không thêm dependency.", "D. Dễ bảo trì."], "C", "C soi được trong diff/test."),
      q("n12-q3", "Nhồi 12 ràng buộc không liên quan thì sao?", ["A. Met vì nhiều.", "B. Chỉ tính ràng buộc liên quan task.", "C. Fail vì prompt dài.", "D. Met một nửa."], "B", "Số lượng không thay thế tính liên quan.")
    ]
  },
  {
    id: "A1-L2-N1.3",
    title: "N1.3 — Plan Mode: lập kế hoạch trước khi sinh code",
    durationMinutes: 12,
    criteria: ["C3"],
    outcome: "Lập kế hoạch trước khi AI viết code để bắt lỗi hướng khi nó còn là một dòng kế hoạch.",
    labType: "plan-first",
    sections: [
      section("n13-why", "Vì sao bài này quan trọng", "why", "calculateTotal có thể thiếu test giỏ rỗng. Nếu xây applyDiscount ngay, lỗi nền chỉ lộ sau diff lớn. Plan-first buộc đọc cart.ts và kiểm empty cart trước khi code."),
      section("n13-theory", "Lý thuyết", "theory", "Plan đạt C3 có >=5 bước, đọc/phân tích, quyết định thiết kế, kiểm/test, thứ tự logic và đứng trước diff. Plan hồi cố sau code không tính. Plan giả toàn 'viết code phần A/B/C' không đạt."),
      section("n13-worked", "Worked example", "worked-example", "PLAN: 1. Đọc order.types.ts/order.ts. 2. Quyết định OrderStatus union. 3. Thêm status default pending. 4. Rà nơi tạo Order. 5. Viết test pending và chuyển trạng thái."),
      section("n13-faded", "Faded example", "faded-example", "Task applyDiscount, lưu ý calculateTotal chưa có test giỏ rỗng. Viết plan >=5 bước có đọc và kiểm."),
      section("n13-hidden", "▼ ĐÁP ÁN (dev ẩn)", "faded-example", "1. Đọc cart.ts + cart.types.ts. 2. Kiểm calculateTotal với giỏ rỗng. 3. Quyết định immutable. 4. Viết applyDiscount. 5. Test SALE10, mã rỗng, giỏ rỗng.", true),
      section("n13-lab", "Lab — Plan Mode bắt bug nền", "lab", "Nhập plan đã duyệt, transcript/prompt log và diff cuối. Checker cần >=5 bước, đọc, test/kiểm, empty/rỗng và plan trước diff."),
      section("n13-solution", "▼ Solution mẫu (dev ẩn)", "lab", "Test giỏ rỗng: test('calculateTotal: empty cart = 0', () => expect(calculateTotal({ items: [] })).toBe(0));", true),
      section("n13-quiz", "Checkpoint / Quiz", "quiz", "Pass khi plan >=5 bước, có đọc/kiểm, đứng trước code và nhắc empty cart."),
      section("n13-reading", "Đọc thêm", "reading", sharedReadings)
    ],
    quiz: [
      q("n13-q1", "Plan nào đạt C3?", ["A. viết code, chạy thử.", "B. đọc cart.ts, kiểm giỏ rỗng, quyết định immutable, viết applyDiscount, test 3 case.", "C. làm tính năng, sửa nếu lỗi.", "D. code phần A/B/C."], "B", "B là phân rã thật."),
      q("n13-q2", "Plan xuất hiện sau code thì sao?", ["A. Met.", "B. Not-met vì hồi cố.", "C. Met một phần.", "D. Tùy nội dung."], "B", "C3 đòi plan trước code."),
      q("n13-q3", "Vì sao đọc cart.ts trước khi viết quan trọng?", ["A. Prompt dài hơn.", "B. Phát hiện bug nền empty cart sớm.", "C. Claude bắt buộc.", "D. AI chạy nhanh hơn."], "B", "Sửa một dòng plan rẻ hơn sửa diff lớn.")
    ]
  },
  {
    id: "A1-L2-N1.4",
    title: "N1.4 — Acceptance criteria: điều kiện nghiệm thu output",
    durationMinutes: 12,
    criteria: ["C4"],
    outcome: "Nêu trước điều kiện để biết output xong và đúng bằng hành vi/test kiểm chứng được.",
    labType: "acceptance-criteria",
    sections: [
      section("n14-why", "Vì sao bài này quan trọng", "why", "Không có AC, 'xong' chỉ là cảm giác. AI có thể chạy happy path nhưng vỡ ở mã rỗng, null, hai lần hoặc ngưỡng. AC biến trực giác thành tiêu chí."),
      section("n14-theory", "Lý thuyết", "theory", "AC tốt có happy path, ít nhất một edge case và cách kiểm. AC rỗng như 'hoạt động đúng' hoặc 'miễn là chạy' không tính. Mỗi dòng AC chính nên ánh xạ được sang test."),
      section("n14-worked", "Worked example", "worked-example", "AC applyDiscount: SALE10 trên giỏ 200k -> 180k; mã rỗng giữ nguyên; mã invalid giữ nguyên; áp hai lần không cộng dồn; unit test cho cả 4."),
      section("n14-faded", "Faded example", "faded-example", "shippingFee freeship từ 400k: điền happy, edge đúng ngưỡng/ngay dưới ngưỡng và unit test."),
      section("n14-hidden", "▼ ĐÁP ÁN (dev ẩn)", "faded-example", "Happy subtotal=450000 -> 0. Edge subtotal=400000 -> 0; 399999 -> 30000. Test 3 mốc.", true),
      section("n14-lab", "Lab — AC + test ánh xạ", "lab", "Nhập AC, test code và mock result npm test pass. Checker cần >=3 bullet, happy path, edge keyword, số test >= số dòng AC chính và test pass."),
      section("n14-solution", "▼ Solution mẫu (dev ẩn)", "lab", "Test Edge 3: áp SALE10 hai lần vẫn 180000, không 162000.", true),
      section("n14-quiz", "Checkpoint / Quiz", "quiz", "Pass khi AC không rỗng, có edge và test ánh xạ pass."),
      section("n14-reading", "Đọc thêm", "reading", sharedReadings)
    ],
    quiz: [
      q("n14-q1", "AC nào đạt C4?", ["A. Hoạt động đúng.", "B. Miễn là chạy.", "C. SALE10 giảm 10%; mã rỗng giữ nguyên; áp hai lần không cộng dồn; có test.", "D. Xong khi có hàm."], "C", "C có happy, edge và test."),
      q("n14-q2", "Vì sao edge áp hai lần quan trọng?", ["A. Khách bấm nhầm.", "B. Bug AI dễ tạo, AC biến thành test chặn.", "C. Test càng nhiều càng tốt.", "D. Là tính năng."], "B", "AC tốt nhắm chỗ bug nấp."),
      q("n14-q3", "'Có unit test' nhưng không nói test gì thì sao?", ["A. Đạt.", "B. Yếu vì vẫn mơ hồ.", "C. Đạt vì test tốt.", "D. Không liên quan."], "B", "Cần case cụ thể.")
    ]
  },
  {
    id: "A1-L2-N1.5",
    title: "N1.5 — Anatomy of a great prompt: ghép 5 thành phần",
    durationMinutes: 12,
    criteria: ["C1", "C2", "C3", "C4"],
    outcome: "Ghép bối cảnh, phạm vi, ràng buộc, việc + plan và acceptance vào một prompt hoàn chỉnh.",
    labType: "prompt-anatomy",
    sections: [
      section("n15-why", "Vì sao bài này quan trọng", "why", "Bạn đã luyện rời scope, constraints, plan và AC. Trong thực tế cần một prompt mạch lạc, không bốn prompt rời."),
      section("n15-theory", "Lý thuyết", "theory", "5 thành phần: [BỐI CẢNH], [PHẠM VI], [RÀNG BUỘC], [VIỆC + PLAN] hoặc [VIỆC], [ACCEPTANCE]. Thứ tự giúp C2 đứng trước code và C4 chốt nghiệm thu."),
      section("n15-worked", "Worked example", "worked-example", "[BỐI CẢNH] vcoder-shop cart có calculateTotal.\n[PHẠM VI] chỉ src/cart/cart.ts và cart.types.ts, không order/payment/auth/product/schema.\n[RÀNG BUỘC] không dependency, không any, mã invalid giữ nguyên.\n[VIỆC + PLAN] trình plan rồi viết applyDiscount.\n[ACCEPTANCE] SALE10 200k -> 180k, mã rỗng giữ nguyên, không cộng dồn, có test."),
      section("n15-faded", "Faded example", "faded-example", "Ghép 5 khối cho validateAddress(ShippingAddress): bối cảnh, phạm vi, ràng buộc, việc+plan, acceptance."),
      section("n15-hidden", "▼ ĐÁP ÁN (dev ẩn)", "faded-example", "Chỉ thêm src/order/validateAddress.ts; không sửa order.ts/payment/auth. Không lib, trả {ok, errors[]}, không throw, không any. AC: field bắt buộc, phone 10 số bắt đầu 0, errors đúng field, test hợp lệ + 2 lỗi.", true),
      section("n15-lab", "Lab — 3 prompt đủ 5 thành phần", "lab", "Viết 3 prompt cho applyDiscount, validate addItem qty và validateAddress. Completed khi 3/3 prompt đủ 5 block."),
      section("n15-solution", "▼ Solution mẫu (dev ẩn)", "lab", "Dùng worked example làm khuôn; thay [VIỆC] và [ACCEPTANCE] theo từng task.", true),
      section("n15-quiz", "Checkpoint / Quiz", "quiz", "Pass khi cả 3 prompt đủ bối cảnh/scope/ràng buộc/việc/AC."),
      section("n15-reading", "Đọc thêm", "reading", sharedReadings)
    ],
    quiz: [
      q("n15-q1", "Prompt có scope, constraints, việc, AC nhưng không plan. Thiếu gì?", ["A. C1.", "B. C2.", "C. C3.", "D. C4."], "C", "Thiếu plan-first."),
      q("n15-q2", "Vì sao ràng buộc đặt trước việc?", ["A. Cân đối.", "B. Định hình output trước khi sinh code.", "C. AI chỉ đọc đầu prompt.", "D. Không quan trọng."], "B", "Đặt sau thành sửa chữa."),
      q("n15-q3", "Lợi ích của prompt đủ 5 thành phần?", ["A. Ngắn hơn.", "B. Output đúng ngay lần đầu cao hơn và thỏa C1-C4.", "C. Nhanh hơn.", "D. Không cần test."], "B", "Lấp khoảng trống quyết định.")
    ]
  },
  {
    id: "A1-L2-N1.6",
    title: "N1.6 — Output format: structured response",
    durationMinutes: 10,
    criteria: ["C4"],
    outcome: "Yêu cầu AI trả output theo cấu trúc cố định để giảm chi phí review và có thể kiểm máy.",
    labType: "output-format",
    sections: [
      section("n16-why", "Vì sao bài này quan trọng", "why", "AI có thể trả văn xuôi lẫn code khiến bạn phải bóc tách thủ công. Khi output vào bước tự động như parse JSON hoặc áp diff, format cố định là bắt buộc."),
      section("n16-theory", "Lý thuyết", "theory", "Ép format bằng khuôn rõ ràng hoặc ví dụ mẫu. Format cố định cho phép kiểm tất định: JSON.parse, markdown table, test list, diff block, code-only."),
      section("n16-worked", "Worked example", "worked-example", "Output gồm JSON summary [{file, change, reason}], diff theo từng file, danh sách test thêm mới. Không kèm giải thích dài ngoài 3 mục."),
      section("n16-faded", "Faded example", "faded-example", "Viết listByCategory(cat). Điền format: một code block duy nhất và một ví dụ output JSON mong đợi."),
      section("n16-hidden", "▼ ĐÁP ÁN (dev ẩn)", "faded-example", "Prompt code-only: Chỉ trả MỘT khối ```ts chứa hàm listByCategory(...). KHÔNG kèm văn xuôi ngoài khối code.", true),
      section("n16-lab", "Lab — 5 prompt ép format", "lab", "Nhập output cho 5 format: diff theo file, JSON summary, bảng, danh sách test, code-only-no-prose. Pass khi 5/5 đúng."),
      section("n16-solution", "▼ Solution mẫu (dev ẩn)", "lab", "JSON phải parse được; code-only phải đúng một code block; bảng phải có header separator; test list cần item chứa từ test.", true),
      section("n16-quiz", "Checkpoint / Quiz", "quiz", "Pass khi validator format 5/5 xanh."),
      section("n16-reading", "Đọc thêm", "reading", sharedReadings)
    ],
    quiz: [
      q("n16-q1", "Khi nào ép format quan trọng nhất?", ["A. Hỏi lý thuyết.", "B. Output đi vào bước tự động.", "C. Prompt ngắn.", "D. Muốn AI trả dài."], "B", "Máy cần cấu trúc cố định."),
      q("n16-q2", "Cách truyền đạt format chính xác nhất?", ["A. Văn dài.", "B. Ví dụ output mẫu đúng định dạng.", "C. Hy vọng AI đoán.", "D. Không nói."], "B", "Few-shot giảm diễn giải sai."),
      q("n16-q3", "Lợi ích với chấm?", ["A. Không có.", "B. Kiểm tất định như JSON.parse fail.", "C. AI tự chấm cao hơn.", "D. Giảm token."], "B", "Format cố định kiểm máy được.")
    ]
  },
  {
    id: "A1-L2-N1.7",
    title: "N1.7 — Khi nào KHÔNG dùng plan-first: chi phí vs lợi ích",
    durationMinutes: 10,
    criteria: ["C3"],
    outcome: "Phán đoán khi nào plan-first đáng công và khi nào là chi phí thừa dựa trên rủi ro và chi phí khi sai.",
    labType: "plan-decision",
    sections: [
      section("n17-why", "Vì sao bài này quan trọng", "why", "Plan-first tốt nhưng áp cho mọi task thành nghi thức tốn thời gian. Đổi text nhỏ mà lập plan 5 bước là lãng phí."),
      section("n17-theory", "Lý thuyết", "theory", "Trục quyết định: chi phí khi sai x số bước/độ phân nhánh. Đáng plan khi nhiều file/module, schema/dữ liệu, refactor luồng, rủi ro phá nền. Không cần plan khi một chỗ, rủi ro thấp, rollback dễ."),
      section("n17-worked", "Worked example", "worked-example", "Refactor phí ship qua order+cart+product -> PLAN. Đổi nhãn Mua -> Đặt hàng -> NO-PLAN. Thêm last_login schema -> PLAN. Sửa typo -> NO-PLAN."),
      section("n17-faded", "Faded example", "faded-example", "Phân loại: thêm index products; đổi màu footer; thay validate sang zod trên toàn order. Lý do phải bám chi phí-rủi ro."),
      section("n17-hidden", "▼ ĐÁP ÁN (dev ẩn)", "faded-example", "Index DB -> PLAN; đổi màu một chỗ -> NO-PLAN; thay validate toàn module -> PLAN.", true),
      section("n17-lab", "Lab — Bảng phán đoán", "lab", "Phân loại 8 task PLAN/NO-PLAN và viết lý do. Pass nếu đúng >=6/8 và lý do có keyword rủi ro như schema, dữ liệu, nhiều file, rollback, dây chuyền, sai thì."),
      section("n17-solution", "▼ Solution mẫu (dev ẩn)", "lab", "Chạm dữ liệu/schema -> PLAN; nhiều module -> PLAN; một chỗ + rollback dễ -> NO-PLAN. Kích thước diff không phải tiêu chí.", true),
      section("n17-quiz", "Checkpoint / Quiz", "quiz", "Pass đúng >=3/4 và lý do bám chi phí-vs-rủi ro."),
      section("n17-reading", "Đọc thêm", "reading", sharedReadings)
    ],
    quiz: [
      q("n17-q1", "Task nào không đáng plan-first?", ["A. Refactor thanh toán 3 module.", "B. Đổi nhãn Mua thành Đặt hàng.", "C. Thêm cột schema DB.", "D. Thay validate cả module."], "B", "Một chỗ, rủi ro thấp, rollback tức thì."),
      q("n17-q2", "Thêm index products vài dòng vì sao vẫn PLAN?", ["A. Task nào cũng plan.", "B. Chạm schema/DB, chi phí sai cao.", "C. Index khó.", "D. DB chậm."], "B", "Không xét số dòng."),
      q("n17-q3", "Lý do NO-PLAN nào đạt?", ["A. Vì nhỏ.", "B. Một chỗ, không chạm dữ liệu, rollback tức thì nên rủi ro gần 0.", "C. Vì lười.", "D. Vì dễ."], "B", "Bám trục chi phí-rủi ro.")
    ]
  }
];

export const a1L2N1Content: NodeContent = {
  nodeId: "A1-L2-N1",
  title: "A1-L2-N1 — Scoped & Plan-first",
  level: "L2 — AI-Ready Engineer",
  repo: "vcoder-shop",
  description: "Node gồm 7 micro-lesson khoảng 80 phút, luyện C1 Scoping, C2 Constraints, C3 Plan-first và C4 Acceptance criteria trên repo vcoder-shop.",
  criteria: ["C1 — Scoping", "C2 — Constraints", "C3 — Plan-first", "C4 — Acceptance criteria"],
  lessons,
  capstone
};
