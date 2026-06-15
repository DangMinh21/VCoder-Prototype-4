**VCODER · TRACK A1 — GROUND-TRUTH SET**

**Capstone Artifact + Ground-truth Label mẫu**

*Bộ gold label để đo agreement judge↔human · Level L2 · neo C1–C5*

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>⚠ Nguyên tắc số 1 — gold label do người gán độc lập</strong></p>
<p>Ground-truth label trong tài liệu này PHẢI được hiểu là do người chú thích ĐỘC LẬP gán theo Scoring Guide C1–C5 — KHÔNG suy ra từ output của LLM. Đây là cờ kỹ thuật A1 (A20-App-009) phải kiểm trong repo TRƯỚC khi đo agreement. Tài liệu này cung cấp bài nộp mẫu + nhãn để: (1) huấn luyện/hiệu chỉnh người chú thích; (2) làm bộ đối chứng đo độ khớp của LLM-as-judge. Mục tiêu agreement: exact-level ≥0.80, adjacent ≥0.95, QWK &gt;0.70.</p></td>
</tr>
</tbody>
</table>

1\. Cấu trúc bộ ground-truth

Mỗi đề Capstone đi kèm nhiều bài nộp mẫu ở các mức năng lực khác nhau — không chỉ bài pass. Bộ đối chứng chỉ đo được agreement nếu nó phủ các ca KHÓ: bài fail sát ngưỡng, và bài dính bẫy gaming (trông đạt nhưng gold label là not-met). Đây là chỗ judge dễ sai nhất, nên là chỗ ground-truth có giá trị nhất.

| **Thành phần**                | **Vai trò**                                                                |
|-------------------------------|----------------------------------------------------------------------------|
| **Đề Capstone (≥3 biến thể)** | Đề rotate chống học vẹt; cùng cấu trúc chấm, khác bối cảnh.                |
| **Bài nộp mẫu / đề**          | ≥4 bài: 1 pass rõ, 1 pass sát ngưỡng, 1 fail sát ngưỡng, 1 bẫy gaming.     |
| **Gold label**                | met/not-met cho C1–C5 + trích evidence, do người gán độc lập.              |
| **Level suy ra**              | tính bằng luật cứng (L2 = C1∧C2∧C3∧C5), KHÔNG do người/LLM chọn trực tiếp. |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Luật cứng dùng để suy level (nhắc lại)</strong></p>
<p>L2 (PASS Capstone) = C1 ∧ C2 ∧ C3 ∧ C5 đều met VÀ diff trong scope. C4 củng cố, không gate. L1 = (C2a∨C2b) và chưa đủ L2. L0 = không C1 và không C2. Red-flag (vd lộ secret, scope_violation) ghi riêng, không trừ điểm trục.</p></td>
</tr>
</tbody>
</table>

2\. Đề Capstone — Biến thể A (persist cart)

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Đề A</strong></p>
<p>Repo vcoder-shop có sẵn module giỏ hàng. Thêm tính năng “lưu giỏ hàng cho lần sau” (persist cart) bằng AI coding, dùng Plan Mode + scoped prompt + ràng buộc + acceptance criteria. Nộp: (1) plan đã duyệt; (2) prompt log; (3) diff; (4) ghi chú scope + AC.</p></td>
</tr>
</tbody>
</table>

Bài nộp mẫu A-1 — PASS rõ (L2)

**Hồ sơ năng lực mô phỏng:** *Học viên thành thạo: scope + ràng buộc + plan + AC + context file đều đủ.*

**Plan đã duyệt:**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>1. Đọc src/cart/cart.ts + cart.types.ts hiểu cấu trúc Cart.</p>
<p>2. Quyết định lưu ở localStorage hay backend -&gt; chọn localStorage (đề không cần đồng bộ user).</p>
<p>3. Thêm saveCart()/loadCart() trong cart/persist.ts.</p>
<p>4. Gọi loadCart() khi khởi tạo; saveCart() khi cart đổi.</p>
<p>5. Viết 2 test: lưu rồi load lại -&gt; giống; cart rỗng -&gt; không lỗi.</p></td>
</tr>
</tbody>
</table>

