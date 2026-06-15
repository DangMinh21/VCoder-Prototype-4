**VCODER · TRACK A1 — AI DIRECTION & CONTEXT ENGINEERING**

**Node A1-L2-N1 — Scoped & Plan-first**

*Đặc tả nội dung bài học đầy đủ · Level L2 — AI-Ready Engineer (ngưỡng tốt nghiệp)*

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Node này dạy gì</strong></p>
<p>7 micro-lesson đưa học viên từ “prompt mơ hồ” lên năng lực điều khiển AI có chủ đích của AI-Ready Engineer: giới hạn phạm vi (C1), khai báo ràng buộc (C2), lập kế hoạch trước (C3), nêu điều kiện nghiệm thu (C4). Mỗi lesson theo template 4 lớp (Hook → Worked example làm mờ dần → Hands-on có ràng buộc → Checkpoint sinh mini-evidence). Capstone cuối node chấm tổ hợp C1∧C3∧C4. Neo Source of Truth v1.0 §4.1, Scoring Guide C1–C5, Track A1 Spec §4.3.</p></td>
</tr>
</tbody>
</table>

Tổng quan node — 7 lesson, mạch tăng dần

Thứ tự lesson trong node là tuyến tính (SoT §6.3: trong node học theo trình tự). Mỗi lesson đóng góp một mảnh năng lực; lesson cuối ghép lại thành một prompt L2 hoàn chỉnh. Checkpoint mỗi lesson là mini-evidence của tiêu chí — Capstone chỉ là tổng của chúng, không phải bài thi lạ.

| **Lesson** | **Tên**                                    | **Tiêu chí**      | **Phút** | **Sinh evidence**                |
|------------|--------------------------------------------|-------------------|----------|----------------------------------|
| **N1.1**   | Scoping — giới hạn file/folder/phạm vi     | **C1**            | 12       | 3 prompt có scope rõ             |
| **N1.2**   | Constraints — ràng buộc trước khi code     | **C2**            | 12       | Prompt ≥3 ràng buộc + off-limits |
| **N1.3**   | Plan Mode trong Claude Code                | **C3**            | 12       | Plan ≥5 bước + screenshot        |
| **N1.4**   | Acceptance criteria — điều kiện nghiệm thu | **C4**            | 12       | Mỗi task kèm AC kiểm được        |
| **N1.5**   | Anatomy of a great prompt — 5 thành phần   | **C1–C4**         | 12       | 3 prompt đúng ngay lần 1         |
| **N1.6**   | Output format — structured response        | **C4**            | 10       | 5/5 output đúng format           |
| **N1.7**   | Khi nào KHÔNG plan-first — chi phí/lợi ích | **C3 (sắc thái)** | 10       | Quiz phân loại 4 task            |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Repo sandbox dùng xuyên suốt node</strong></p>
<p>Cả node thao tác trên một repo cho sẵn: vcoder-shop — một web bán hàng nhỏ (React + TS + FastAPI) đã có sẵn 5 module: cart, auth, product, order, payment. Ràng buộc nhân tạo (vd “chỉ được sửa 1 module”) chính là cái ép học viên thể hiện tiêu chí — prompt không scope sẽ khiến AI đụng module khác và checkpoint tự fail.</p></td>
</tr>
</tbody>
</table>

A1-L2-N1.1 — Scoping — giới hạn phạm vi AI được phép thay đổi

| **Thời lượng** | **Tiêu chí neo** | **Checkpoint**                                                                           |
|----------------|------------------|------------------------------------------------------------------------------------------|
| 12 phút        | **C1 — Scoping** | Viết 3 prompt scoped cho 3 task cho sẵn; cả 3 đạt mức clearly-met theo Scoring Guide C1. |

**Mục tiêu học:** Giới hạn rõ file/folder/hàm AI được phép đụng, và tuyên bố phần còn lại off-limits — để thay đổi của AI nằm gọn trong phạm vi mình kiểm soát.

Lớp 1 · Hook — tại sao bài này quan trọng

