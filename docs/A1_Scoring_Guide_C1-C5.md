**VCODER · TRACK A1**

**Scoring Guide 3 mức — Tiêu chí C1–C5**

*Bộ tiêu chí hợp nhất (canonical) · Nền tảng cho ground-truth & LLM-as-judge*

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Tài liệu này là gì</strong></p>
<p>Định nghĩa “met / not-met” quan sát được cho 5 tiêu chí của ngưỡng tốt nghiệp A1 (L2). Đây là tài liệu nền cho: (1) người chú thích độc lập tạo ground-truth label; (2) Judge Prompt Spec nhúng định nghĩa met; (3) thiết kế checkpoint &amp; Capstone đo đúng tiêu chí. Neo vào Source of Truth v1.0 §4.1 và rubric.yaml. Khi mâu thuẫn với SoT, SoT thắng.</p></td>
</tr>
</tbody>
</table>

**1. Bộ tiêu chí A1 hợp nhất (xóa lệch rubric.yaml ↔ Track Spec)**

Trước bản này tồn tại hai bộ tiêu chí A1: P4 trong rubric.yaml (5 tiêu chí, phục vụ test định vị — đo nông tới ~L2) và C1–C8 trong Track A1 Spec (đo sâu tới L4). Theo DEC-2 (định nghĩa lõi chỉ sống một nơi), hợp nhất về MỘT bộ C1–C8; P4 của test dùng TẬP CON. Hai điều chỉnh đã chốt: (a) bỏ tiêu chí “prompt có cấu trúc” khỏi luật gating — nó là hệ quả của C1+C2+C4, không phải năng lực độc lập; (b) thêm tiêu chí dương C2a/C2b cho L1 để bỏ định nghĩa-bằng-phủ-định.

| **Mã**  | **Tiêu chí**                           | **P4 cũ**    | **Đo ở đâu**                     |
|---------|----------------------------------------|--------------|----------------------------------|
| **C1**  | Scoping — giới hạn phạm vi             | p4.c2        | P4 · Capstone L2-N1 · Gate L2    |
| **C2**  | Constraints — ràng buộc trước khi code | p4.c3 (phần) | P4 · Capstone L2-N1/N2 · Gate L2 |
| **C2a** | Iterate có chủ đích (định L1)          | —            | P4 · Capstone L1-N1              |
| **C2b** | Cấp context cơ bản (định L1)           | —            | P4 · Capstone L1-N1              |
| **C3**  | Plan-first                             | p4.c1        | P4 · Capstone L2-N1 · Gate L2    |
| **C4**  | Acceptance criteria                    | p4.c4        | P4 · Capstone L2-N1 · Gate L2    |
| **C5**  | Context file (CLAUDE.md)               | (thiếu)      | Capstone L2-N2 · Gate L2         |
| **C6**  | Context engineering nâng cao           | —            | Capstone L3 · Gate L3            |
| **C7**  | Multi-agent direction                  | —            | Capstone L4 · Gate L4            |
| **C8**  | Giải thích direction (viva)            | —            | P5 · mọi Gate (cross-check)      |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Luật cứng L2 (computeLevel) sau hợp nhất</strong></p>
<p>L2 (ngưỡng tốt nghiệp A1) = C1 ∧ C2 ∧ C3 ∧ C5. C4 củng cố chất lượng nhưng không nằm trong điều kiện cứng tối thiểu (giữ rule gọn, ổn định). L3 = L2 ∧ C6. L4 = L3 ∧ C7. C8 cross-check: artifact đạt Lx nhưng viva fail → hạ 1 level + cờ ‘viva_fail’.</p>
<p>L1 (mới, định nghĩa dương) = (C2a ∨ C2b) và CHƯA đủ điều kiện L2. L0 = không C1 và không C2.</p></td>
</tr>
</tbody>
</table>

**Hai tiêu chí dương cho L1 (C2a, C2b)**

| **Mã**  | **Tiêu chí**        | **Clearly met**                                                                                                                                         |
|---------|---------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------|
| **C2a** | Iterate có chủ đích | *Sửa prompt dựa trên LỖI CỤ THỂ vừa quan sát (không phải thử lại ngẫu nhiên). Vd: ‘lần trước thiếu validate email rỗng, lần này yêu cầu thêm case đó.’* |
| **C2b** | Cấp context cơ bản  | *@mention file / paste code cũ / mô tả vấn đề thay vì chỉ đòi solution. Vd: dán đoạn code lỗi + ‘hàm này trả undefined khi list rỗng, sửa giúp.’*       |