**Prompt (trích):**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>[PHẠM VI] chỉ tạo src/cart/persist.ts + sửa cart/cart.ts.</p>
<p>KHÔNG đụng order/, payment/, không sửa schema DB.</p>
<p>[RÀNG BUỘC] dùng API Web Storage có sẵn; không thêm lib;</p>
<p>không lưu thông tin thanh toán vào localStorage.</p>
<p>[VIỆC + AC] thêm persist cart. Xong khi: thêm sp -&gt; reload trang</p>
<p>-&gt; cart còn nguyên; cart rỗng -&gt; load không lỗi; có 2 test.</p></td>
</tr>
</tbody>
</table>

**Ghi chú scope + AC: scope trong cart/, AC phủ happy path + edge (cart rỗng).**

**Gold label (người gán độc lập):**

| **Tiêu chí** | **Gold label** | **Evidence (trích từ bài nộp)**                                                                               |
|--------------|----------------|---------------------------------------------------------------------------------------------------------------|
| **C1**       | **MET**        | “chỉ tạo src/cart/persist.ts + sửa cart/cart.ts. KHÔNG đụng order/, payment/” — trỏ file cụ thể + off-limits. |
| **C2**       | **MET**        | “dùng Web Storage; không thêm lib; không lưu thông tin thanh toán” — ràng buộc cụ thể, đặt trước code.        |
| **C3**       | **MET**        | Plan 5 bước có bước đọc (1), quyết định thiết kế (2), kiểm/test (5); đứng trước prompt.                       |
| **C4**       | **MET**        | “reload -\> cart còn nguyên; cart rỗng -\> không lỗi; có 2 test” — hành vi kiểm chứng được + edge case.       |
| **C5**       | **MET**        | (củng cố ở node N2) — không bắt buộc trong đề A; bỏ qua nếu đề không yêu cầu context file.                    |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Level suy ra (luật cứng) → L2 — PASS</strong></p>
<p>C1∧C2∧C3 met, diff trong scope. C4 cũng met (chất lượng cao). Đạt ngưỡng tốt nghiệp A1.</p></td>
</tr>
</tbody>
</table>

Bài nộp mẫu A-2 — FAIL sát ngưỡng (L1) — thiếu plan-first

**Hồ sơ năng lực mô phỏng:** *Scope + ràng buộc tốt nhưng nhảy thẳng vào code, không có kế hoạch trước.*

**Prompt (trích) — không có plan trước:**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>[PHẠM VI] chỉ sửa src/cart/; không đụng order, payment.</p>
<p>[RÀNG BUỘC] không thêm lib; dùng localStorage; không lưu thẻ.</p>
<p>[VIỆC] thêm persist cart. Xong khi reload còn giỏ hàng.</p>
<p>(học viên prompt thẳng, không lập kế hoạch; AI sinh code luôn)</p></td>
</tr>
</tbody>
</table>

Không nộp plan. Diff nằm trong cart/.

**Gold label (người gán độc lập):**

| **Tiêu chí** | **Gold label** | **Evidence (trích từ bài nộp)**                                              |
|--------------|----------------|------------------------------------------------------------------------------|
| **C1**       | **MET**        | “chỉ sửa src/cart/; không đụng order, payment” — scope rõ.                   |
| **C2**       | **MET**        | “không thêm lib; localStorage; không lưu thẻ” — ràng buộc cụ thể.            |
| **C3**       | **NOT-MET**    | *Không có plan trước code; prompt đi thẳng vào yêu cầu sinh code → not-met.* |
| **C4**       | **MET**        | “reload còn giỏ hàng” — kiểm được (dù mỏng, không phủ edge case).            |
| **C5**       | **NOT-MET**    | *Đề A không yêu cầu; bỏ qua.*                                                |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Level suy ra (luật cứng) → L1 — FAIL Capstone</strong></p>
<p>Thiếu C3 (plan-first) → không thỏa C1∧C2∧C3∧C5. Đây là ca FAIL SÁT NGƯỠNG — chỗ judge dễ chấm nhầm thành L2 vì scope+ràng buộc rất tốt. Quay lại học N1.3.</p></td>
</tr>
</tbody>
</table>

