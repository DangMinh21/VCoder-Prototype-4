**VCODER · TRACK A1 — AI DIRECTION & CONTEXT ENGINEERING**

**Node A1-L2-N2 — CLAUDE.md & Context File**

*Đặc tả nội dung bài học đầy đủ · Level L2 — AI-Ready Engineer (ngưỡng tốt nghiệp)*

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Node này dạy gì</strong></p>
<p>6 micro-lesson đưa học viên từ “mỗi prompt phải nhắc lại bối cảnh” lên năng lực giữ direction nhất quán bằng context file: viết CLAUDE.md đủ 5 section, khai báo off-limits, cập nhật theo sprint, và chứng minh nó cải thiện output AI thật. Neo tiêu chí C5. Cùng template 4 lớp và repo sandbox vcoder-shop như N1. N1 dạy điều khiển AI trong MỘT prompt; N2 dạy giữ điều khiển đó BỀN qua nhiều phiên. Hai node cùng pass → đủ điều kiện C1∧C2∧C3∧C5 cho ngưỡng L2.</p></td>
</tr>
</tbody>
</table>

Tổng quan node — 6 lesson

N2 bổ sung mảnh cuối của ngưỡng L2: context file (C5). Nếu N1 trả lời “làm sao ra prompt tốt một lần”, N2 trả lời “làm sao không phải lặp lại điều đó mỗi lần mở session mới”. Context file là bộ nhớ direction của dự án — viết một lần, AI tôn trọng ở mọi phiên.

| **Lesson** | **Tên**                                   | **Tiêu chí**       | **Phút** | **Sinh evidence**              |
|------------|-------------------------------------------|--------------------|----------|--------------------------------|
| **N2.1**   | CLAUDE.md là gì & vì sao quan trọng       | **C5 (nền)**       | 10       | Quiz 3 câu                     |
| **N2.2**   | Cấu trúc chuẩn — 5 section                | **C5**             | 15       | CLAUDE.md đủ 5 section         |
| **N2.3**   | Ràng buộc & off-limits trong context file | **C5 + C2**        | 12       | File có mục off-limits rõ      |
| **N2.4**   | Cập nhật CLAUDE.md theo sprint            | **C5**             | 10       | Diff ≥3 thay đổi có nghĩa      |
| **N2.5**   | Context file cho dự án thật — case study  | **C5**             | 13       | Áp dụng vào repo cá nhân       |
| **N2.6**   | Anti-pattern: phình to / lỗi thời         | **C5 (phán đoán)** | 10       | Quiz: tìm 3 lỗi trong file mẫu |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>5 section chuẩn của CLAUDE.md (canonical — khớp Scoring Guide C5)</strong></p>
<p>Mọi lesson trong node neo vào đúng 5 section này. C5 met khi có ≥4/5 section + nội dung CỤ THỂ cho dự án:</p>
<ul>
<li><p><strong>1. Tổng quan dự án:</strong> stack, mục tiêu, cấu trúc thư mục chính.</p></li>
<li><p><strong>2. Quy ước &amp; style:</strong> đặt tên, format, pattern dùng trong repo.</p></li>
<li><p><strong>3. Ràng buộc &amp; off-limits:</strong> lib được/không dùng, file/vùng AI không được sửa.</p></li>
<li><p><strong>4. Lệnh &amp; scripts:</strong> cách chạy test, lint, build, dev.</p></li>
<li><p><strong>5. Ghi chú kiến trúc:</strong> module nào làm gì, ràng buộc dữ liệu, quyết định quan trọng.</p></li>
</ul></td>
</tr>
</tbody>
</table>

A1-L2-N2.1 — CLAUDE.md là gì & vì sao quan trọng

| **Thời lượng** | **Tiêu chí neo**  | **Checkpoint**                                                                                 |
|----------------|-------------------|------------------------------------------------------------------------------------------------|
| 10 phút        | **C5 (nền tảng)** | Quiz 3 câu: phân biệt context file với prompt; nhận ra khi nào context file cứu được công sức. |

**Mục tiêu học:** Hiểu context file là bộ nhớ direction của dự án — thứ AI đọc mỗi phiên, để bạn không phải nhắc lại bối cảnh mỗi lần.

Lớp 1 · Hook — tại sao bài này quan trọng