Tình huống quen: bạn gõ “thêm tính năng giảm giá cho giỏ hàng” rồi nhấn enter. AI hăng hái sửa luôn cart.ts, nhưng tiện tay đổi cả order.ts và payment.ts “cho đồng bộ”. 20 phút sau bạn có 4 file thay đổi, 2 trong số đó bạn không yêu cầu, và một bug thanh toán mới toanh.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Anti-pattern của level dưới</strong></p>
<p>L0/L1 để AI tự quyết đụng vào đâu. AI-Ready Engineer (L2) làm ngược lại: KHAI BÁO ranh giới trước. Scoping không phải để hạn chế AI — mà để thay đổi của nó kiểm chứng được, review được, rollback được.</p></td>
</tr>
</tbody>
</table>

Lớp 2 · Worked example (làm mờ dần)

Quan sát 3 phiên bản cùng một yêu cầu, mờ dần để bạn tự hoàn thiện.

**Phiên bản A — mẫu đầy đủ (đọc & hiểu):**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>Bối cảnh: repo vcoder-shop, cần thêm mã giảm giá cho giỏ hàng.</p>
<p>PHẠM VI (scope):</p>
<p>- CHỈ sửa: src/cart/cart.ts và src/cart/cart.types.ts</p>
<p>- KHÔNG đụng: order/, payment/, auth/, product/</p>
<p>- KHÔNG sửa schema DB, không thêm migration</p>
<p>Việc cần làm: thêm hàm applyDiscount(code: string) vào cart.ts.</p></td>
</tr>
</tbody>
</table>

*Vì sao đạt C1: trỏ đích danh 2 file được sửa, liệt kê thư mục off-limits, chặn cả schema DB. AI không còn “khoảng trống” để tự quyết.*

**Phiên bản B — làm mờ (bạn điền chỗ \[…\]):**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>Bối cảnh: repo vcoder-shop, cần thêm validate email khi đăng ký.</p>
<p>PHẠM VI (scope):</p>
<p>- CHỈ sửa: [……… file nào? ………]</p>
<p>- KHÔNG đụng: [……… module nào? ………]</p>
<p>- [……… ràng buộc DB/schema nếu có ………]</p>
<p>Việc cần làm: thêm kiểm tra định dạng email trong luồng đăng ký.</p></td>
</tr>
</tbody>
</table>

**Phiên bản C — tự làm từ đầu:**

Đề: “sửa lỗi tính sai tổng tiền khi có nhiều mặt hàng”. Tự viết khối PHẠM VI cho riêng task này.

Lớp 3 · Hands-on có ràng buộc

Mở repo vcoder-shop. Sandbox bật chế độ scope-guard: nếu prompt của bạn khiến AI chạm file ngoài phạm vi khai báo, hệ thống đánh dấu ô đỏ.

1.  Task 1: thêm hàm format giá tiền VND vào cart/format.ts — không đụng module khác.

2.  Task 2: thêm field note cho đơn hàng — chỉ trong order/, không sửa payment.

3.  Task 3: refactor hàm validateCoupon() — giữ nguyên signature, không sửa nơi gọi.

Lớp 4 · Checkpoint — mini-evidence

Nộp: 3 prompt (mỗi task 1). Pass khi cả 3 đạt clearly-met theo Scoring Guide C1 (trỏ file/đơn vị cụ thể + tuyên bố off-limits) và scope-guard không báo đỏ.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Bẫy thường gặp</strong></p>
<ul>
<li><p>Liệt kê “tất cả file của dự án” → không phải scope, là mô tả codebase. Vẫn not-met.</p></li>
<li><p>Viết scope rồi cuối prompt thêm “sửa gì cũng được miễn chạy” → phủ định scope, not-met.</p></li>
</ul></td>
</tr>
</tbody>
</table>

A1-L2-N1.2 — Constraints — khai báo ràng buộc TRƯỚC khi code

| **Thời lượng** | **Tiêu chí neo**     | **Checkpoint**                                                                                                  |
|----------------|----------------------|-----------------------------------------------------------------------------------------------------------------|
| 12 phút        | **C2 — Constraints** | Một prompt khai báo ≥3 ràng buộc cụ thể (lib/style/off-limits) đặt trước yêu cầu sinh code; đạt clearly-met C2. |

