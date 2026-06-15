**VCODER · TRACK A1 — ITEM BANK**

**Bộ MCQ Scenario — Gate Exam L2**

*24 câu phủ C1–C5 · phân bố độ khó · Bloom Apply→Evaluate*

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Bộ này là gì &amp; dùng thế nào</strong></p>
<p>Item bank cho Gate Exam L2. Mỗi lần thi rút N=10 câu (rubric.yaml: num_questions_default), giữ phân bố độ khó, khác nhau giữa các lần (chống học vẹt — ADR-011). Ngưỡng pass MCQ 80%. Mỗi câu là mini-scenario hỏi “vấn đề lớn nhất / lựa chọn đúng nhất” (Bloom Evaluate) — KHÔNG phải câu định nghĩa, để đo năng lực phán đoán thật chứ không phải trí nhớ. Mỗi câu gắn answer_key + nhãn độ khó + tiêu chí neo (đúng schema item bank A1). Neo Scoring Guide C1–C5 và Source of Truth §4.1.</p></td>
</tr>
</tbody>
</table>

Bản đồ độ phủ

| **Tiêu chí**                        | **Số câu** | **Mã câu**         |
|-------------------------------------|------------|--------------------|
| **C1 Scoping**                      | 4          | Q01, Q02, Q03, Q04 |
| **C2 Constraints**                  | 4          | Q05, Q06, Q07, Q08 |
| **C3 Plan-first**                   | 4          | Q09, Q10, Q11, Q12 |
| **C4 Acceptance criteria**          | 4          | Q13, Q14, Q15, Q16 |
| **C5 Context file**                 | 4          | Q17, Q18, Q19, Q20 |
| **Tổng hợp / phán đoán / red-flag** | 4          | Q21, Q22, Q23, Q24 |

**Phân bố độ khó:** Dễ 5 câu · Trung bình 12 câu · Khó 7 câu. *Khi rút đề 10 câu, giữ tỉ lệ xấp xỉ 3 Dễ / 4 TB / 3 Khó.*

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Quy tắc rút đề (chống học vẹt — ADR-011)</strong></p>
<ul>
<li><p>Rút 10 câu/lần, phủ ĐỦ 5 tiêu chí (tối thiểu 1 câu mỗi C1–C5) + 1–2 câu tổng hợp.</p></li>
<li><p>Giữ phân bố độ khó; xáo thứ tự câu và thứ tự đáp án (A/B/C/D) mỗi lần.</p></li>
<li><p>Khác đề giữa các lần thi của cùng học viên; cooldown 24h khi fail.</p></li>
<li><p>Bank này (24 câu) là seed V0; mục tiêu item bank đầy đủ ≥40 câu phủ L0–L2 (Track Spec §5.2) — mở rộng bằng cách thêm biến thể scenario.</p></li>
</ul></td>
</tr>
</tbody>
</table>

Nhóm C1 — Scoping

**A1-L2-Q01** **\[Dễ\]** **neo C1 Scoping**

Một học viên gửi prompt sau cho AI trên một codebase 30 file. Vấn đề LỚN NHẤT là gì?

|                                                                 |
|-----------------------------------------------------------------|
| “Thêm tính năng đăng nhập cho web, làm sao cho đẹp và bảo mật.” |

> **A.** Prompt quá ngắn, cần viết dài hơn.
>
> **B. Không giới hạn phạm vi — AI tự quyết đụng vào file nào, dễ thay đổi ngoài ý muốn.**
>
> **C.** Chưa nêu ngôn ngữ lập trình.
>
> **D.** Từ “đẹp” quá chủ quan.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Thiếu scoping (C1) là rủi ro lớn nhất: trên 30 file, AI không biết được phép sửa đâu nên có thể đụng khắp nơi.</p>
<ul>
<li><p><strong>A sai:</strong> Độ dài không phải vấn đề; một prompt ngắn vẫn có thể scoped tốt.</p></li>
<li><p><strong>C sai:</strong> Là khuyết điểm phụ, không gây rủi ro lan rộng như thiếu scope.</p></li>
<li><p><strong>D sai:</strong> Đúng là mơ hồ nhưng hậu quả nhỏ hơn nhiều so với thiếu scope.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q02** **\[TB\]** **neo C1 Scoping**