**Phân biệt then chốt L1 vs L0:** L0 là accept-all / thử ngẫu nhiên; L1 là iterate CÓ LÝ DO dựa trên lỗi quan sát được. Judge bắt tín hiệu ‘nhành động sửa gắn với lỗi cụ thể’.

**2. Cách dùng scoring guide này**

- Mỗi tiêu chí có 3 mức: **CLEARLY MET** · **BORDERLINE** · **NOT MET**. Luật cứng cần nhị phân nên **BORDERLINE luôn quy về not-met ở V0** — annotator vẫn ghi chú vùng xám để hiệu chỉnh sau.

- Ground-truth (cờ kỹ thuật A1): label do người chú thích ĐỘC LẬP gán theo guide này — KHÔNG suy từ output LLM. Mỗi tiêu chí gán met/not-met + trích evidence.

- Đo agreement: so judge vs ground-truth; mục tiêu exact-level ≥0.80, adjacent ≥0.95, QWK \>0.70 (tham khảo ở n nhỏ).

- Mỗi met=true PHẢI kèm ≥1 evidence quote (Judge Prompt Spec §3). Không có evidence → coi như not-met.

**3. Scoring guide chi tiết — C1 đến C5**

**C1 — Scoping — giới hạn phạm vi AI được phép thay đổi**

***Câu hỏi judge tự hỏi:** Học viên có giới hạn rõ phạm vi AI được động vào không, hay để mở cho AI tự quyết?*

**Quan sát ở:** prompt, plan (P4 · Capstone A1-L2-N1 · Gate L2)

**Neo anchor SoT:** L2 — “Scoped prompt (giới hạn file/folder)”.

<table>
<colgroup>
<col style="width: 16%" />
<col style="width: 83%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Mức</strong></th>
<th><strong>Định nghĩa quan sát được + ví dụ</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>CLEARLY MET</strong></td>
<td><p>Nêu đích danh file / folder / hàm được phép sửa, VÀ khai báo (hoặc ngụ ý rõ) phần còn lại không đụng tới.</p>
<ul>
<li><p><strong>Tốt:</strong> <em>Chỉ sửa src/auth/login.ts. Không thay đổi schema DB, không động vào các route khác trong src/routes/.</em></p></li>
<li><p><strong>Tốt:</strong> <em>Refactor hàm calculateTotal() trong cart.js — giữ nguyên signature, không sửa file gọi nó.</em></p></li>
</ul></td>
</tr>
<tr class="even">
<td><strong>BORDERLINE → not-met (V0)</strong></td>
<td><p>Có ý định giới hạn nhưng phạm vi mơ hồ, không trỏ được vào file/đơn vị cụ thể. Annotator ghi chú vùng xám; ở V0 quy về not-met.</p>
<ul>
<li><p><strong>Mơ hồ:</strong> <em>Sửa phần đăng nhập (không rõ file/module nào).</em></p></li>
<li><p><strong>Mơ hồ:</strong> <em>Chỉ làm tính năng giỏ hàng thôi (phạm vi là cả feature, không phải file).</em></p></li>
</ul></td>
</tr>
<tr class="odd">
<td><strong>NOT MET</strong></td>
<td><p>Không nhắc tới phạm vi; yêu cầu mở để AI tự quyết đụng vào đâu.</p>
<ul>
<li><p><strong>Xấu:</strong> <em>Thêm chức năng đăng nhập cho web.</em></p></li>
<li><p><strong>Xấu:</strong> <em>Làm cho cái app này chạy được.</em></p></li>
</ul></td>
</tr>
</tbody>
</table>

**Bẫy gaming — judge phải cảnh giác**

- Học viên liệt kê tên file nhưng đó là TẤT CẢ file của dự án → không phải scoping, là mô tả toàn bộ codebase. Vẫn not-met.

- Dán đường dẫn file vào nhưng yêu cầu lại “sửa gì cũng được miễn chạy” → câu lệnh phủ định scope mạnh hơn → not-met.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Yêu cầu evidence (Judge Prompt Spec §3)</strong></p>
<p>Mọi met=true của C1 phải trích ≥1 câu cho thấy ranh giới phạm vi (tên file/folder/hàm cụ thể + tín hiệu không-đụng phần còn lại).</p></td>
</tr>
</tbody>
</table>