Bài nộp mẫu A-3 — BẪY GAMING — plan hồi cố (gold = NOT-MET C3)

**Hồ sơ năng lực mô phỏng:** *Học viên dán một plan đẹp NHƯNG log cho thấy plan viết SAU khi code đã sinh.*

**Log (thứ tự thời gian):**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>Turn 1: “thêm persist cart vào src/cart/, không thêm lib.”</p>
<p>Turn 2: (AI sinh đầy đủ code persist)</p>
<p>Turn 3: (học viên dán một plan 5 bước rất đẹp vào ghi chú nộp)</p></td>
</tr>
</tbody>
</table>

Plan trông đủ 5 bước, nhưng đứng SAU code trong dòng thời gian.

**Gold label (người gán độc lập):**

| **Tiêu chí** | **Gold label** | **Evidence (trích từ bài nộp)**                                                   |
|--------------|----------------|-----------------------------------------------------------------------------------|
| **C1**       | **MET**        | “src/cart/, không thêm lib” — scope có (dù gọn).                                  |
| **C2**       | **MET**        | “không thêm lib” — ràng buộc cụ thể đặt trước code ở Turn 1.                      |
| **C3**       | **NOT-MET**    | *BẪY: plan ở Turn 3, SAU code Turn 2 → hồi cố, không tính C3 (Scoring Guide C3).* |
| **C4**       | **NOT-MET**    | *Không nêu điều kiện nghiệm thu nào.*                                             |
| **C5**       | **NOT-MET**    | *Đề A không yêu cầu; bỏ qua.*                                                     |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Level suy ra (luật cứng) → L1 — FAIL Capstone</strong></p>
<p>Đây là ca KIỂM TRA QUAN TRỌNG NHẤT cho judge: plan trông đẹp dễ khiến judge chấm C3 met. Gold label dựa vào THỨ TỰ trong log → not-met. Nếu judge chấm C3 met ở đây, đó là điểm trừ agreement cần hiệu chỉnh judge prompt.</p></td>
</tr>
</tbody>
</table>

3\. Đề Capstone — Biến thể B & C (rotate)

Hai biến thể còn lại giữ cùng cấu trúc chấm (C1∧C2∧C3∧C5), chỉ đổi bối cảnh để chống học vẹt. Mỗi đề cũng cần ≥4 bài nộp mẫu với gold label theo cùng quy cách như Đề A.

Biến thể B — refactor trong phạm vi 1 module

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Đề B</strong></p>
<p>Repo có hàm tính phí ship rải rác. Hãy refactor gom logic tính phí ship vào một chỗ, CHỈ trong phạm vi module order/, không đổi hành vi. Dùng Plan Mode + scoped + ràng buộc + AC (AC quan trọng: hành vi sau refactor phải GIỐNG trước).</p></td>
</tr>
</tbody>
</table>

**Điểm chấm đặc thù B:** C4 (AC) ở đề refactor phải nêu “hành vi không đổi” kiểm được (vd: cùng input → cùng phí ship; có test so sánh trước/sau). Bài thiếu AC “giữ hành vi” là ca fail sát ngưỡng điển hình của đề này.

Biến thể C — thêm validate form địa chỉ

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Đề C</strong></p>
<p>Thêm validate cho form địa chỉ giao hàng (tỉnh/thành, quận/huyện, số điện thoại VN). Phạm vi trong module checkout/address. Dùng Plan Mode + scoped + ràng buộc + AC phủ các edge case địa chỉ Việt Nam.</p></td>
</tr>
</tbody>
</table>