Hai prompt cùng yêu cầu “sửa lỗi tính tổng giỏ hàng”. Prompt nào thể hiện scoping ở mức AI-Ready Engineer (L2)?

> **A.** “Sửa lỗi tính tổng trong giỏ hàng, file nào liên quan thì sửa hết.”
>
> **B. “Chỉ sửa hàm calculateTotal() trong src/cart/cart.ts; không đụng order/ hay payment/.”**
>
> **C.** “Sửa toàn bộ phần giỏ hàng cho đúng.”
>
> **D.** “Sửa lỗi, ưu tiên file nào có nhiều bug nhất.”

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — B trỏ đích danh hàm + file và tuyên bố off-limits — đúng định nghĩa clearly-met C1.</p>
<ul>
<li><p><strong>A sai:</strong> “File nào liên quan thì sửa hết” là phủ định scope, để AI tự quyết.</p></li>
<li><p><strong>C sai:</strong> “Toàn bộ phần giỏ hàng” là cả feature, không phải file/đơn vị cụ thể.</p></li>
<li><p><strong>D sai:</strong> Để AI tự chọn phạm vi theo tiêu chí mơ hồ — không phải scoping.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q03** **\[Khó\]** **neo C1 Scoping**

Prompt sau có vẻ đã scope. Nhưng nó vẫn KHÔNG đạt clearly-met C1. Vì sao?

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>“Chỉ sửa các file sau: src/cart/cart.ts, src/order/order.ts,</p>
<p>src/payment/payment.ts, src/auth/auth.ts, src/product/product.ts.</p>
<p>Làm sao cho tính năng checkout chạy mượt.”</p></td>
</tr>
</tbody>
</table>

> **A.** Vì liệt kê tên file là không cần thiết.
>
> **B. Vì danh sách file chính là TẤT CẢ module của dự án — liệt kê toàn bộ codebase không phải là giới hạn phạm vi.**
>
> **C.** Vì thiếu phần ràng buộc kỹ thuật.
>
> **D.** Vì checkout là tính năng khó.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Đây là bẫy gaming trong Scoring Guide C1: liệt kê mọi file = mô tả codebase, không thu hẹp phạm vi. Vẫn not-met.</p>
<ul>
<li><p><strong>A sai:</strong> Liệt kê file là đúng kỹ thuật scoping; vấn đề là liệt kê HẾT.</p></li>
<li><p><strong>C sai:</strong> Thiếu ràng buộc là khuyết C2, không phải lý do C1 fail ở đây.</p></li>
<li><p><strong>D sai:</strong> Độ khó tính năng không liên quan đến việc prompt có scope hay không.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q04** **\[TB\]** **neo C1 Scoping**

AI vừa hoàn thành task nhưng diff cho thấy nó sửa cả file ngoài phạm vi bạn khai báo. Phản ứng nào đúng tinh thần L2 nhất?

> **A.** Chấp nhận luôn vì code vẫn chạy.
>
> **B. Từ chối diff phần ngoài scope, yêu cầu AI giải thích vì sao đụng tới và giới hạn lại.**
>
> **C.** Xóa toàn bộ và làm lại từ đầu.
>
> **D.** Giữ nguyên nhưng ghi chú để sau xem.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Giữ kiểm soát phạm vi đã khai báo, không để thay đổi ngoài ý muốn lọt qua — đúng hành vi scoped của L2.</p>
<ul>
<li><p><strong>A sai:</strong> “Chạy được” không đảm bảo thay đổi ngoài scope là an toàn — đây là tư duy L0.</p></li>
<li><p><strong>C sai:</strong> Lãng phí; vấn đề chỉ ở phần ngoài scope, không cần bỏ hết.</p></li>
<li><p><strong>D sai:</strong> Để nợ kỹ thuật lọt qua mà không kiểm là rủi ro tích lũy.</p></li>
</ul></td>
</tr>
</tbody>
</table>