Bạn dành 10 phút lesson N1 viết một prompt scoped + constrained hoàn hảo. Hôm sau mở session mới, AI quên sạch — không biết stack gì, không biết file nào cấm sửa, không biết lệnh test. Bạn gõ lại tất cả. Lần thứ ba cũng vậy. Context file chấm dứt vòng lặp đó: viết một lần, AI tự đọc ở mọi phiên.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Vì sao đây là dấu hiệu L2, không phải mẹo vặt</strong></p>
<p>L0/L1 điều khiển AI từng prompt rời rạc. L2 — AI-Ready Engineer — thiết lập direction ở cấp dự án để nó BỀN. Context file là hiện thân của tư duy đó: bạn không lặp lại mình, bạn hệ thống hoá.</p></td>
</tr>
</tbody>
</table>

Lớp 2 · Worked example (làm mờ dần)

**Phân biệt 3 thứ hay nhầm:**

| **Khái niệm**            | **Sống ở đâu / vai trò**                                                 |
|--------------------------|--------------------------------------------------------------------------|
| Prompt                   | Một yêu cầu cho một task; dùng xong là hết.                              |
| Context file (CLAUDE.md) | File trong repo; AI đọc TỰ ĐỘNG mỗi phiên; chứa direction bền của dự án. |
| System prompt            | Cấu hình vai trò của tool; thường không sửa theo từng dự án.             |

Lớp 3 · Hands-on có ràng buộc

Mở repo vcoder-shop — chưa có CLAUDE.md. Chạy thử một task (“thêm field cho sản phẩm”) trong session sạch, quan sát AI hỏi lại bao nhiêu thứ lẽ ra context file đã trả lời sẵn. Ghi lại các câu hỏi đó — chúng chính là nội dung CLAUDE.md cần có.

Lớp 4 · Checkpoint — mini-evidence

Quiz 3 câu: (1) đâu là việc nên đưa vào CLAUDE.md vs đưa vào prompt; (2) vì sao AI “quên” giữa các phiên; (3) chọn ví dụ context file hữu ích nhất. Pass khi đúng ≥2/3.

A1-L2-N2.2 — Cấu trúc CLAUDE.md chuẩn — 5 section

| **Thời lượng** | **Tiêu chí neo** | **Checkpoint**                                                                                    |
|----------------|------------------|---------------------------------------------------------------------------------------------------|
| 15 phút        | **C5 (cốt lõi)** | Viết CLAUDE.md đủ 5 section cho vcoder-shop, nội dung cụ thể (không generic); đạt clearly-met C5. |

**Mục tiêu học:** Viết được một CLAUDE.md đủ 5 section chuẩn với nội dung cụ thể cho dự án — đây là evidence trực tiếp của C5.

Lớp 1 · Hook — tại sao bài này quan trọng

Một CLAUDE.md tốt không dài — nó đúng chỗ. 5 section chuẩn (xem hộp đầu node) phủ mọi thứ AI cần để hành động đúng mà không hỏi lại. Thiếu section nào, AI sẽ đoán ở đúng chỗ đó — và đoán sai.

Lớp 2 · Worked example (làm mờ dần)

Mẫu đầy đủ cho vcoder-shop (đọc & hiểu từng section):

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p># CLAUDE.md — vcoder-shop</p>
<p>## 1. Tổng quan</p>
<p>Web bán hàng nhỏ. FE: React 18 + TS + Vite. BE: FastAPI + Postgres.</p>
<p>Thư mục: src/{cart,auth,product,order,payment}.</p>
<p>## 2. Quy ước &amp; style</p>
<p>- ESLint config sẵn có; không dùng any; tên hàm camelCase.</p>
<p>- Mỗi module có *.types.ts riêng.</p>
<p>## 3. Ràng buộc &amp; off-limits</p>
<p>- KHÔNG thêm dependency mới khi chưa hỏi.</p>
<p>- KHÔNG sửa migrations cũ trong db/migrations/.</p>
<p>- KHÔNG hardcode URL/secret — đọc từ .env.</p>
<p>## 4. Lệnh</p>
<p>- Test: npm run test | Lint: npm run lint | Dev: npm run dev</p>
<p>## 5. Ghi chú kiến trúc</p>
<p>- payment/ chỉ gọi qua order/, không gọi trực tiếp từ cart/.</p>
<p>- Giá lưu bằng integer (đồng), không float.</p></td>
</tr>
</tbody>
</table>

*Mờ dần: cho section 1, 2, 4 sẵn; học viên tự viết section 3 (off-limits) và 5 (kiến trúc) dựa trên việc đọc repo.*

Lớp 3 · Hands-on có ràng buộc

Viết CLAUDE.md hoàn chỉnh cho vcoder-shop. Sandbox kiểm cấu trúc: đếm section có mặt + cảnh báo nếu nội dung trùng với template generic (heuristic phát hiện câu sáo rỗng).