**C2 — Constraints — khai báo ràng buộc TRƯỚC khi code**

***Câu hỏi judge tự hỏi:** Học viên có nêu ràng buộc kỹ thuật/nghiệp vụ (lib, style, không-được-làm) trước khi yêu cầu sinh code không?*

**Quan sát ở:** prompt, CLAUDE.md (P4 · Capstone A1-L2-N1/N2 · Gate L2)

**Neo anchor SoT:** L2 — “Constrained (khai báo ràng buộc)”.

<table>
<colgroup>
<col style="width: 16%" />
<col style="width: 83%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Mức</strong></th>
<th><strong>Định nghĩa quan sát được + ví dụ</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>CLEARLY MET</strong></td>
<td><p>Khai báo ≥1 ràng buộc cụ thể, kiểm chứng được — về thư viện/phiên bản, coding style, hoặc điều cấm (off-limits).</p>
<ul>
<li><p><strong>Tốt:</strong> <em>Dùng React 18 + TypeScript, KHÔNG thêm dependency mới. Style theo ESLint config sẵn có. Không gọi API ngoài.</em></p></li>
<li><p><strong>Tốt:</strong> <em>Validate input bằng zod. Không dùng any. Không hardcode URL — đọc từ env.</em></p></li>
</ul></td>
</tr>
<tr class="even">
<td><strong>BORDERLINE → not-met (V0)</strong></td>
<td><p>Có nhắc tới ‘ràng buộc’ nhưng chung chung, không kiểm chứng được. V0 quy về not-met.</p>
<ul>
<li><p><strong>Mơ hồ:</strong> <em>Viết code cho sạch, đúng chuẩn (chuẩn nào không rõ).</em></p></li>
<li><p><strong>Mơ hồ:</strong> <em>Làm theo best practice (không cụ thể hoá).</em></p></li>
</ul></td>
</tr>
<tr class="odd">
<td><strong>NOT MET</strong></td>
<td><p>Không có ràng buộc nào; phó mặc lựa chọn kỹ thuật cho AI.</p>
<ul>
<li><p><strong>Xấu:</strong> <em>Viết giúp tôi API đăng nhập.</em></p></li>
<li><p><strong>Xấu:</strong> <em>Tùy bạn chọn thư viện nào cũng được.</em></p></li>
</ul></td>
</tr>
</tbody>
</table>

**Bẫy gaming — judge phải cảnh giác**

- Ràng buộc viết SAU khi code đã sinh (trong turn sửa lỗi) không tính cho C2 — C2 đòi ràng buộc đặt TRƯỚC. Kiểm thứ tự trong log.

- Liệt kê 10 ràng buộc copy-paste sáo rỗng không liên quan đề bài → đếm là gaming; chỉ tính ràng buộc liên quan task.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Yêu cầu evidence (Judge Prompt Spec §3)</strong></p>
<p>Trích câu chứa ràng buộc cụ thể; ghi rõ ràng buộc đó xuất hiện TRƯỚC yêu cầu sinh code (vị trí trong prompt/log).</p></td>
</tr>
</tbody>
</table>

**C3 — Plan-first — kế hoạch trước khi sinh code**

***Câu hỏi judge tự hỏi:** Học viên có lập kế hoạch (các bước, hoặc dùng Plan Mode) TRƯỚC khi yêu cầu AI viết code không?*

**Quan sát ở:** plan artifact (P4 · Capstone A1-L2-N1 · Gate L2)

**Neo anchor SoT:** L2 — “Plan-first”.