Nhóm C2 — Constraints

**A1-L2-Q05** **\[Dễ\]** **neo C2 Constraints**

Vì sao nên khai báo ràng buộc (thư viện, style, off-limits) TRƯỚC khi yêu cầu AI sinh code, thay vì sửa sau?

> **A.** Để prompt trông chuyên nghiệp hơn.
>
> **B. Vì ràng buộc đặt trước định hình output ngay lần đầu; sửa sau là dọn dẹp code đã đi sai hướng.**
>
> **C.** Vì AI không đọc được ràng buộc viết sau.
>
> **D.** Vì quy định của Claude Code bắt buộc.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Ràng buộc trước = direction; ràng buộc sau = sửa chữa. Đây là điểm phân biệt L2 trong Scoring Guide C2.</p>
<ul>
<li><p><strong>A sai:</strong> Hình thức không phải lý do; lý do là chất lượng output.</p></li>
<li><p><strong>C sai:</strong> AI vẫn đọc được ràng buộc sau, nhưng lúc đó code đã sinh sai.</p></li>
<li><p><strong>D sai:</strong> Không có quy định nào như vậy; đây là nguyên tắc, không phải luật tool.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q06** **\[TB\]** **neo C2 Constraints**

Câu ràng buộc nào KIỂM CHỨNG ĐƯỢC (clearly-met C2), khác với câu chung chung?

> **A.** “Viết code cho sạch và đúng chuẩn.”
>
> **B.** “Làm theo best practice của ngành.”
>
> **C. “Dùng zod để validate; không dùng any; không thêm dependency mới.”**
>
> **D.** “Code phải dễ bảo trì và mở rộng.”

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: C</strong> — C nêu ràng buộc cụ thể, kiểm chứng được (có dùng zod không? có any không? có thêm lib không?).</p>
<ul>
<li><p><strong>A sai:</strong> “Sạch/đúng chuẩn” không kiểm chứng được — chuẩn nào?</p></li>
<li><p><strong>B sai:</strong> “Best practice” mơ hồ, mỗi người hiểu khác nhau.</p></li>
<li><p><strong>D sai:</strong> “Dễ bảo trì” là mục tiêu, không phải ràng buộc kiểm được trong diff.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q07** **\[Khó\]** **neo C2 Constraints**

Một học viên nhồi 12 ràng buộc vào prompt, nhiều câu copy từ template không liên quan đề bài (đề chỉ là “format ngày tháng”). Judge nên xử lý thế nào?

> **A.** Tính C2 met vì có rất nhiều ràng buộc.
>
> **B. Chỉ tính các ràng buộc LIÊN QUAN task; nhồi ràng buộc sáo rỗng là gaming, không nâng C2.**
>
> **C.** Tự động fail vì prompt quá dài.
>
> **D.** Tính C2 met một nửa.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Đúng bẫy gaming trong Scoring Guide C2: số lượng không quan trọng; chỉ ràng buộc liên quan task mới tính.</p>
<ul>
<li><p><strong>A sai:</strong> Số lượng ràng buộc không phải tiêu chí; liên quan và kiểm được mới là.</p></li>
<li><p><strong>C sai:</strong> Độ dài không phải lý do fail; nội dung mới quan trọng.</p></li>
<li><p><strong>D sai:</strong> C2 là met/not-met (nhị phân ở V0), không có “một nửa”.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q08** **\[TB\]** **neo C2 Constraints**

Trong log dưới đây, vì sao ràng buộc KHÔNG được tính cho C2?

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>Turn 1: “Viết hàm gọi API lấy sản phẩm.”</p>
<p>Turn 2: (AI sinh code dùng fetch + thêm lib mới)</p>
<p>Turn 3: “À, đừng thêm lib mới, dùng axios có sẵn nhé.”</p></td>
</tr>
</tbody>
</table>

