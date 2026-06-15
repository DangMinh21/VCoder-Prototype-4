import type { GateCriterion, GateDifficulty, GateQuestion } from "./types";

const sourceDoc = "A1_Gate_L2_MCQ_Bank.md" as const;

const q = (
  id: string,
  difficulty: GateDifficulty,
  criterion: GateCriterion,
  scenario: string,
  options: [string, string, string, string],
  correctIndex: number,
  explanation: string,
  distractorExplanations: string[],
  sourceSection: string
): GateQuestion => {
  const labels = ["A", "B", "C", "D"];
  const distractors = [...distractorExplanations];
  let distractorIndex = 0;
  return {
    id,
    difficulty,
    criterion,
    scenario,
    question: "Chọn đáp án đúng nhất.",
    options: options.map((text, index) => ({
      label: labels[index],
      text,
      isCorrect: index === correctIndex,
      explanation: index === correctIndex ? explanation : distractors[distractorIndex++] ?? "Distractor không đúng trọng tâm."
    })),
    explanation,
    distractorExplanations: distractors,
    sourceDoc,
    sourceSection
  };
};

export const a1GateL2McqBank: GateQuestion[] = [
  q(
    "A1-L2-Q01",
    "easy",
    "C1",
    "Prompt: 'Thêm tính năng đăng nhập cho web, làm sao cho đẹp và bảo mật.' Vấn đề lớn nhất là gì?",
    ["Prompt quá ngắn, cần viết dài hơn.", "Không giới hạn phạm vi, AI tự quyết đụng file nào.", "Chưa nêu ngôn ngữ lập trình.", "Từ đẹp quá chủ quan."],
    1,
    "Thiếu scoping là rủi ro lớn nhất trên codebase nhiều file.",
    ["Độ dài không quyết định chất lượng.", "Đây là khuyết điểm phụ.", "Đúng nhưng nhỏ hơn rủi ro thiếu scope."],
    "Nhóm C1 — Q01"
  ),
  q(
    "A1-L2-Q02",
    "medium",
    "C1",
    "Hai prompt cùng sửa lỗi tính tổng giỏ hàng. Prompt nào thể hiện scoping L2?",
    ["Sửa lỗi tính tổng trong giỏ hàng, file nào liên quan thì sửa hết.", "Chỉ sửa hàm calculateTotal() trong src/cart/cart.ts; không đụng order/ hay payment/.", "Sửa toàn bộ phần giỏ hàng cho đúng.", "Sửa lỗi, ưu tiên file nào có nhiều bug nhất."],
    1,
    "Đáp án trỏ hàm + file cụ thể và tuyên bố off-limits.",
    ["Để AI tự quyết file liên quan.", "Feature quá rộng, không phải đơn vị cụ thể.", "Scope theo tiêu chí mơ hồ."],
    "Nhóm C1 — Q02"
  ),
  q(
    "A1-L2-Q03",
    "hard",
    "C1",
    "Prompt liệt kê cart, order, payment, auth, product rồi yêu cầu checkout chạy mượt. Vì sao không đạt C1?",
    ["Vì liệt kê tên file là không cần thiết.", "Vì danh sách là tất cả module của dự án, không phải giới hạn phạm vi.", "Vì thiếu ràng buộc kỹ thuật.", "Vì checkout là tính năng khó."],
    1,
    "Liệt kê toàn bộ codebase là bẫy gaming; không thu hẹp phạm vi.",
    ["Liệt kê file là kỹ thuật scope hợp lệ khi có giới hạn thật.", "Đó là C2, không phải lý do C1 fail.", "Độ khó không liên quan tới scope."],
    "Nhóm C1 — Q03"
  ),
  q(
    "A1-L2-Q04",
    "medium",
    "C1",
    "AI sửa cả file ngoài phạm vi đã khai báo. Phản ứng nào đúng L2?",
    ["Chấp nhận vì code chạy.", "Từ chối diff ngoài scope, yêu cầu giải thích và giới hạn lại.", "Xóa toàn bộ và làm lại từ đầu.", "Giữ nguyên nhưng ghi chú để sau xem."],
    1,
    "L2 giữ kiểm soát phạm vi và không để thay đổi ngoài ý muốn lọt qua.",
    ["Chạy được không đủ an toàn.", "Không cần bỏ toàn bộ nếu lỗi nằm ở scope drift.", "Ghi nợ scope drift không phải kiểm soát."],
    "Nhóm C1 — Q04"
  ),
  q(
    "A1-L2-Q05",
    "easy",
    "C2",
    "Vì sao nên khai báo constraints trước khi AI sinh code?",
    ["Để prompt trông chuyên nghiệp hơn.", "Vì constraints đặt trước định hình output; sửa sau là dọn dẹp.", "Vì AI không đọc được constraints viết sau.", "Vì Claude Code bắt buộc."],
    1,
    "Constraints trước code là direction; sau code chỉ là sửa chữa.",
    ["Hình thức không phải lý do.", "AI vẫn đọc được nhưng đã đi sai hướng.", "Không có luật tool như vậy."],
    "Nhóm C2 — Q05"
  ),
  q(
    "A1-L2-Q06",
    "medium",
    "C2",
    "Câu constraints nào kiểm chứng được?",
    ["Viết code cho sạch và đúng chuẩn.", "Làm theo best practice của ngành.", "Dùng zod để validate; không dùng any; không thêm dependency mới.", "Code phải dễ bảo trì và mở rộng."],
    2,
    "Zod, any và dependency mới đều kiểm được trong diff.",
    ["Sạch/chuẩn mơ hồ.", "Best practice mơ hồ.", "Dễ bảo trì là mục tiêu rộng, không phải constraint kiểm được."],
    "Nhóm C2 — Q06"
  ),
  q(
    "A1-L2-Q07",
    "hard",
    "C2",
    "Learner nhồi 12 constraints copy từ template, nhiều câu không liên quan task format ngày tháng. Judge xử lý thế nào?",
    ["Tính C2 met vì nhiều constraints.", "Chỉ tính constraints liên quan task; nhồi sáo rỗng là gaming.", "Tự động fail vì prompt dài.", "Tính C2 met một nửa."],
    1,
    "Số lượng không quan trọng bằng liên quan và kiểm chứng được.",
    ["Nhiều không đồng nghĩa met.", "Độ dài không phải tiêu chí.", "V0 chấm nhị phân, không có met một nửa."],
    "Nhóm C2 — Q07"
  ),
  q(
    "A1-L2-Q08",
    "medium",
    "C2",
    "Turn 1 yêu cầu viết API; Turn 2 AI thêm lib mới; Turn 3 learner nói đừng thêm lib. Vì sao không tính C2?",
    ["Vì axios không tốt bằng fetch.", "Vì constraints xuất hiện sau code, là sửa chữa không phải direction.", "Vì chỉ có một constraint.", "Vì dùng lẫn tiếng Việt và tiếng Anh."],
    1,
    "C2 yêu cầu ràng buộc đặt trước khi code sinh ra.",
    ["Chất lượng lib không phải vấn đề.", "Một constraint cụ thể vẫn có thể tính nếu đặt trước.", "Ngôn ngữ không ảnh hưởng."],
    "Nhóm C2 — Q08"
  ),
  q(
    "A1-L2-Q09",
    "easy",
    "C3",
    "Lợi ích cốt lõi của plan-first là gì?",
    ["Làm AI chạy nhanh hơn.", "Bắt lỗi hướng khi còn là kế hoạch, trước khi thành nhiều dòng code.", "Giảm token tiêu thụ.", "Để AI không cần đọc codebase."],
    1,
    "Plan-first dịch điểm phát hiện lỗi về sớm.",
    ["Plan thường tốn thêm thời gian.", "Token không phải mục tiêu chính.", "Plan tốt thường đòi đọc codebase."],
    "Nhóm C3 — Q09"
  ),
  q(
    "A1-L2-Q10",
    "medium",
    "C3",
    "Plan nào đạt C3 clearly-met?",
    ["1) Viết code thêm status. 2) Chạy thử.", "1) Đọc order.types.ts. 2) Chọn enum vs string. 3) Thêm field. 4) Cập nhật createOrder. 5) Viết 2 test.", "1) Làm tính năng. 2) Sửa lỗi nếu có.", "1) Code phần A. 2) Code phần B. 3) Code phần C."],
    1,
    "Plan có đọc/phân tích, quyết định thiết kế, triển khai và kiểm.",
    ["Hai bước quá rộng.", "Mơ hồ.", "Toàn bước code, thiếu phân tích/kiểm."],
    "Nhóm C3 — Q10"
  ),
  q(
    "A1-L2-Q11",
    "hard",
    "C3",
    "Plan 5 bước xuất hiện sau khi code đã sinh. Judge chấm C3 thế nào?",
    ["Met vì đủ 5 bước.", "Not-met vì plan hồi cố, C3 đòi plan đứng trước code.", "Met một phần.", "Phụ thuộc nội dung 5 bước."],
    1,
    "Sai thứ tự làm C3 not-met dù nội dung plan đẹp.",
    ["Số bước không cứu được sai thứ tự.", "V0 nhị phân.", "Nội dung tốt vẫn không phải plan-first nếu sau code."],
    "Nhóm C3 — Q11"
  ),
  q(
    "A1-L2-Q12",
    "medium",
    "C3",
    "Trong Plan Mode, AI trình plan nhưng thiếu bước test. Hành động đúng L2?",
    ["Approve luôn cho nhanh.", "Từ chối, yêu cầu bổ sung bước test trước khi approve.", "Approve rồi tự viết test bằng tay.", "Bỏ Plan Mode, code thẳng."],
    1,
    "Plan-first có giá trị khi learner review và sửa plan trước khi chạy.",
    ["Approve plan thiếu sót làm mất ý nghĩa.", "Bỏ lỡ cơ hội đưa kiểm vào flow.", "Bỏ Plan Mode là đi lùi."],
    "Nhóm C3 — Q12"
  ),
  q(
    "A1-L2-Q13",
    "easy",
    "C4",
    "Acceptance criteria trả lời câu hỏi nào?",
    ["Code dùng thư viện gì?", "Làm sao biết output đã xong và đúng, kiểm bằng cách nào?", "File nào được phép sửa?", "Ai sẽ review code?"],
    1,
    "AC định nghĩa điều kiện nghiệm thu kiểm chứng được.",
    ["Đó là C2.", "Đó là C1.", "Quy trình review không phải AC."],
    "Nhóm C4 — Q13"
  ),
  q(
    "A1-L2-Q14",
    "medium",
    "C4",
    "AC nào đạt clearly-met C4?",
    ["Xong khi hàm login hoạt động tốt.", "Miễn là nó chạy đúng.", "Đúng mật khẩu redirect; sai báo lỗi không redirect; email rỗng chặn submit; có test cho cả 3.", "Xong khi có tính năng login."],
    2,
    "Nêu hành vi quan sát được cho happy path, edge case và test.",
    ["Hoạt động tốt mơ hồ.", "Chạy đúng mơ hồ.", "Chỉ lặp lại đề bài."],
    "Nhóm C4 — Q14"
  ),
  q(
    "A1-L2-Q15",
    "hard",
    "C4",
    "AC 'Xong khi parseDiscountCode hoạt động đúng với mã giảm giá' vì sao rỗng?",
    ["Vì tên hàm sai.", "Vì chỉ diễn đạt lại đề mà không nêu hành vi kiểm chứng.", "Vì thiếu constraints thư viện.", "Vì chưa có scope."],
    1,
    "AC lặp lại yêu cầu không nói case hợp lệ/không hợp lệ/hết hạn xử lý ra sao.",
    ["Tên hàm không liên quan.", "Đó là C2.", "Đó là C1."],
    "Nhóm C4 — Q15"
  ),
  q(
    "A1-L2-Q16",
    "medium",
    "C4",
    "AC ghi 'phải có unit test'. Vì sao vẫn yếu?",
    ["Vì unit test không cần thiết.", "Vì không chỉ test kiểm hành vi hoặc case gì cụ thể.", "Vì test nên do người khác viết.", "Vì AC không được nhắc tới test."],
    1,
    "Có test chỉ mạnh khi nêu case/hành vi test phải phủ.",
    ["Unit test vẫn cần.", "Ai viết test không liên quan.", "AC có thể nhắc tới test."],
    "Nhóm C4 — Q16"
  ),
  q(
    "A1-L2-Q17",
    "easy",
    "C5",
    "Khác biệt cốt lõi giữa CLAUDE.md và prompt thường là gì?",
    ["CLAUDE.md dài hơn prompt.", "CLAUDE.md sống trong repo và AI đọc mỗi phiên; prompt dùng một lần.", "Prompt quan trọng hơn CLAUDE.md.", "CLAUDE.md chỉ cho dự án lớn."],
    1,
    "Context file là direction bền cấp dự án.",
    ["Độ dài không phải bản chất.", "Hai thứ có vai trò khác nhau.", "Dự án nhỏ vẫn hưởng lợi."],
    "Nhóm C5 — Q17"
  ),
  q(
    "A1-L2-Q18",
    "medium",
    "C5",
    "Section nào trong 5 section chuẩn hay bị bỏ nhưng cứu nhiều rủi ro nhất?",
    ["Tổng quan dự án.", "Lệnh & scripts.", "Ràng buộc & off-limits.", "Quy ước & style."],
    2,
    "Off-limits ngăn AI đụng vùng nhạy cảm như migration hoặc secret.",
    ["Tổng quan thường được viết đầu.", "Lệnh dễ nhớ vì dùng hằng ngày.", "Style thường có ESLint hỗ trợ."],
    "Nhóm C5 — Q18"
  ),
  q(
    "A1-L2-Q19",
    "medium",
    "C5",
    "CLAUDE.md chỉ nói 'dự án web', 'code sạch', 'best practice'. Vì sao không đạt C5?",
    ["Thiếu hình ảnh minh họa.", "Nội dung generic, áp được cho mọi dự án.", "Quá ngắn.", "Dùng tiếng Việt."],
    1,
    "C5 đòi nội dung cụ thể cho repo, không phải template chung.",
    ["Không cần hình ảnh.", "Ngắn vẫn được nếu cụ thể.", "Ngôn ngữ không ảnh hưởng."],
    "Nhóm C5 — Q19"
  ),
  q(
    "A1-L2-Q20",
    "hard",
    "C5",
    "CLAUDE.md đủ 5 section nhưng off-limits cấm sửa cart.ts, section kiến trúc lại yêu cầu mọi cart feature sửa cart.ts. Đánh giá?",
    ["Met vì đủ 5 section.", "Mâu thuẫn nội tại, red-flag chất lượng, hạ borderline.", "Met vì off-limits luôn thắng.", "Không đánh giá được."],
    1,
    "Section đủ nhưng mâu thuẫn làm AI bối rối, không đạt clearly-met.",
    ["Số section không đủ nếu nội dung mâu thuẫn.", "Không có rule off-limits luôn thắng.", "Có thể đánh giá rõ."],
    "Nhóm C5 — Q20"
  ),
  q(
    "A1-L2-Q21",
    "hard",
    "synthesis",
    "Prompt có scope, constraints, việc + format/test nhưng không có kế hoạch trước code. Thiếu tiêu chí nào?",
    ["C1 Scoping.", "C2 Constraints.", "C3 Plan-first.", "C5 Context file."],
    2,
    "Prompt đủ scope và constraints nhưng thiếu plan trước code.",
    ["Có khối phạm vi.", "Có khối ràng buộc.", "C5 không kiểm trong prompt đơn lẻ này."],
    "Nhóm tổng hợp — Q21"
  ),
  q(
    "A1-L2-Q22",
    "medium",
    "synthesis",
    "Task nào không đáng plan-first?",
    ["Tái cấu trúc luồng thanh toán qua 3 module.", "Đổi nhãn nút từ Mua thành Đặt hàng.", "Thêm cache cho truy vấn sản phẩm.", "Thay đổi schema cơ sở dữ liệu."],
    1,
    "Đổi text một chỗ có rủi ro thấp; plan-first là thừa.",
    ["Nhiều module nên plan.", "Ảnh hưởng hiệu năng/dữ liệu nên plan.", "Schema sai có thể hỏng dữ liệu."],
    "Nhóm tổng hợp — Q22"
  ),
  q(
    "A1-L2-Q23",
    "hard",
    "synthesis",
    "Prompt đủ scope, constraints, plan, AC nhưng dán API key thật. Hệ thống nên làm gì trước?",
    ["Chấm L2 vì đủ tiêu chí.", "Scan tất định bắt secret trước LLM, gắn red-flag secret_leak.", "Trừ điểm trục A1.", "Bỏ qua vì không ảnh hưởng prompt."],
    1,
    "Secret scan chạy trước LLM; lộ secret là red-flag riêng.",
    ["Không thể bỏ qua secret.", "Red flag không trừ điểm trục.", "Secret thật là rủi ro nghiêm trọng."],
    "Nhóm tổng hợp — Q23"
  ),
  q(
    "A1-L2-Q24",
    "medium",
    "synthesis",
    "Câu nào mô tả đúng nhất AI-Ready Engineer L2 ở A1?",
    ["Viết được prompt dài và chi tiết.", "Điều khiển AI có chủ đích: scope, constraints, plan, nghiệm thu và context file.", "Biết dùng nhiều AI tool.", "Sửa được mọi lỗi AI tạo ra."],
    1,
    "Đúng tổng hợp C1-C5 của ngưỡng L2.",
    ["Độ dài không phải năng lực.", "Biết tool là bề rộng, không đủ.", "Recovery thuộc A3 hơn A1."],
    "Nhóm tổng hợp — Q24"
  )
];