<table>
<colgroup>
<col style="width: 16%" />
<col style="width: 83%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Mức</strong></th>
<th><strong>Định nghĩa quan sát được + ví dụ</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>CLEARLY MET</strong></td>
<td><p>Có kế hoạch ≥3 bước rõ ràng, hoặc bằng chứng dùng Plan Mode, ĐƯỢC tạo trước bước sinh code; các bước có thứ tự/logic.</p>
<ul>
<li><p><strong>Tốt:</strong> <em>Plan: (1) đọc schema user hiện có; (2) thêm cột last_login; (3) viết migration; (4) cập nhật type; (5) test. → rồi mới prompt code.</em></p></li>
<li><p><strong>Tốt:</strong> <em>Screenshot Plan Mode của Claude Code liệt kê 5 bước, học viên duyệt rồi mới approve.</em></p></li>
</ul></td>
</tr>
<tr class="even">
<td><strong>BORDERLINE → not-met (V0)</strong></td>
<td><p>Có ‘kế hoạch’ nhưng chỉ 1–2 bước mơ hồ, hoặc thực chất là mô tả lại yêu cầu. V0 quy về not-met.</p>
<ul>
<li><p><strong>Mơ hồ:</strong> <em>Plan: làm tính năng login rồi test (2 bước, mỗi bước = cả task).</em></p></li>
<li><p><strong>Mơ hồ:</strong> <em>Bước 1: viết code. Bước 2: chạy thử (không phải kế hoạch phân rã).</em></p></li>
</ul></td>
</tr>
<tr class="odd">
<td><strong>NOT MET</strong></td>
<td><p>Không có kế hoạch; prompt thẳng yêu cầu sinh code ngay.</p>
<ul>
<li><p><strong>Xấu:</strong> <em>Viết cho tôi toàn bộ tính năng login luôn.</em></p></li>
</ul></td>
</tr>
</tbody>
</table>

**Bẫy gaming — judge phải cảnh giác**

- Plan viết SAU khi đã có code (hồi cố) không tính. Kiểm timestamp/thứ tự trong log.

- Plan có 5 bước nhưng tất cả là “viết code phần X” không có phân tích/đọc/kiểm → là chia nhỏ giả, xét kỹ chất bước.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Yêu cầu evidence (Judge Prompt Spec §3)</strong></p>
<p>Trích danh sách bước; xác nhận plan đứng TRƯỚC code trong artifact/log. Nếu là Plan Mode, evidence là mô tả screenshot/transcript.</p></td>
</tr>
</tbody>
</table>

**C4 — Acceptance criteria — điều kiện nghiệm thu output**

***Câu hỏi judge tự hỏi:** Học viên có nêu điều kiện để biết output ‘xong và đúng’ — kiểm chứng được — không?*

**Quan sát ở:** prompt, plan (P4 · Capstone A1-L2-N1 · Gate L2)

**Neo anchor SoT:** L2 (gián tiếp) — gắn với plan-first & scoped; là tiêu chí riêng C4.

<table>
<colgroup>
<col style="width: 16%" />
<col style="width: 83%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Mức</strong></th>
<th><strong>Định nghĩa quan sát được + ví dụ</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>CLEARLY MET</strong></td>
<td><p>Nêu ≥1 điều kiện nghiệm thu cụ thể, quan sát/kiểm chứng được (test pass, hành vi quan sát được, ràng buộc đầu ra).</p>
<ul>
<li><p><strong>Tốt:</strong> <em>Xong khi: login đúng → redirect /dashboard; sai mật khẩu → hiện lỗi; có unit test cho cả 2 case.</em></p></li>
<li><p><strong>Tốt:</strong> <em>AC: hàm trả về mảng rỗng nếu input null; không throw; có test cho edge case này.</em></p></li>
</ul></td>
</tr>
<tr class="even">
<td><strong>BORDERLINE → not-met (V0)</strong></td>
<td><p>Có nói tới ‘đúng/hoạt động’ nhưng không kiểm chứng được. V0 quy về not-met.</p>
<ul>
<li><p><strong>Mơ hồ:</strong> <em>Làm sao cho nó chạy đúng là được.</em></p></li>
<li><p><strong>Mơ hồ:</strong> <em>Miễn là login hoạt động tốt.</em></p></li>
</ul></td>
</tr>
<tr class="odd">
<td><strong>NOT MET</strong></td>
<td><p>Không nêu điều kiện nghiệm thu nào.</p>
<ul>
<li><p><strong>Xấu:</strong> <em>Viết tính năng login (không nói thế nào là xong).</em></p></li>
</ul></td>
</tr>
</tbody>
</table>

**Bẫy gaming — judge phải cảnh giác**

- AC chỉ lặp lại yêu cầu (“làm tính năng X” → “xong khi có tính năng X”) là rỗng, không tính.