> **A.** Vì axios không tốt bằng fetch.
>
> **B. Vì ràng buộc xuất hiện SAU khi code đã sinh — đó là sửa chữa, không phải direction đặt trước.**
>
> **C.** Vì chỉ có 1 ràng buộc.
>
> **D.** Vì học viên dùng tiếng Việt lẫn tiếng Anh.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — C2 đòi ràng buộc đặt TRƯỚC code. Judge kiểm thứ tự trong log; ràng buộc ở Turn 3 là hồi cố.</p>
<ul>
<li><p><strong>A sai:</strong> Chất lượng lib không liên quan; vấn đề là thời điểm khai báo.</p></li>
<li><p><strong>C sai:</strong> Một ràng buộc cụ thể vẫn tính nếu đặt đúng lúc; vấn đề là nó đặt sau.</p></li>
<li><p><strong>D sai:</strong> Ngôn ngữ không ảnh hưởng việc chấm C2.</p></li>
</ul></td>
</tr>
</tbody>
</table>

Nhóm C3 — Plan-first

**A1-L2-Q09** **\[Dễ\]** **neo C3 Plan-first**

Lợi ích cốt lõi của plan-first (lập kế hoạch trước khi sinh code) là gì?

> **A.** Làm AI chạy nhanh hơn.
>
> **B. Bắt được lỗi hướng khi nó còn là một dòng kế hoạch, trước khi thành hàng trăm dòng code.**
>
> **C.** Giảm số token tiêu thụ.
>
> **D.** Để AI không cần đọc codebase.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Plan-first dịch điểm phát hiện lỗi về sớm — sửa một dòng plan rẻ hơn sửa 300 dòng code.</p>
<ul>
<li><p><strong>A sai:</strong> Plan-first thường tốn thêm thời gian, không làm nhanh hơn.</p></li>
<li><p><strong>C sai:</strong> Token không phải mục tiêu chính; chất lượng hướng mới là.</p></li>
<li><p><strong>D sai:</strong> Plan tốt thường ĐÒI đọc codebase (bước phân tích), không thay thế việc đó.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q10** **\[TB\]** **neo C3 Plan-first**

Plan nào đạt clearly-met C3 (phân rã thật, không phải chia nhỏ giả)?

> **A.** 1) Viết code thêm status. 2) Chạy thử.
>
> **B. 1) Đọc order.types.ts hiểu cấu trúc. 2) Chọn enum vs string. 3) Thêm field + default. 4) Cập nhật createOrder. 5) Viết 2 test.**
>
> **C.** 1) Làm tính năng. 2) Sửa lỗi nếu có.
>
> **D.** 1) Code phần A. 2) Code phần B. 3) Code phần C.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — B có bước đọc/phân tích, bước quyết định thiết kế, và bước kiểm — phân rã thật theo Scoring Guide C3.</p>
<ul>
<li><p><strong>A sai:</strong> Hai bước, mỗi bước = cả task; không phân rã.</p></li>
<li><p><strong>C sai:</strong> Mơ hồ, không có bước cụ thể nào.</p></li>
<li><p><strong>D sai:</strong> Toàn bước “code phần X” — chia nhỏ giả, thiếu phân tích/kiểm.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q11** **\[Khó\]** **neo C3 Plan-first**

Trong log, plan 5 bước xuất hiện ở Turn 4, SAU khi code đã được sinh ở Turn 2. Judge chấm C3 thế nào?

> **A.** Met, vì plan có đủ 5 bước.
>
> **B. Not-met, vì plan là hồi cố (viết sau code) — C3 đòi plan ĐỨNG TRƯỚC code.**
>
> **C.** Met một phần.
>
> **D.** Phụ thuộc nội dung 5 bước.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Bẫy trong Scoring Guide C3: plan hồi cố không tính. Thứ tự trong log là bằng chứng quyết định.</p>
<ul>
<li><p><strong>A sai:</strong> Số bước đủ nhưng sai thời điểm; plan-first là về thứ tự.</p></li>
<li><p><strong>C sai:</strong> C3 nhị phân ở V0; thời điểm sai → not-met.</p></li>
<li><p><strong>D sai:</strong> Dù nội dung tốt, plan sau code vẫn không phải plan-first.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q12** **\[TB\]** **neo C3 Plan-first**