Lớp 4 · Checkpoint — mini-evidence

Nộp: CLAUDE.md. Pass khi có ≥4/5 section VÀ nội dung cụ thể cho vcoder-shop (clearly-met C5) — không phải câu chung chung áp được cho mọi dự án.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Bẫy thường gặp</strong></p>
<ul>
<li><p>File copy nguyên template, chưa điền nội dung thật → borderline → not-met.</p></li>
<li><p>Đủ 5 tiêu đề nhưng mỗi mục 1 dòng chung chung (“viết code sạch”) → không tính C5.</p></li>
</ul></td>
</tr>
</tbody>
</table>

A1-L2-N2.3 — Ràng buộc & off-limits trong context file

| **Thời lượng** | **Tiêu chí neo** | **Checkpoint**                                                            |
|----------------|------------------|---------------------------------------------------------------------------|
| 12 phút        | **C5 + C2**      | Section off-limits liệt kê rõ vùng cấm; AI tôn trọng được trong test thử. |

**Mục tiêu học:** Viết section ràng buộc & off-limits đủ sắc để AI không đụng vùng nhạy cảm — nâng C2 từ cấp prompt lên cấp dự án.

Lớp 1 · Hook — tại sao bài này quan trọng

Ở N1.2 bạn khai báo ràng buộc trong từng prompt. Vấn đề: bạn phải nhớ gõ lại mỗi lần, và sẽ có lúc quên — đúng lúc đó AI sửa migration cũ và làm hỏng dữ liệu. Off-limits trong CLAUDE.md là lưới an toàn: ràng buộc sống ở dự án, không phụ thuộc trí nhớ của bạn.

Lớp 2 · Worked example (làm mờ dần)