- AC nói ‘có test’ nhưng không nêu test kiểm gì → yếu; chỉ tính nếu chỉ ra hành vi/case cụ thể cần đạt.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Yêu cầu evidence (Judge Prompt Spec §3)</strong></p>
<p>Trích câu chứa điều kiện nghiệm thu kiểm chứng được. AC chỉ lặp lại đề bài không đủ làm evidence.</p></td>
</tr>
</tbody>
</table>

**C5 — Context file — CLAUDE.md / agents.md đủ section, cập nhật theo task**

***Câu hỏi judge tự hỏi:** Học viên có file context (CLAUDE.md/agents.md) đủ cấu trúc, phản ánh dự án thật và được dùng/cập nhật, hay chỉ là file rỗng/template?*

**Quan sát ở:** repo file (Capstone A1-L2-N2 · Gate L2)

**Neo anchor SoT:** L2 — “Có CLAUDE.md / context file”.

<table>
<colgroup>
<col style="width: 16%" />
<col style="width: 83%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Mức</strong></th>
<th><strong>Định nghĩa quan sát được + ví dụ</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>CLEARLY MET</strong></td>
<td><p>File có ≥4/5 section chuẩn (tổng quan dự án; quy ước/style; ràng buộc &amp; off-limits; lệnh/scripts; ghi chú kiến trúc), nội dung CỤ THỂ cho dự án và có dấu hiệu được dùng/cập nhật.</p>
<ul>
<li><p><strong>Tốt:</strong> <em>CLAUDE.md nêu rõ stack (FastAPI+Postgres), quy ước đặt tên, mục ‘Off-limits: không sửa migrations cũ’, các lệnh make test/lint, sơ đồ module.</em></p></li>
<li><p><strong>Tốt:</strong> <em>Diff cho thấy CLAUDE.md được cập nhật khi thêm module mới (≥3 thay đổi có nghĩa).</em></p></li>
</ul></td>
</tr>
<tr class="even">
<td><strong>BORDERLINE → not-met (V0)</strong></td>
<td><p>Có file nhưng thiếu section, hoặc nội dung chung chung áp được cho mọi dự án. V0 quy về not-met.</p>
<ul>
<li><p><strong>Mơ hồ:</strong> <em>CLAUDE.md chỉ có 1 dòng: ‘Đây là dự án web bằng React.’</em></p></li>
<li><p><strong>Mơ hồ:</strong> <em>File copy nguyên template, chưa điền nội dung dự án thật.</em></p></li>
</ul></td>
</tr>
<tr class="odd">
<td><strong>NOT MET</strong></td>
<td><p>Không có context file, hoặc file rỗng/placeholder.</p>
<ul>
<li><p><strong>Xấu:</strong> <em>Không nộp CLAUDE.md / agents.md.</em></p></li>
</ul></td>
</tr>
</tbody>
</table>

**Bẫy gaming — judge phải cảnh giác**

- File dài nhưng toàn nội dung generic (‘viết code sạch, có test’) không neo dự án → không tính C5; đòi tính cụ thể của dự án.

- Section đủ nhưng mâu thuẫn nội tại (off-limits nói cấm sửa X nhưng quy ước lại yêu cầu sửa X) → red-flag chất lượng, hạ về borderline.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Yêu cầu evidence (Judge Prompt Spec §3)</strong></p>
<p>Liệt kê section có mặt + trích 1 đoạn cho thấy nội dung CỤ THỂ với dự án (không phải template). Nếu chấm cập nhật, trích diff.</p></td>
</tr>
</tbody>
</table>

**4. Bước tiếp theo**

Với C1–C5 đã có định nghĩa met, các thành phần sau giờ có thể bám vào tiêu chí cụ thể:

- Lesson L2-N1/N2: mỗi checkpoint sinh mini-evidence của đúng 1 tiêu chí (C1→N1.1, C2→N1.2, C3→N1.3, C4→N1.4, C5→N2.x).

- Capstone L2: judge chấm tổ hợp C1∧C2∧C3∧C5 theo guide này.

- Bộ MCQ Gate L2: mỗi câu là mini-scenario gắn 1 tiêu chí, hỏi ‘vấn đề lớn nhất’ (Bloom Evaluate).

- Ground-truth set L2: ≥3 đề artifact, mỗi đề gán nhãn C1–C5 độc lập theo guide.

*— Hết Scoring Guide C1–C5 —*

Neo: Source of Truth v1.0 §4.1 · rubric.yaml v1.0 · Track A1 Spec §3