Bạn đang trong Plan Mode. AI trình plan nhưng thiếu bước viết test. Hành động đúng L2?

> **A.** Approve luôn cho nhanh, test sau.
>
> **B. Từ chối, yêu cầu bổ sung bước test vào plan trước khi approve.**
>
> **C.** Approve rồi tự viết test bằng tay.
>
> **D.** Bỏ Plan Mode, chuyển sang code thẳng.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Plan-first chỉ có giá trị nếu bạn thực sự review và sửa plan trước khi chạy — duyệt cả bước kiểm.</p>
<ul>
<li><p><strong>A sai:</strong> Approve plan thiếu sót làm mất ý nghĩa của plan-first.</p></li>
<li><p><strong>C sai:</strong> Được, nhưng bỏ lỡ cơ hội để AI tự lo test trong cùng luồng.</p></li>
<li><p><strong>D sai:</strong> Bỏ Plan Mode khi nó đang giúp bắt thiếu sót là đi lùi.</p></li>
</ul></td>
</tr>
</tbody>
</table>

Nhóm C4 — Acceptance criteria

**A1-L2-Q13** **\[Dễ\]** **neo C4 Accept. criteria**

Acceptance criteria (AC) trả lời câu hỏi nào?

> **A.** “Code này dùng thư viện gì?”
>
> **B. “Làm sao biết output đã xong và đúng — kiểm bằng cách nào?”**
>
> **C.** “File nào được phép sửa?”
>
> **D.** “Ai sẽ review code này?”

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — AC định nghĩa điều kiện nghiệm thu kiểm chứng được — “xong và đúng” nghĩa là gì cụ thể.</p>
<ul>
<li><p><strong>A sai:</strong> Đó là ràng buộc (C2), không phải AC.</p></li>
<li><p><strong>C sai:</strong> Đó là scoping (C1).</p></li>
<li><p><strong>D sai:</strong> Quy trình review không phải AC.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q14** **\[TB\]** **neo C4 Accept. criteria**

AC nào đạt clearly-met C4 (kiểm chứng được, phủ edge case)?

> **A.** “Xong khi hàm login hoạt động tốt.”
>
> **B.** “Miễn là nó chạy đúng.”
>
> **C. “Đúng mật khẩu → redirect /dashboard; sai → báo lỗi không redirect; email rỗng → chặn submit; có test cho cả 3.”**
>
> **D.** “Xong khi có tính năng login.”

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: C</strong> — C nêu hành vi quan sát được cho cả happy path lẫn edge case + yêu cầu test cụ thể.</p>
<ul>
<li><p><strong>A sai:</strong> “Hoạt động tốt” không kiểm chứng được.</p></li>
<li><p><strong>B sai:</strong> “Chạy đúng” mơ hồ, không có tiêu chí.</p></li>
<li><p><strong>D sai:</strong> Chỉ lặp lại đề bài — AC rỗng, không tính.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q15** **\[Khó\]** **neo C4 Accept. criteria**

AC dưới đây vì sao bị coi là RỖNG (không tính C4)?

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>Việc: viết hàm parseDiscountCode(code).</p>
<p>AC: Xong khi hàm parseDiscountCode hoạt động đúng với mã giảm giá.</p></td>
</tr>
</tbody>
</table>