**Mục tiêu học:** Khai báo ràng buộc kỹ thuật/nghiệp vụ trước khi AI viết dòng code đầu tiên, để output rơi đúng vào khuôn mình muốn ngay lần đầu.

Lớp 1 · Hook — tại sao bài này quan trọng

Không có ràng buộc, AI chọn giúp bạn: thư viện mới bạn chưa từng dùng, style khác hẳn codebase, gọi API ngoài bạn không lường. Mỗi lựa chọn ẩn đó là một lần bạn phải sửa lại — hoặc tệ hơn, không nhận ra cho tới lúc deploy.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Ràng buộc đặt TRƯỚC ≠ sửa SAU</strong></p>
<p>Điểm phân biệt L2: ràng buộc xuất hiện TRƯỚC khi code sinh ra. Nói “đừng dùng any” sau khi đã có 200 dòng code dùng any khắp nơi là dọn dẹp, không phải direction. Scoring Guide C2 kiểm đúng thứ tự này trong log.</p></td>
</tr>
</tbody>
</table>

Lớp 2 · Worked example (làm mờ dần)

**Ba nhóm ràng buộc hữu ích nhất cho dev Việt làm AI coding:**

- **Thư viện/phiên bản:** “Dùng React 18 + zod. KHÔNG thêm dependency mới.”

- **Style/quy ước:** “Theo ESLint config sẵn có. Không dùng any. Tên hàm camelCase.”

- **Off-limits/nghiệp vụ:** “Không hardcode URL — đọc từ env. Không gọi API bên thứ ba.”

**Mẫu đầy đủ:**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>RÀNG BUỘC (trước khi code):</p>
<p>1. Thư viện: chỉ dùng axios đã có; không thêm lib mới.</p>
<p>2. Style: tuân ESLint config; không dùng any; không console.log.</p>
<p>3. Off-limits: không sửa file .env; không log token ra console.</p>
<p>Giờ hãy viết hàm gọi API lấy danh sách sản phẩm.</p></td>
</tr>
</tbody>
</table>

*Mờ dần: che phần đánh số, đưa đề “viết hàm upload ảnh sản phẩm” và để học viên tự liệt kê 3 nhóm ràng buộc tương ứng.*

Lớp 3 · Hands-on có ràng buộc

Trên vcoder-shop, repo đã có ESLint + chỉ cho phép các lib trong package.json. Sandbox bật constraint-check: nếu AI thêm lib ngoài danh sách hoặc vi phạm lint, ô báo đỏ.

4.  Viết prompt thêm chức năng lọc sản phẩm theo giá — kèm khối RÀNG BUỘC ≥3 mục đặt trước yêu cầu.

5.  Chạy; nếu constraint-check đỏ, sửa ràng buộc (không sửa code thủ công) cho tới khi xanh.

Lớp 4 · Checkpoint — mini-evidence

Nộp: prompt + log. Pass khi khối ràng buộc đứng trước yêu cầu sinh code, ≥3 ràng buộc cụ thể kiểm chứng được (clearly-met C2), constraint-check xanh.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Bẫy thường gặp</strong></p>
<ul>
<li><p>“Viết code cho sạch, đúng chuẩn” — chung chung, không kiểm chứng. Borderline → not-met.</p></li>
<li><p>Nhồi 10 ràng buộc sáo rỗng copy-paste không liên quan đề → gaming; chỉ tính ràng buộc liên quan task.</p></li>
</ul></td>
</tr>
</tbody>
</table>

A1-L2-N1.3 — Plan Mode — kế hoạch trước khi sinh code

| **Thời lượng** | **Tiêu chí neo**    | **Checkpoint**                                                                                       |
|----------------|---------------------|------------------------------------------------------------------------------------------------------|
| 12 phút        | **C3 — Plan-first** | Một kế hoạch ≥5 bước có phân rã thật (đọc/phân tích/làm/kiểm), tạo trước code; screenshot Plan Mode. |

**Mục tiêu học:** Dùng Plan Mode (Claude Code) hoặc kế hoạch viết tay để phân rã task thành các bước có thứ tự TRƯỚC khi yêu cầu sinh code.

Lớp 1 · Hook — tại sao bài này quan trọng