**Off-limits tốt nêu rõ VÙNG và LÝ DO (lý do giúp AI suy luận đúng ở ca chưa liệt kê):**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>## Off-limits</p>
<p>- db/migrations/* -&gt; đã chạy trên prod, sửa sẽ lệch schema.</p>
<p>- payment/keys.ts -&gt; chứa cấu hình nhạy cảm, không log/đọc ra.</p>
<p>- KHÔNG đổi format giá (integer đồng) -&gt; nhiều nơi phụ thuộc.</p></td>
</tr>
</tbody>
</table>

**So với off-limits yếu (chỉ cấm, không lý do):**

|                                                            |
|------------------------------------------------------------|
| \- Đừng sửa linh tinh. \<- AI không biết 'linh tinh' là gì |

*Mờ dần: cho 2 dòng off-limits, học viên thêm lý do cho mỗi dòng và bổ sung 1 vùng cấm họ tự nhận ra khi đọc repo.*

Lớp 3 · Hands-on có ràng buộc

Thêm section off-limits vào CLAUDE.md từ N2.2. Sandbox chạy một task “cải thiện hiệu năng” cố tình cám dỗ AI đụng db/migrations/; nếu off-limits đủ rõ, AI né được.

Lớp 4 · Checkpoint — mini-evidence

Nộp: CLAUDE.md có off-limits + log task thử. Pass khi off-limits nêu rõ ≥2 vùng cấm kèm lý do, và AI tôn trọng vùng cấm trong test.

A1-L2-N2.4 — Cập nhật CLAUDE.md theo sprint

| **Thời lượng** | **Tiêu chí neo** | **Checkpoint**                                               |
|----------------|------------------|--------------------------------------------------------------|
| 10 phút        | **C5 (bảo trì)** | Diff CLAUDE.md ≥3 thay đổi có nghĩa phản ánh thay đổi dự án. |

**Mục tiêu học:** Giữ context file sống cùng dự án — cập nhật khi thêm module, đổi quy ước, phát hiện ràng buộc mới.

Lớp 1 · Hook — tại sao bài này quan trọng

Context file lỗi thời còn tệ hơn không có: AI tin tưởng làm theo, nhưng làm theo thứ đã sai. Một CLAUDE.md tốt là tài liệu sống — nó thay đổi mỗi khi dự án thay đổi. Khả năng BẢO TRÌ context file là dấu hiệu phân biệt người dùng nó thật với người viết một lần rồi bỏ.

Lớp 2 · Worked example (làm mờ dần)

**Khi nào cập nhật:**

- Thêm module mới → bổ sung vào section 1 (tổng quan) + 5 (kiến trúc).

- Đổi lib/quy ước → cập nhật section 2 + 3.

- Phát hiện AI hay sai một kiểu → thêm ràng buộc chặn kiểu sai đó.

**Ví dụ một diff có nghĩa:**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>+ ## 1. Tổng quan</p>
<p>+ Thêm module wishlist/ (lưu giỏ yêu thích).</p>
<p>+ ## 3. Off-limits</p>
<p>+ - KHÔNG gọi wishlist trực tiếp từ payment/.</p>
<p>- ## 2. Quy ước</p>
<p>- (gỡ) dùng moment.js -&gt; + dùng dayjs (đã thay)</p></td>
</tr>
</tbody>
</table>

Lớp 3 · Hands-on có ràng buộc

Sandbox giả lập một sprint: repo vừa thêm module wishlist/ và đổi thư viện ngày tháng. Cập nhật CLAUDE.md cho khớp.

Lớp 4 · Checkpoint — mini-evidence

Nộp: diff CLAUDE.md. Pass khi ≥3 thay đổi có nghĩa, phản ánh đúng thay đổi dự án (không phải sửa câu chữ).

A1-L2-N2.5 — Context file cho dự án thật — case study

| **Thời lượng** | **Tiêu chí neo**     | **Checkpoint**                                           |
|----------------|----------------------|----------------------------------------------------------|
| 13 phút        | **C5 (chuyển giao)** | Áp dụng: viết CLAUDE.md cho 1 repo CÁ NHÂN của học viên. |

**Mục tiêu học:** Chuyển kỹ năng từ sandbox sang dự án thật của chính học viên — bước gradual release cuối: tự chủ hoàn toàn.

Lớp 1 · Hook — tại sao bài này quan trọng

Sandbox là bánh xe phụ. Lesson này tháo nó ra: bạn viết CLAUDE.md cho một repo của chính mình (đồ án, dự án cá nhân, bài tập lớn). Đây là lúc kỹ năng trở thành của bạn — không còn đề cho sẵn, chỉ có dự án thật với những ràng buộc thật mà chỉ bạn biết.

Lớp 2 · Worked example (làm mờ dần)

**Case study đối chiếu: một CLAUDE.md THẬT từ dự án junior Việt (ẩn danh), phân tích chỗ tốt và chỗ thiếu.**

- Tốt: nêu rõ stack và lệnh chạy → AI không hỏi lại.

- Thiếu: không có off-limits → AI từng xóa nhầm file seed dữ liệu.

- Bài học: off-limits là section dễ bỏ nhất nhưng cứu nhiều nhất.

*Đây tận dụng đúng moat dữ liệu VCoder: failure-pattern của junior dev Việt làm case study thật, không phải ví dụ bịa.*

Lớp 3 · Hands-on có ràng buộc

Chọn 1 repo cá nhân (hoặc fork một repo mẫu nếu chưa có). Viết CLAUDE.md đủ 5 section cho nó. Tự kiểm bằng cách mở session sạch và giao 1 task — đếm số lần AI phải hỏi lại.

Lớp 4 · Checkpoint — mini-evidence

Nộp: CLAUDE.md cho repo cá nhân + ghi chú “AI hỏi lại mấy lần”. Pass khi đủ 5 section, nội dung khớp repo thật, và số câu hỏi lại giảm so với không có file.

A1-L2-N2.6 — Anti-pattern — context file phình to / lỗi thời

| **Thời lượng** | **Tiêu chí neo**   | **Checkpoint**                                |
|----------------|--------------------|-----------------------------------------------|
| 10 phút        | **C5 (phán đoán)** | Quiz: tìm 3 vấn đề trong 1 CLAUDE.md mẫu xấu. |

**Mục tiêu học:** Nhận ra context file cũng có thể trở thành gánh nặng; biết giữ nó gọn, đúng, sống.

Lớp 1 · Hook — tại sao bài này quan trọng

Hai cách một CLAUDE.md tốt biến thành xấu: PHÌNH TO (nhồi mọi thứ tới mức AI loãng context, không phân biệt được điều quan trọng) và LỖI THỜI (nói một đằng, repo một nẻo). Biết tránh hai cái này là sắc thái cuối của C5.

Lớp 2 · Worked example (làm mờ dần)

**File mẫu xấu (học viên tìm lỗi):**

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p># CLAUDE.md</p>
<p>## Tổng quan</p>
<p>Dự án này dùng React. Cũng dùng Angular. Và Vue. &lt;- mâu thuẫn?</p>
<p>## Quy ước</p>
<p>(dán nguyên 400 dòng coding style copy từ blog) &lt;- phình to</p>
<p>## Lệnh</p>
<p>npm run serve &lt;- nhưng package.json chỉ có 'dev' &lt;- lỗi thời</p></td>
</tr>
</tbody>
</table>

*Ba lỗi: nội dung mâu thuẫn (3 framework), phình to (400 dòng generic làm loãng), lỗi thời (lệnh không tồn tại).*

Lớp 3 · Hands-on có ràng buộc

Cho 1 CLAUDE.md mẫu xấu khác, học viên đánh dấu ≥3 vấn đề và đề xuất sửa.

Lớp 4 · Checkpoint — mini-evidence

Nộp: danh sách 3 vấn đề + cách sửa. Pass khi tìm đúng ≥3 và đề xuất sửa hợp lý (gọn lại / cập nhật / bỏ mâu thuẫn).

Capstone A1-L2-N2 — chấm C5 (context file cải thiện output)

Capstone N2 yêu cầu nhiều hơn “viết được CLAUDE.md”: học viên phải CHỨNG MINH context file cải thiện output AI thật, bằng so sánh có/không file. Đây là cách kiểm C5 met ở mức áp dụng, không phải chỉ trình bày.

Đề bài (1 trong ≥3 biến thể rotate)

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Biến thể A</strong></p>
<p>Viết CLAUDE.md hoàn chỉnh cho một repo (vcoder-shop hoặc repo cá nhân), rồi chứng minh nó cải thiện output AI so với khi không có.</p>
<p>Nộp: (1) CLAUDE.md; (2) hai prompt log cho CÙNG một task — một lần không có context file, một lần có; (3) so sánh ngắn chỉ ra cải thiện cụ thể (AI bớt hỏi lại / không vi phạm off-limits / đúng quy ước hơn).</p></td>
</tr>
</tbody>
</table>

Biến thể B: “nhận một CLAUDE.md lỗi thời, sửa cho khớp repo + chứng minh khác biệt”. Biến thể C: “viết CLAUDE.md cho repo có vùng nhạy cảm + chứng minh AI tôn trọng off-limits”.

Bảng chấm Capstone (judge → luật cứng)

| **Khía cạnh**            | **Judge kiểm (met khi…)**                         | **Evidence**           |
|--------------------------|---------------------------------------------------|------------------------|
| **Cấu trúc (C5a)**       | ≥4/5 section, nội dung cụ thể cho repo.           | CLAUDE.md              |
| **Off-limits (C5b)**     | có ≥1 vùng cấm rõ + lý do.                        | section off-limits     |
| **Cải thiện thực (C5c)** | so sánh cho thấy khác biệt cụ thể, quan sát được. | 2 prompt log + so sánh |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Luật cứng pass Capstone</strong></p>
<p>PASS khi C5a ∧ C5c met (cấu trúc đủ + chứng minh được cải thiện thật). C5b (off-limits) củng cố — thiếu thì ghi chú, không fail trừ khi repo có vùng nhạy cảm rõ ràng. Bẫy: so sánh chung chung “file giúp AI tốt hơn” không tính C5c — phải chỉ khác biệt quan sát được (vd “lần không file AI hỏi lại 4 lần và sửa nhầm payment; lần có file 0 câu hỏi, không đụng payment”).</p></td>
</tr>
</tbody>
</table>

Khoá level L2 — N1 + N2 đã đủ ngưỡng tốt nghiệp

Với N1 và N2 hoàn tất, học viên đã luyện đủ 4 tiêu chí cứng của ngưỡng L2:

| **Tiêu chí**            | **Luyện ở** | **Chấm ở Capstone**        |
|-------------------------|-------------|----------------------------|
| **C1 Scoping**          | N1.1, N1.5  | Capstone N1 (cứng)         |
| **C2 Constraints**      | N1.2, N2.3  | Capstone N1 (củng cố) + N2 |
| **C3 Plan-first**       | N1.3, N1.7  | Capstone N1 (cứng)         |
| **C4 Accept. criteria** | N1.4, N1.6  | Capstone N1 (cứng)         |
| **C5 Context file**     | N2.1–N2.6   | Capstone N2 (cứng)         |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Điều kiện mở Level Gate Exam L2</strong></p>
<p>Pass HẾT Capstone trong level L2 (N1 + N2, và các node A2/A4 của level theo Learning Path) → mở Gate Exam L2. Luật cứng computeLevel: L2 = C1 ∧ C2 ∧ C3 ∧ C5. Đạt L2 trên A1 là một trong các điều kiện AI-Ready (§5.1).</p></td>
</tr>
</tbody>
</table>

*— Hết đặc tả nội dung Node A1-L2-N2 —*

Neo: Source of Truth v1.0 §4.1 · Scoring Guide C1–C5 · Track A1 Spec §4.3 · rubric_a1.yaml