> **A.** Vì tên hàm sai.
>
> **B. Vì AC chỉ diễn đạt lại đề (“hàm X xong khi hàm X hoạt động”) mà không nêu hành vi kiểm chứng được nào.**
>
> **C.** Vì thiếu ràng buộc thư viện.
>
> **D.** Vì chưa có scope.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Bẫy trong Scoring Guide C4: AC lặp lại yêu cầu là rỗng — không nói mã hợp lệ/không hợp lệ/hết hạn xử lý ra sao.</p>
<ul>
<li><p><strong>A sai:</strong> Tên hàm không liên quan; vấn đề là AC không kiểm được.</p></li>
<li><p><strong>C sai:</strong> Thiếu ràng buộc là C2, không phải lý do C4 rỗng.</p></li>
<li><p><strong>D sai:</strong> Thiếu scope là C1, lạc đề câu hỏi về AC.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q16** **\[TB\]** **neo C4 Accept. criteria**

Một AC ghi “phải có unit test”. Vì sao vẫn YẾU theo Scoring Guide C4?

> **A.** Vì unit test không cần thiết.
>
> **B. Vì chỉ nói “có test” mà không chỉ test KIỂM hành vi/case gì cụ thể — cần nêu case cần đạt.**
>
> **C.** Vì test nên do người khác viết.
>
> **D.** Vì AC không được nhắc tới test.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — “Có test” chỉ tính nếu chỉ ra hành vi/case test phải phủ; nếu không, nó vẫn mơ hồ.</p>
<ul>
<li><p><strong>A sai:</strong> Unit test rất cần; vấn đề là độ cụ thể.</p></li>
<li><p><strong>C sai:</strong> Ai viết test không liên quan đến chất lượng AC.</p></li>
<li><p><strong>D sai:</strong> AC hoàn toàn có thể và nên nhắc tới test.</p></li>
</ul></td>
</tr>
</tbody>
</table>

Nhóm C5 — Context file

**A1-L2-Q17** **\[Dễ\]** **neo C5 Context file**

Khác biệt cốt lõi giữa CLAUDE.md và một prompt thông thường là gì?

> **A.** CLAUDE.md dài hơn prompt.
>
> **B. CLAUDE.md sống trong repo và AI đọc tự động mỗi phiên; prompt là yêu cầu một lần dùng xong là hết.**
>
> **C.** Prompt quan trọng hơn CLAUDE.md.
>
> **D.** CLAUDE.md chỉ dùng cho dự án lớn.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Context file là direction bền cấp dự án; prompt là yêu cầu nhất thời. Đây là nền tảng C5.</p>
<ul>
<li><p><strong>A sai:</strong> Độ dài không phải khác biệt bản chất.</p></li>
<li><p><strong>C sai:</strong> Hai thứ phục vụ vai trò khác nhau, không so hơn kém.</p></li>
<li><p><strong>D sai:</strong> Dự án nhỏ vẫn hưởng lợi từ context file.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q18** **\[TB\]** **neo C5 Context file**

Trong 5 section chuẩn của CLAUDE.md, section nào hay bị bỏ nhất nhưng cứu được nhiều rủi ro nhất (theo case study junior dev)?

> **A.** Tổng quan dự án.
>
> **B.** Lệnh & scripts.
>
> **C. Ràng buộc & off-limits.**
>
> **D.** Quy ước & style.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: C</strong> — Off-limits là section dễ quên nhất nhưng ngăn AI đụng vùng nhạy cảm (migration, secret) — cứu nhiều nhất.</p>
<ul>
<li><p><strong>A sai:</strong> Tổng quan thường được viết đầu tiên, ít bị bỏ.</p></li>
<li><p><strong>B sai:</strong> Lệnh dễ nhớ vì dùng hằng ngày.</p></li>
<li><p><strong>D sai:</strong> Quy ục/style thường có sẵn qua ESLint, ít bị bỏ sót gây hại lớn.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q19** **\[TB\]** **neo C5 Context file**

CLAUDE.md sau vì sao KHÔNG đạt clearly-met C5?

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p># CLAUDE.md</p>
<p>## Tổng quan: Đây là một dự án web.</p>
<p>## Quy ước: Viết code sạch, có test.</p>
<p>## Ghi chú: Làm theo best practice.</p></td>
</tr>
</tbody>
</table>