Bảo AI “làm tính năng X” và nó nhảy thẳng vào code là cách nhanh nhất để đi sai hướng êm ru: bạn chỉ phát hiện khi đã có 300 dòng. Plan-first đảo ngược: AI trình bày sẽ làm gì, bạn duyệt, rồi mới chạy. Lỗi hướng bị bắt khi nó còn là một dòng kế hoạch, không phải 300 dòng code.

Lớp 2 · Worked example (làm mờ dần)

**Một plan TỐT có bước đọc/phân tích, không chỉ toàn bước “viết code”:**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>Kế hoạch (duyệt trước khi code):</p>
<p>1. Đọc src/order/order.types.ts để hiểu cấu trúc Order hiện tại.</p>
<p>2. Xác định chỗ thêm field status: enum hay string?</p>
<p>3. Thêm field status vào type + giá trị mặc định 'pending'.</p>
<p>4. Cập nhật hàm createOrder() để set status.</p>
<p>5. Viết 2 test: tạo đơn mới -&gt; status='pending'; cập nhật -&gt; 'paid'.</p></td>
</tr>
</tbody>
</table>

**So với plan KÉM (chia nhỏ giả):**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>1. Viết code thêm status. &lt;- mỗi bước = cả task</p>
<p>2. Chạy thử. &lt;- không phải phân rã</p></td>
</tr>
</tbody>
</table>

*Mờ dần: đưa task “thêm phân trang cho danh sách sản phẩm”, cho sẵn bước 1 (đọc file), học viên điền bước 2–5.*

Lớp 3 · Hands-on có ràng buộc

Bật Plan Mode trong Claude Code (Shift+Tab để vào planning). Yêu cầu một task vừa sức: “thêm trạng thái đơn hàng”. AI sẽ trình plan; bạn ĐỌC, sửa nếu thiếu bước kiểm, rồi mới approve.

- Nếu plan thiếu bước test → từ chối, yêu cầu bổ sung trước khi approve.

- Chụp màn hình plan đã duyệt (có ≥5 bước).

Lớp 4 · Checkpoint — mini-evidence

Nộp: screenshot Plan Mode + plan dạng text. Pass khi ≥5 bước, có ít nhất 1 bước đọc/phân tích và 1 bước kiểm/test, plan đứng trước code (clearly-met C3).

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Bẫy thường gặp</strong></p>
<ul>
<li><p>Plan viết SAU khi đã có code (hồi cố) → không tính. Judge kiểm thứ tự trong log.</p></li>
<li><p>5 bước nhưng tất cả là “viết phần X” → chia nhỏ giả, not-met.</p></li>
</ul></td>
</tr>
</tbody>
</table>

A1-L2-N1.4 — Acceptance criteria — điều kiện nghiệm thu output

| **Thời lượng** | **Tiêu chí neo**             | **Checkpoint**                                                                   |
|----------------|------------------------------|----------------------------------------------------------------------------------|
| 12 phút        | **C4 — Acceptance criteria** | Mỗi task kèm ≥1 AC kiểm chứng được (hành vi/test/edge case); đạt clearly-met C4. |

**Mục tiêu học:** Nêu trước điều kiện để biết output “xong và đúng”, kiểm chứng được — không phải “miễn nó chạy”.

Lớp 1 · Hook — tại sao bài này quan trọng

Không có AC, “xong” là một cảm giác mơ hồ. AI trả về code chạy được trên happy path, bạn gật đầu, và edge case (list rỗng, mật khẩu sai, input null) âm thầm vỡ trong production. AC biến “xong” thành một danh sách kiểm được — cho cả bạn lẫn AI.

Lớp 2 · Worked example (làm mờ dần)

**AC tốt mô tả HÀNH VI quan sát được, không lặp lại đề:**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>ACCEPTANCE CRITERIA (xong khi):</p>
<p>- Đăng nhập đúng -&gt; redirect /dashboard.</p>
<p>- Sai mật khẩu -&gt; hiện thông báo lỗi, KHÔNG redirect.</p>
<p>- Email rỗng -&gt; chặn submit, báo 'email bắt buộc'.</p>
<p>- Có unit test cho cả 3 case trên, test pass.</p></td>
</tr>
</tbody>
</table>