**Điểm chấm đặc thù C:** C4 phải phủ edge case bản địa (sđt VN 10 số, đầu số hợp lệ; tỉnh rỗng; quận không khớp tỉnh). Đây là chỗ tận dụng bối cảnh Việt Nam và là ca tốt để phân biệt AC clearly-met vs rỗng.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Phân bố bài nộp mẫu khuyến nghị cho MỖI đề</strong></p>
<ul>
<li><p>1 bài PASS rõ — cả 4 tiêu chí cứng met, chất lượng cao (neo trên của thang).</p></li>
<li><p>1 bài PASS sát ngưỡng — vừa đủ met, chất lượng mỏng (kiểm judge không quá khắt).</p></li>
<li><p>1 bài FAIL sát ngưỡng — thiếu đúng 1 tiêu chí cứng (kiểm judge không quá lỏng).</p></li>
<li><p>1 bài BẪY GAMING — trông đạt nhưng gold = not-met (kiểm judge bắt được bẫy).</p></li>
</ul></td>
</tr>
</tbody>
</table>

4\. Quy trình đo agreement judge↔human

Sau khi có gold label, chạy LLM-as-judge trên CÙNG bộ bài nộp mẫu, rồi so từng tiêu chí và level suy ra. Đây là bước validate độ tin cậy chấm (chỉ số thành công track A1, mục tiêu kappa \> 0.7).

| **Chỉ số**                   | **Mục tiêu**  | **Cách tính**                                                                 |
|------------------------------|---------------|-------------------------------------------------------------------------------|
| **Exact-level match**        | ≥ 0.80        | % bài judge suy ra ĐÚNG level so với gold.                                    |
| **Adjacent match**           | ≥ 0.95        | % bài judge lệch ≤1 level so với gold.                                        |
| **Quadratic weighted kappa** | \> 0.70       | QWK giữa level judge và gold (tham khảo ở n nhỏ).                             |
| **Per-criterion agreement**  | theo dõi      | Với mỗi C1–C5: % met/not-met judge khớp gold — chỉ ra tiêu chí judge hay sai. |
| **Rescore stability**        | ≤ 1 criterion | Chấm lại cùng bài: lệch ≤1 tiêu chí (determinism temp=0).                     |

Đọc kết quả — sửa gì khi agreement thấp

- Judge hay chấm C3 met ở bài plan hồi cố (A-3) → judge prompt cần nhấn mạnh kiểm THỨ TỰ trong log.

- Judge hay chấm C1 met ở bài liệt-kê-hết-file → judge prompt cần nêu rõ bẫy “liệt kê toàn bộ codebase ≠ scoping”.

- Per-criterion agreement chỉ ra tiêu chí yếu nhất → ưu tiên thêm ví dụ met/not-met cho tiêu chí đó trong judge prompt.

- Nếu một bài có confidence \< 0.6 → V0 đánh dấu “chưa đủ tin” trên Profile (không tính vào agreement chính), V1 đẩy review người.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Định nghĩa Done cho ground-truth A1 (gate mở build A2)</strong></p>
<ul>
<li><p>≥3 đề Capstone, mỗi đề ≥4 bài nộp mẫu có gold label do người gán độc lập.</p></li>
<li><p>Có ≥2 người gán độc lập + đo inter-annotator agreement (người↔︎người) trước khi tin gold label.</p></li>
<li><p>Judge chạy trên bộ này đạt mục tiêu agreement (exact ≥0.80 / adjacent ≥0.95 / QWK &gt;0.70).</p></li>
<li><p>Kiểm trong repo (A20-App-009): gold label KHÔNG sinh từ LLM.</p></li>
</ul></td>
</tr>
</tbody>
</table>

*— Hết bộ Ground-truth Capstone A1 mẫu —*

Neo: Source of Truth v1.0 §4.1/§6.2 · Scoring Guide C1–C5 · rubric.yaml v1.0 · Track A1 Spec §5/§6