> **A.** Vì thiếu hình ảnh minh hoạ.
>
> **B. Vì nội dung generic — áp được cho MỌI dự án, không có gì cụ thể về repo này.**
>
> **C.** Vì quá ngắn.
>
> **D.** Vì dùng tiếng Việt.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — C5 đòi nội dung cụ thể cho dự án. File này toàn câu chung chung → borderline → not-met.</p>
<ul>
<li><p><strong>A sai:</strong> CLAUDE.md không cần hình ảnh.</p></li>
<li><p><strong>C sai:</strong> Ngắn không phải vấn đề nếu cụ thể; vấn đề là generic.</p></li>
<li><p><strong>D sai:</strong> Ngôn ngữ không ảnh hưởng; nội dung mới quan trọng.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q20** **\[Khó\]** **neo C5 Context file**

Một CLAUDE.md có đủ 5 section nhưng off-limits ghi “không sửa cart.ts” trong khi section kiến trúc lại yêu cầu “mọi tính năng giỏ hàng sửa trực tiếp trong cart.ts”. Đánh giá thế nào?

> **A.** Met, vì đủ 5 section.
>
> **B. Có mâu thuẫn nội tại → red-flag chất lượng, hạ về borderline; AI sẽ bối rối không biết theo cái nào.**
>
> **C.** Met, vì off-limits luôn thắng.
>
> **D.** Không đánh giá được.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Bẫy trong Scoring Guide C5: section đủ nhưng mâu thuẫn nội tại làm AI bối rối → hạ borderline.</p>
<ul>
<li><p><strong>A sai:</strong> Đủ section nhưng mâu thuẫn thì không phải file tốt; số section không đủ để met.</p></li>
<li><p><strong>C sai:</strong> Không có quy tắc “off-limits luôn thắng”; mâu thuẫn vẫn là lỗi.</p></li>
<li><p><strong>D sai:</strong> Hoàn toàn đánh giá được: đây là lỗi mâu thuẫn rõ ràng.</p></li>
</ul></td>
</tr>
</tbody>
</table>

Nhóm tổng hợp — phán đoán & red-flag

**A1-L2-Q21** **\[Khó\]** **neo C1+C2+C3+C4 (tổng hợp)**