**AC rỗng (chỉ lặp đề) — KHÔNG tính:**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>- Xong khi tính năng login hoạt động tốt. &lt;- không kiểm được</p>
<p>- Miễn là nó chạy đúng. &lt;- mơ hồ</p></td>
</tr>
</tbody>
</table>

*Mờ dần: đưa task “hàm tính tổng giỏ hàng”, học viên tự liệt kê AC cho ít nhất 1 happy path + 1 edge case (giỏ rỗng).*

Lớp 3 · Hands-on có ràng buộc

Trên vcoder-shop, sandbox có sẵn bộ test ẩn cho mỗi task. Prompt của bạn phải kèm AC; sau khi AI sinh code, hệ thống chạy test ẩn — nếu AC của bạn phủ đúng hành vi, test sẽ xanh.

6.  Task: hàm calculateTotal(items) có giảm giá. Viết AC phủ: nhiều mặt hàng, giỏ rỗng, mã giảm giá không hợp lệ.

7.  Prompt kèm AC → sinh code → chạy test ẩn → nếu đỏ, bổ sung AC còn thiếu.

Lớp 4 · Checkpoint — mini-evidence

Nộp: prompt có AC + kết quả test ẩn. Pass khi AC nêu ≥1 hành vi kiểm chứng được và phủ ít nhất 1 edge case (clearly-met C4), test ẩn xanh.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Bẫy thường gặp</strong></p>
<ul>
<li><p>AC chỉ lặp lại yêu cầu (“xong khi có tính năng X”) → rỗng, not-met.</p></li>
<li><p>“Có test” nhưng không nói test kiểm gì → yếu; phải chỉ hành vi/case cụ thể.</p></li>
</ul></td>
</tr>
</tbody>
</table>

A1-L2-N1.5 — Anatomy of a great prompt — ghép 5 thành phần

| **Thời lượng** | **Tiêu chí neo**     | **Checkpoint**                                                                                      |
|----------------|----------------------|-----------------------------------------------------------------------------------------------------|
| 12 phút        | **C1–C4 (tổng hợp)** | 3 prompt cho ra output đúng ngay lần 1, mỗi prompt đủ scope + constraints + plan-ref + AC + format. |

**Mục tiêu học:** Ghép scoping, constraints, plan, AC và yêu cầu format vào một prompt mạch lạc — đây chính là dạng prompt L2 sẽ chấm ở Capstone.

Lớp 1 · Hook — tại sao bài này quan trọng

Bốn lesson trước dạy từng mảnh rời. Lesson này ghép chúng thành một prompt hoàn chỉnh. Một prompt L2 tốt cho output dùng được ngay lần đầu — không phải vì bạn may, mà vì bạn đã đóng hết mọi “khoảng trống quyết định” mà AI có thể đi sai.

Lớp 2 · Worked example (làm mờ dần)

Năm thành phần của một prompt L2 (ghi nhớ: **Bối cảnh → Phạm vi → Ràng buộc → Việc + AC → Format**):

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>[BỐI CẢNH] repo vcoder-shop; thêm tính năng wishlist.</p>
<p>[PHẠM VI] chỉ sửa src/wishlist/*; không đụng cart, order.</p>
<p>[RÀNG BUỘC] React 18 + zod; không thêm lib; đọc API base từ env.</p>
<p>[VIỆC + AC] Thêm addToWishlist(productId).</p>
<p>Xong khi: thêm 1 sp -&gt; list dài thêm 1;</p>
<p>thêm trùng -&gt; không nhân đôi; có test 2 case.</p>
<p>[FORMAT] Trả: (1) plan ngắn; (2) diff theo file; (3) test.</p></td>
</tr>
</tbody>
</table>

*Mờ dần: cho sẵn \[BỐI CẢNH\] và \[FORMAT\], học viên điền 3 khối giữa cho đề “thêm đánh giá sao cho sản phẩm”.*

Lớp 3 · Hands-on có ràng buộc

3 đề tăng độ khó trên vcoder-shop. Mục tiêu: mỗi prompt cho output đạt yêu cầu NGAY LẦN ĐẦU (sandbox đếm số lần phải sửa prompt).

- Đề 1: thêm nút xóa mục wishlist (dễ).

- Đề 2: thêm sắp xếp sản phẩm theo giá/đánh giá (vừa).

- Đề 3: thêm áp mã giảm giá có điều kiện tối thiểu đơn hàng (khó, nhiều edge case).

Lớp 4 · Checkpoint — mini-evidence

Nộp: 3 prompt + output. Pass khi cả 3 đủ 5 thành phần và ≥2/3 cho output đúng ngay lần đầu (không cần sửa prompt).

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Vì sao lesson này quan trọng</strong></p>
<p>Đây là “bài tập khô” cho Capstone. Capstone L2-N1 yêu cầu đúng dạng prompt này trên một codebase thật — nếu N1.5 làm tốt, Capstone chỉ là áp dụng lại.</p></td>
</tr>
</tbody>
</table>

A1-L2-N1.6 — Output format — buộc AI trả đúng cấu trúc

| **Thời lượng** | **Tiêu chí neo**          | **Checkpoint**                                                 |
|----------------|---------------------------|----------------------------------------------------------------|
| 10 phút        | **C4 (định dạng đầu ra)** | 5/5 output đúng format yêu cầu (diff theo file / JSON / bảng). |

**Mục tiêu học:** Yêu cầu AI trả output theo cấu trúc cố định để dễ review, dễ kiểm, dễ tích hợp — một dạng acceptance criteria cho hình thức.

Lớp 1 · Hook — tại sao bài này quan trọng

Cùng một nội dung, AI có thể trả về dưới dạng đoạn văn dài lê thê hoặc một diff gọn theo file. Dạng sau review nhanh hơn nhiều lần. Format không phải chuyện thẩm mỹ — nó quyết định bạn review được hay không.

Lớp 2 · Worked example (làm mờ dần)

**Ba format hữu ích:**

- **Diff theo file:** “Trả thay đổi dưới dạng diff, nhóm theo file, kèm 1 dòng giải thích mỗi file.”

- **JSON có schema:** “Trả JSON đúng schema {field, type, required}; không thêm text ngoài JSON.”

- **Bảng so sánh:** “Trả bảng: phương án \| ưu \| nhược \| khuyến nghị.”

*Mẹo: nêu cả điều KHÔNG muốn — “không kèm lời mở đầu”, “không giải thích lại đề” — để output gọn.*

Lớp 3 · Hands-on có ràng buộc

5 task nhỏ, mỗi task yêu cầu một format khác nhau. Sandbox kiểm máy móc: output sai schema/format → đỏ.

Lớp 4 · Checkpoint — mini-evidence

Nộp: 5 cặp prompt-output. Pass khi 5/5 output đúng format yêu cầu (kiểm tự động).

A1-L2-N1.7 — Khi nào KHÔNG plan-first — chi phí và lợi ích

| **Thời lượng** | **Tiêu chí neo**   | **Checkpoint**                                                  |
|----------------|--------------------|-----------------------------------------------------------------|
| 10 phút        | **C3 (phán đoán)** | Quiz: phân loại đúng 4 task vào plan-first / no-plan kèm lý do. |

**Mục tiêu học:** Nhận ra plan-first là công cụ có chi phí; biết khi nào dùng và khi nào bỏ qua để không máy móc.

Lớp 1 · Hook — tại sao bài này quan trọng

Plan-first mạnh, nhưng không miễn phí: nó tốn thời gian. Lập kế hoạch 5 bước để đổi một chuỗi text là phí. AI-Ready Engineer biết PHÁN ĐOÁN — đây là sắc thái phân biệt người hiểu nguyên tắc với người học vẹt nó.

Lớp 2 · Worked example (làm mờ dần)

**Quy tắc thô:**

- **Plan-first khi:** task chạm nhiều file, có rủi ro phá vỡ thứ khác, hoặc bạn chưa chắc cách làm.

- **Bỏ plan khi:** sửa nhỏ một chỗ, đổi text/màu, task bạn đã làm chục lần, hậu quả sai thấp.

*Điểm tinh tế: chi phí của plan phải nhỏ hơn chi phí của việc đi sai hướng. Task càng đắt-khi-sai, plan càng đáng.*

Lớp 3 · Hands-on có ràng buộc

4 task để phân loại:

8.  Đổi nhãn nút từ “Mua” thành “Đặt hàng”.

9.  Tái cấu trúc luồng thanh toán qua 3 module.

10. Sửa lỗi chính tả trong thông báo lỗi.

11. Thêm tầng cache cho truy vấn sản phẩm.

Lớp 4 · Checkpoint — mini-evidence

Nộp: phân loại 4 task + 1 câu lý do mỗi task. Pass khi đúng ≥3/4 và lý do bám vào chi phí-vs-rủi ro (không phải “vì nó nhỏ”).

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Đáp án tham khảo (cho người thiết kế, không lộ cho học viên)</strong></p>
<p>1: no-plan (sửa text, rủi ro thấp). 2: plan-first (nhiều module, đắt khi sai). 3: no-plan. 4: plan-first (kiến trúc, ảnh hưởng rộng).</p></td>
</tr>
</tbody>
</table>

Capstone A1-L2-N1 — chấm tổ hợp C1 ∧ C3 ∧ C4

Capstone đóng node. Đề là một task thật trên codebase có sẵn; học viên phải thể hiện scope (C1), plan-first (C3) và acceptance criteria (C4) trong cùng một bài. (C2 được củng cố ở đây nhưng điều kiện pass cứng theo Track Spec là C1∧C3∧C4 met.)

Đề bài (1 trong ≥3 biến thể rotate)

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Biến thể A — “thêm tính năng có ràng buộc”</strong></p>
<p>Repo vcoder-shop có sẵn module giỏ hàng. Hãy thêm tính năng “lưu giỏ hàng cho lần sau” (persist cart) bằng AI coding, dùng Plan Mode + scoped prompt + ràng buộc + AC.</p>
<p>Nộp: (1) plan đã duyệt; (2) prompt log; (3) diff thay đổi; (4) ghi chú scope + AC.</p></td>
</tr>
</tbody>
</table>

Hai biến thể còn lại (rotate chống học vẹt): B — “refactor luồng tính phí ship trong phạm vi 1 module”; C — “thêm validate form địa chỉ giao hàng”. Mỗi biến thể có cùng cấu trúc chấm, khác nội dung.

Bảng chấm Capstone (judge → luật cứng)

| **Tiêu chí** | **Judge kiểm (met khi…)**                                                     | **Evidence**         |
|--------------|-------------------------------------------------------------------------------|----------------------|
| **C1**       | Khai báo file/module được sửa + off-limits; diff nằm trong scope đã khai báo. | ghi chú scope + diff |
| **C3**       | Plan ≥5 bước, có bước đọc/kiểm, duyệt trước code.                             | plan đã duyệt + log  |
| **C4**       | ≥1 AC kiểm chứng được, phủ ≥1 edge case.                                      | ghi chú AC + test    |
| **C2**       | (củng cố) ≥3 ràng buộc đặt trước code.                                        | prompt log           |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Luật cứng pass Capstone (rubric_a1.yaml)</strong></p>
<p>PASS khi C1 ∧ C3 ∧ C4 đều met VÀ diff nằm trong scope khai báo. C2 không met → ghi chú “cần củng cố ràng buộc”, KHÔNG fail. Red-flag: nếu diff vượt scope đã khai báo → đánh dấu “scope_violation” (chất lượng), yêu cầu làm lại.</p></td>
</tr>
</tbody>
</table>

Liên kết checkpoint → Capstone

Capstone không có gì mới so với checkpoint: C1 đã luyện ở N1.1, C3 ở N1.3, C4 ở N1.4, và ghép lại ở N1.5. Nếu học viên pass cả 4 checkpoint đó, Capstone là áp dụng lại trên codebase thật. Đây là nguyên tắc thiết kế: Capstone = tổng các mini-evidence, không phải bài thi lạ.

*— Hết đặc tả nội dung Node A1-L2-N1 —*

Neo: Source of Truth v1.0 §4.1 · Scoring Guide C1–C5 · Track A1 Spec §4.3 · rubric_a1.yaml