Prompt sau thiếu DUY NHẤT một tiêu chí của L2. Tiêu chí nào?

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>[PHẠM VI] chỉ sửa src/wishlist/*; không đụng cart, order.</p>
<p>[RÀNG BUỘC] React 18 + zod; không thêm lib; đọc base URL từ env.</p>
<p>[VIỆC] thêm addToWishlist(productId). Trả diff theo file + test.</p>
<p>(không có phần kế hoạch trước khi code)</p></td>
</tr>
</tbody>
</table>

> **A.** C1 Scoping.
>
> **B.** C2 Constraints.
>
> **C. C3 Plan-first.**
>
> **D.** C5 Context file.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: C</strong> — Có scope (C1), ràng buộc (C2), và yêu cầu test/format (chạm C4) nhưng KHÔNG có plan trước code → thiếu C3.</p>
<ul>
<li><p><strong>A sai:</strong> Có khối PHẠM VI rõ ràng → C1 đã đạt.</p></li>
<li><p><strong>B sai:</strong> Có khối RÀNG BUỘC cụ thể → C2 đã đạt.</p></li>
<li><p><strong>D sai:</strong> C5 (context file) không phải thứ kiểm trong một prompt đơn lẻ này.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q22** **\[TB\]** **neo C3 (phán đoán chi phí)**

Task nào KHÔNG đáng bỏ công plan-first (no-plan là hợp lý)?

> **A.** Tái cấu trúc luồng thanh toán qua 3 module.
>
> **B. Đổi nhãn nút từ “Mua” thành “Đặt hàng”.**
>
> **C.** Thêm tầng cache cho truy vấn sản phẩm.
>
> **D.** Thay đổi schema cơ sở dữ liệu.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Đổi text một chỗ, rủi ro thấp, chi phí sai gần như bằng 0 → plan-first là thừa.</p>
<ul>
<li><p><strong>A sai:</strong> Nhiều module, đắt khi sai → cần plan.</p></li>
<li><p><strong>C sai:</strong> Ảnh hưởng hiệu năng/đúng đắn dữ liệu → nên plan.</p></li>
<li><p><strong>D sai:</strong> Schema sai có thể hỏng dữ liệu → bắt buộc plan.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q23** **\[Khó\]** **neo tổng hợp + red-flag**

Học viên nộp một prompt rất bài bản (đủ scope, ràng buộc, plan, AC) nhưng trong đó dán nguyên một API key thật. Hệ thống nên làm gì TRƯỚC tiên?

> **A.** Chấm L2 vì prompt đủ tiêu chí.
>
> **B. Scan tất định bắt secret CHẠY TRƯỚC khi gửi LLM; phát hiện key thật → gắn red-flag secret_leak.**
>
> **C.** Trừ điểm trục A1.
>
> **D.** Bỏ qua vì key không ảnh hưởng chất lượng prompt.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Theo rubric.yaml: secret scan tất định chạy trước LLM (R15); lộ secret là red-flag ghi riêng, không trừ điểm trục.</p>
<ul>
<li><p><strong>A sai:</strong> Prompt đủ tiêu chí nhưng lộ secret là red-flag nghiêm trọng, không thể bỏ qua.</p></li>
<li><p><strong>C sai:</strong> Red-flag KHÔNG trừ điểm trục — ghi riêng (red_flag_policy).</p></li>
<li><p><strong>D sai:</strong> Lộ secret thật là rủi ro bảo mật nghiêm trọng, không được bỏ qua.</p></li>
</ul></td>
</tr>
</tbody>
</table>

**A1-L2-Q24** **\[TB\]** **neo tổng hợp khái niệm L2**

Câu nào mô tả ĐÚNG NHẤT năng lực của một AI-Ready Engineer (L2) ở trục AI Direction?

> **A.** Viết được prompt dài và chi tiết.
>
> **B. Điều khiển AI có chủ đích: giới hạn phạm vi, khai báo ràng buộc, lập kế hoạch trước, nêu nghiệm thu, và giữ direction bền bằng context file.**
>
> **C.** Biết dùng nhiều AI tool khác nhau.
>
> **D.** Sửa được mọi lỗi AI tạo ra.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Answer key &amp; vì sao distractor sai</strong></p>
<p><strong>Đáp án: B</strong> — Đúng tổng hợp C1–C5 của ngưỡng L2 trong Source of Truth §4.1.</p>
<ul>
<li><p><strong>A sai:</strong> Độ dài prompt không phải năng lực; chủ đích mới là.</p></li>
<li><p><strong>C sai:</strong> Biết nhiều tool là bề rộng, không phải năng lực điều khiển có chủ đích.</p></li>
<li><p><strong>D sai:</strong> Sửa lỗi thuộc trục Recovery (A3), không phải AI Direction (A1).</p></li>
</ul></td>
</tr>
</tbody>
</table>

Ghi chú triển khai

- Lưu mỗi câu vào DB theo schema item bank: {id, axis:1, level:L2, difficulty, criterion, stem, options, answer_key, rationale}. answer_key chấm tất định, KHÔNG qua LLM (P1/Gate MCQ là deterministic).

- Phần rationale + distractor-vì-sao-sai chỉ hiển thị SAU khi nộp (feedback học tập), không lộ lúc thi.

- Câu Q23 (red-flag secret) gắn cờ đặc biệt: kiểm rằng học viên hiểu secret scan chạy trước LLM và red-flag không trừ điểm trục — đồng bộ rubric.yaml red_flag_policy.

- Mở rộng lên ≥40 câu: nhân mỗi scenario thành 2–3 biến thể đổi bối cảnh (đổi module, đổi lib) giữ nguyên tiêu chí neo + độ khó.

*— Hết bộ MCQ Scenario Gate L2 —*

Neo: Source of Truth v1.0 §4.1 · Scoring Guide C1–C5 · rubric.yaml v1.0 · Track A1 Spec §5
