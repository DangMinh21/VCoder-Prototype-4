**VCODER**

**TRACK A1 — AI DIRECTION & CONTEXT ENGINEERING**

Đặc tả track dọc hoàn chỉnh — L0 → L4

*Reference implementation cho chiến lược vertical build*

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Tài liệu này là gì</strong></p>
<p>Đặc tả đầy đủ track A1 — trục đi đầu trong chiến lược build dọc. A1 đóng vai trò reference template: 4 track còn lại (A2–A5) tái sử dụng cùng cấu trúc node/capstone/gate-exam/rubric, chỉ thay nội dung và config.</p>
<p>Neo vào Source of Truth v1.1 (rubric A1 §4.1, ngưỡng §5, mô hình test-gated §6). Khi mâu thuẫn với SoT, SoT thắng.</p></td>
</tr>
</tbody>
</table>

Mục lục

1\. Tổng quan track A1

A1 — AI Direction & Context Engineering — đo năng lực điều khiển AI có chủ đích: giao việc rõ, chia task, quản context, đặt ràng buộc TRƯỚC khi agent code. Đây là trục đặc trưng nhất của “điều khiển AI” và là trục gating bắt buộc (≥ L2 để tốt nghiệp AI-Ready). Trọng số 25% trong tổng profile, Bloom chính Apply → Evaluate, ánh xạ SFIA 9: AI & Data Literacy + AIPD.

1.1 Vì sao A1 đi đầu trong build dọc

- Kể chuyện tốt nhất với stakeholder: “đo được năng lực điều khiển AI” là lời hứa cốt lõi của VCoder, A1 chứng minh trực tiếp lời hứa đó.

- Là trục gating trọng số cao nhất (cùng A2) — chứng minh giá trị ở A1 là chứng minh ở phần có ảnh hưởng lớn nhất tới kết quả tốt nghiệp.

- Evidence dễ chấm bằng LLM-as-judge: artifact của A1 (prompt, plan, CLAUDE.md, context file) là văn bản có cấu trúc — phù hợp judge prompt, dễ làm ground-truth set.

- Đường đi end-to-end gọn: test A1 → chấm AI → Profile (single-axis) → Learning Path A1 → Gate Exam — demo được trong 2 phút.

1.2 Phạm vi quyết định tạm thời (vertical-1)

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Quyết định có thời hạn — ghi vào SoT Change Log</strong></p>
<p>1. Cấu phần đa-trục (Profile radar, Leaderboard, Dashboard) hiển thị ở chế độ single-axis trong giai đoạn vertical-1: radar 1 cánh / progress bar A1, không giả lập 4 trục còn lại.</p>
<p>2. Scoring engine, judge prompt, rubric config, item bank schema thiết kế generic-by-axis; A1 là reference. Track 2–5 chủ yếu nạp config + nội dung, không viết lại engine.</p>
<p>3. “Level progression” trong vertical-1 = tiến L0→L4 RIÊNG trong A1 (Gate Exam mỗi level chỉ đo A1). Khái niệm “AI-Ready tổng” (đủ ngưỡng cả 5 trục) tạm hoãn tới khi đủ trục.</p></td>
</tr>
</tbody>
</table>

2\. Kiến trúc track — cấu trúc 3 tầng

Track A1 chạy theo mô hình test-gated learning của SoT §6, áp dụng cho một trục. Ba tầng gating xếp chồng:

| **Tầng**          | **Đơn vị**            | **Cơ chế pass**                                          | **Ai chấm**                            |
|-------------------|-----------------------|----------------------------------------------------------|----------------------------------------|
| Lesson checkpoint | Mỗi micro-lesson      | Quiz / hands-on submit nhỏ, xác nhận đã nắm              | Tất định (quiz) / self-check           |
| Node Capstone     | Mỗi node (cụm lesson) | Bài Capstone của node, đạt rubric node                   | LLM-as-judge → luật cứng               |
| Level Gate Exam   | Mỗi level (L0→L4)     | Pass HẾT Capstone trong level → mở Gate Exam, ngưỡng 80% | MCQ tất định + judge (nếu có artifact) |

**Luồng học viên trong A1:** Test định vị (chỉ A1) → xếp level khởi điểm → vào level → học lesson + pass checkpoint → pass Capstone từng node → khi đủ Capstone, mở Level Gate Exam → pass (≥80%) → lên level kế. Lặp tới L2 (ngưỡng tốt nghiệp A1) và tiếp tới L4 nếu muốn Advanced.

2.1 Cấu trúc node trong track A1

Track A1 gồm 5 level, mỗi level 1–2 node tập trung vào A1. Tổng quan:

| **Level** | **Tên (Bộ A)**       | **Node A1**                                                     | **Số lesson** | **Outcome ship được**                                       |
|-----------|----------------------|-----------------------------------------------------------------|---------------|-------------------------------------------------------------|
| L0        | AI-Curious           | A1-L0-N1: Prompt đầu tiên                                       | 5             | Prompt đơn, mô tả yêu cầu bằng lời, chạy ra code            |
| L1        | Vibe Coder           | A1-L1-N1: Iterate & cấp context                                 | 6             | Multi-turn, @mention context, prototype 3 feature           |
| L2        | AI-Ready Engineer 🎓 | A1-L2-N1: Scoped & Plan-first A1-L2-N2: CLAUDE.md & constraints | 7 + 6         | CLAUDE.md chuẩn, Plan Mode, scoped prompt có ràng buộc      |
| L3        | Context Engineer     | A1-L3-N1: Context pack & SKILL files                            | 6             | 4 SKILL.md, context pack đóng gói cho team, off-limits zone |
| L4        | Agentic Engineer     | A1-L4-N1: Multi-agent direction                                 | 6             | Workflow multi-agent có role, handoff, meta-prompt review   |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Ngưỡng tốt nghiệp A1</strong></p>
<p>A1 ≥ L2 là BẮT BUỘC để đạt AI-Ready. Học viên phải pass Gate Exam L2 (gồm pass hết Capstone L0+L1+L2). L3–L4 là tuyến nâng cao (Advanced status), không bắt buộc.</p></td>
</tr>
</tbody>
</table>

3\. Rubric A1 — Behavioral Anchors (canonical, SoT §4.1)

Đây là descriptor chuẩn để chấm và hiển thị. Mọi Capstone và Gate Exam trong track A1 phải neo vào các anchor này — không thêm anchor ngoài SoT.

| **Level**            | **Behavioral anchor — học viên làm được**                                                                                                  |
|----------------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| L0 AI-Curious        | Câu hỏi đơn giản cho AI (“viết function X”); không context, không scoping; accept-all không review.                                        |
| L1 Vibe Coder        | Iterate nhiều prompt khi AI sai; thêm context cơ bản; giải thích vấn đề thay vì yêu cầu solution. Task vẫn lớn, thiếu acceptance criteria. |
| L2 AI-Ready Engineer | Scoped prompt (giới hạn file/folder); constrained (khai báo ràng buộc); plan-first; có CLAUDE.md / context file.                           |
| L3 Context Engineer  | Context engineering hoàn chỉnh: schema, constraints, examples; quản context window; anchor reference app; off-limits zone.                 |
| L4 Agentic Engineer  | Workflow lặp lại cho team: role, structured handoff, system prompt multi-agent, đánh giá output giữa các bước (meta-prompting).            |

3.1 Tiêu chí chấm rời rạc (met/not-met) — đầu vào cho luật cứng

Theo cơ chế chấm canonical (DEC-1): LLM-as-judge KHÔNG tự chọn level. Judge chỉ trả các tiêu chí rời rạc met/not-met + evidence; level mỗi phần suy ra bằng LUẬT CỨNG. Bộ tiêu chí A1:

| **Mã** | **Tiêu chí (criterion)**                                                           | **Quan sát ở đâu** |
|--------|------------------------------------------------------------------------------------|--------------------|
| A1.C1  | Có scoping: giới hạn file/folder/phạm vi thay đổi rõ ràng                          | prompt, plan       |
| A1.C2  | Có constraints: khai báo ràng buộc (lib, style, không-được-làm) trước khi code     | prompt, CLAUDE.md  |
| A1.C3  | Plan-first: có kế hoạch ≥ bước trước khi yêu cầu sinh code                         | plan artifact      |
| A1.C4  | Có acceptance criteria: nêu điều kiện nghiệm thu output                            | prompt, plan       |
| A1.C5  | Có context file: CLAUDE.md / agents.md đủ section, cập nhật theo task              | repo file          |
| A1.C6  | Context engineering nâng cao: schema/examples/off-limits zone, quản context window | context pack       |
| A1.C7  | Multi-agent direction: role + structured handoff + meta-prompt review giữa bước    | workflow doc       |
| A1.C8  | Giải thích được lựa chọn direction (viva cross-check P5)                           | viva transcript    |

3.2 Luật cứng suy ra level A1 (rule-based, không để LLM quyết)

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Mapping tiêu chí → level (rubric_a1.yaml)</strong></p>
<p>L0: không C1 và không C2 (accept-all, không scoping).</p>
<p>L1: có dấu hiệu iterate/cấp context (C2 một phần) nhưng KHÔNG đạt C1+C3 đồng thời.</p>
<p>L2: C1 ∧ C2 ∧ C3 ∧ C5 (scoped + constrained + plan-first + có context file). NGƯỠNG TỐT NGHIỆP.</p>
<p>L3: đạt L2 ∧ C6 (context engineering hoàn chỉnh).</p>
<p>L4: đạt L3 ∧ C7 (multi-agent direction có meta-review).</p>
<p>C8 (viva) dùng cross-check: nếu artifact đạt Lx nhưng viva fail giải thích direction → hạ 1 level + red-flag “viva fail”.</p></td>
</tr>
</tbody>
</table>

4\. Chi tiết node, lesson & checkpoint

4.1 Level L0 — AI-Curious

A1-L0-N1 — Prompt đầu tiên

**Outcome:** Mô tả yêu cầu bằng lời cho AI và chạy được code AI sinh ra; biết báo lỗi cho AI sửa.

**Anchor đo:** L0: câu hỏi đơn giản, không context, accept-all.

| **Lesson** | **Tên & objective**                                      | **Phút** | **Checkpoint**                         |
|------------|----------------------------------------------------------|----------|----------------------------------------|
| A1-L0-N1.1 | AI coding tools là gì — ChatGPT vs Cursor vs Claude Code | 10       | Quiz 3 câu: chọn tool cho 3 scenario   |
| A1-L0-N1.2 | Prompt đầu tiên — mô tả yêu cầu bằng tiếng Việt          | 12       | Code chạy ra kết quả đúng (screenshot) |
| A1-L0-N1.3 | Cấu trúc một prompt tối thiểu — việc gì, ngôn ngữ gì     | 12       | 3 prompt ra code chạy được             |
| A1-L0-N1.4 | Khi code AI lỗi — cách báo lỗi cho AI                    | 12       | AI sửa được, code chạy lại OK          |
| A1-L0-N1.5 | Nhận ra giới hạn: vì sao prompt mơ hồ cho kết quả sai    | 10       | Quiz 3 câu: chấm good/bad prompt       |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Capstone A1-L0-N1</strong></p>
<p>Đề: Dùng AI sinh 1 script nhỏ (vd: đọc CSV, in tổng theo cột) chỉ bằng prompt mô tả.</p>
<p>Nộp: prompt log + code + screenshot kết quả.</p>
<p>Pass khi: code chạy đúng yêu cầu; thể hiện được hành vi L0 (mô tả yêu cầu rõ tối thiểu). Judge kiểm: có mô tả yêu cầu rõ không (chưa cần scoping).</p></td>
</tr>
</tbody>
</table>

4.2 Level L1 — Vibe Coder

A1-L1-N1 — Iterate & cấp context

**Outcome:** Iterate qua nhiều turn khi AI sai; cấp context cơ bản (@mention, paste code cũ); build prototype 3 feature.

**Anchor đo:** L1: iterate nhiều prompt; thêm context cơ bản; giải thích vấn đề thay vì đòi solution.

| **Lesson** | **Tên & objective**                          | **Phút** | **Checkpoint**                                |
|------------|----------------------------------------------|----------|-----------------------------------------------|
| A1-L1-N1.1 | Multi-turn dialog — iterate khi AI chưa đúng | 15       | Feature hoàn chỉnh + log cho thấy iterate     |
| A1-L1-N1.2 | Cấp context — @mention file / paste code cũ  | 12       | AI sửa đúng vì có đủ context                  |
| A1-L1-N1.3 | Giải thích VẤN ĐỀ thay vì yêu cầu SOLUTION   | 12       | Quiz: viết lại 3 prompt theo hướng nêu vấn đề |
| A1-L1-N1.4 | Few-shot đơn giản — đưa ví dụ cho AI         | 12       | AI ra output đúng format mẫu                  |
| A1-L1-N1.5 | 3 mode Cursor + Claude Code first session    | 12       | Screenshot 3 mode + case dùng                 |
| A1-L1-N1.6 | Composer multi-file — cấp context nhiều file | 13       | 4 file update đúng, không miss                |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Capstone A1-L1-N1</strong></p>
<p>Đề: Build prototype 3 feature (vd: todo app có thêm/xóa/lọc) bằng AI, qua nhiều turn.</p>
<p>Nộp: repo + prompt/dialog log + ghi chú context đã cấp.</p>
<p>Pass khi: 3 feature chạy; log cho thấy iterate có chủ đích + có cấp context (C2 một phần). Judge kiểm C2; KHÔNG yêu cầu C1+C3.</p></td>
</tr>
</tbody>
</table>

4.3 Level L2 — AI-Ready Engineer 🎓 (NGƯỠNG TỐT NGHIỆP)

A1-L2-N1 — Scoped & Plan-first

**Outcome:** Viết scoped prompt (giới hạn file/folder), khai báo ràng buộc, dùng Plan Mode trước khi sinh code, nêu acceptance criteria.

**Anchor đo:** L2: scoped + constrained + plan-first.

| **Lesson** | **Tên & objective**                               | **Phút** | **Checkpoint**                           |
|------------|---------------------------------------------------|----------|------------------------------------------|
| A1-L2-N1.1 | Scoping — giới hạn file/folder/phạm vi thay đổi   | 12       | 3 prompt có scope rõ                     |
| A1-L2-N1.2 | Constraints — khai báo ràng buộc trước khi code   | 12       | Prompt liệt kê ≥3 ràng buộc + off-limits |
| A1-L2-N1.3 | Plan Mode trong Claude Code                       | 12       | Plan ≥5 step + screenshot                |
| A1-L2-N1.4 | Acceptance criteria — điều kiện nghiệm thu output | 12       | Mỗi task kèm AC kiểm được                |
| A1-L2-N1.5 | Anatomy of a great prompt — 5 thành phần          | 12       | 3 prompt ra output đúng ngay lần 1       |
| A1-L2-N1.6 | Output format — structured response               | 10       | 5/5 output đúng format yêu cầu           |
| A1-L2-N1.7 | Khi nào KHÔNG dùng plan-first — chi phí/lợi ích   | 10       | Quiz: phân loại 4 task plan/no-plan      |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Capstone A1-L2-N1</strong></p>
<p>Đề: Thêm 1 feature vào codebase có sẵn, dùng Plan Mode + scoped prompt + ràng buộc + AC.</p>
<p>Nộp: plan, prompt log, diff, ghi chú scope + AC.</p>
<p>Pass khi: judge xác nhận C1 ∧ C3 ∧ C4 met; thay đổi nằm trong scope khai báo.</p></td>
</tr>
</tbody>
</table>

A1-L2-N2 — CLAUDE.md & context file

**Outcome:** Viết CLAUDE.md chuẩn (5 section), cập nhật theo sprint; dùng context file để giữ direction nhất quán.

**Anchor đo:** L2: có CLAUDE.md / context file.

| **Lesson** | **Tên & objective**                                | **Phút** | **Checkpoint**                        |
|------------|----------------------------------------------------|----------|---------------------------------------|
| A1-L2-N2.1 | CLAUDE.md là gì & vì sao quan trọng                | 10       | Quiz 3 câu                            |
| A1-L2-N2.2 | Cấu trúc CLAUDE.md chuẩn — 5 section               | 15       | CLAUDE.md đủ 5 section                |
| A1-L2-N2.3 | Khai báo ràng buộc & off-limits trong context file | 12       | File có mục off-limits rõ             |
| A1-L2-N2.4 | Update CLAUDE.md theo sprint                       | 10       | Diff CLAUDE.md ≥3 thay đổi meaningful |
| A1-L2-N2.5 | Context file cho dự án thật — case study           | 13       | Áp dụng vào repo cá nhân              |
| A1-L2-N2.6 | Anti-pattern: context file phình to / lỗi thời     | 10       | Quiz: tìm 3 vấn đề trong file mẫu     |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Capstone A1-L2-N2</strong></p>
<p>Đề: Viết CLAUDE.md hoàn chỉnh cho 1 repo, rồi chứng minh nó cải thiện output AI so với không có.</p>
<p>Nộp: CLAUDE.md + 2 prompt log (có/không context file) + so sánh.</p>
<p>Pass khi: judge xác nhận C5 met (đủ section, có ràng buộc, áp dụng được); so sánh cho thấy cải thiện.</p></td>
</tr>
</tbody>
</table>

4.4 Level L3 — Context Engineer

A1-L3-N1 — Context pack & SKILL files

**Outcome:** Context engineering hoàn chỉnh: schema/constraints/examples, off-limits zone, quản context window; đóng gói context pack cho team.

**Anchor đo:** L3: context engineering hoàn chỉnh; anchor reference app; off-limits zone.

| **Lesson** | **Tên & objective**                                    | **Phút** | **Checkpoint**                        |
|------------|--------------------------------------------------------|----------|---------------------------------------|
| A1-L3-N1.1 | SKILL.md là gì — đóng gói workflow lặp lại             | 12       | Quiz 3 câu                            |
| A1-L3-N1.2 | Schema + examples trong context — few-shot có cấu trúc | 12       | AI follow đúng schema                 |
| A1-L3-N1.3 | Quản context window — cái gì giữ, cái gì cắt           | 12       | Tối ưu 1 context dài, giữ chất lượng  |
| A1-L3-N1.4 | Off-limits zone & anchor reference app                 | 12       | AI tôn trọng vùng cấm trong test      |
| A1-L3-N1.5 | Build 4 SKILL.md (test/security/refactor/migration)    | 15       | 4 skill work end-to-end               |
| A1-L3-N1.6 | Context pack — đóng gói full cho team onboard          | 15       | Teammate dùng pack onboard thành công |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Capstone A1-L3-N1</strong></p>
<p>Đề: Đóng gói 1 context pack (CLAUDE.md + 4 SKILL.md + schema + off-limits) cho 1 dự án, để teammate dùng được.</p>
<p>Nộp: context pack + log teammate dùng thử + ghi chú quản context window.</p>
<p>Pass khi: judge xác nhận C6 met; pack được 1 người khác dùng onboard mà không cần giải thích thêm.</p></td>
</tr>
</tbody>
</table>

4.5 Level L4 — Agentic Engineer

A1-L4-N1 — Multi-agent direction

**Outcome:** Thiết kế workflow multi-agent lặp lại cho team: phân role, structured handoff, system prompt, meta-prompt review giữa các bước.

**Anchor đo:** L4: workflow team; role + structured handoff + meta-prompting.

| **Lesson** | **Tên & objective**                                  | **Phút** | **Checkpoint**                      |
|------------|------------------------------------------------------|----------|-------------------------------------|
| A1-L4-N1.1 | Vì sao multi-agent — chia direction theo role        | 12       | Quiz: map 3 task → role agent       |
| A1-L4-N1.2 | System prompt cho từng role (planner/coder/reviewer) | 13       | 3 system prompt phân vai rõ         |
| A1-L4-N1.3 | Structured handoff — hợp đồng dữ liệu giữa agent     | 12       | Định nghĩa schema handoff           |
| A1-L4-N1.4 | Meta-prompting — đánh giá output giữa các bước       | 12       | Review step bắt được lỗi inject     |
| A1-L4-N1.5 | Build workflow 3-agent end-to-end                    | 15       | Workflow chạy thông, có review gate |
| A1-L4-N1.6 | Lặp lại cho team — đóng thành template               | 12       | Template được team dùng lại         |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Capstone A1-L4-N1</strong></p>
<p>Đề: Thiết kế + chạy workflow multi-agent (≥3 role) có structured handoff và meta-review giữa bước, cho 1 bài toán thật.</p>
<p>Nộp: workflow doc + system prompt từng role + log có review gate + ghi chú direction.</p>
<p>Pass khi: judge xác nhận C7 met; review gate thực sự chặn được 1 lỗi cố tình inject.</p></td>
</tr>
</tbody>
</table>

5\. Level Gate Exam — A1 (build THẬT ở V0, ADR-011)

Mỗi level có một Gate Exam. Điều kiện mở: đã pass HẾT Capstone của mọi node trong level (gating Hướng B). Pass/fail theo ngưỡng 80%; fail → quay lại học node liên quan, thi lại sau cooldown mặc định 24h.

5.1 Cấu trúc mỗi Gate Exam A1

| **Level**  | **Phần MCQ (item bank A1)**                             | **Phần artifact (nếu có)**                                                          | **Ngưỡng** |
|------------|---------------------------------------------------------|-------------------------------------------------------------------------------------|------------|
| L0 Gate    | 8 MCQ: nhận diện prompt tốt/xấu, tool phù hợp           | —                                                                                   | 80%        |
| L1 Gate    | 8 MCQ: iterate, cấp context, nêu vấn đề vs solution     | 1 micro-task: sửa prompt mơ hồ thành rõ                                             | 80%        |
| L2 Gate 🎓 | 10 MCQ: scoping, constraints, plan-first, AC, CLAUDE.md | 1 artifact: viết scoped+constrained prompt + plan cho đề cho sẵn (judge chấm C1–C5) | 80%        |
| L3 Gate    | 8 MCQ: context engineering, off-limits, context window  | 1 artifact: review & vá 1 context pack lỗi                                          | 80%        |
| L4 Gate    | 8 MCQ: multi-agent, handoff, meta-prompt                | 1 artifact: phác workflow multi-agent cho đề mới                                    | 80%        |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Chống học vẹt (ADR-011)</strong></p>
<p>Rút N câu MCQ từ item bank của level, giữ phân bố độ khó, khác nhau giữa các lần thi.</p>
<p>Phần artifact dùng đề rotate (≥3 biến thể/level) để không nhớ đáp án.</p>
<p>Điểm tổng Gate = trọng số MCQ + artifact; cả hai phần đều phải đạt ngưỡng tối thiểu riêng (MCQ ≥80%, artifact: tiêu chí trọng tâm của level phải met).</p></td>
</tr>
</tbody>
</table>

5.2 Item bank A1 — yêu cầu tối thiểu V0

- MCQ: ≥ 40 câu phủ L0–L2 (trọng tâm tốt nghiệp), ≥ 15 câu mỗi level L3/L4. Mỗi câu gắn answer_key (chấm tất định trong DB) + nhãn độ khó + anchor đo.

- Artifact prompt: ≥ 3 đề/level cho L2–L4, mỗi đề kèm judge prompt + ground-truth label (do người chú thích độc lập).

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Cờ kỹ thuật — ground truth</strong></p>
<p>Ground-truth label cho LLM-as-judge PHẢI đến từ chú thích người độc lập, KHÔNG được suy ra từ chính output của LLM. Cần kiểm điểm này trong repo (A20-App-009) trước khi đo agreement.</p></td>
</tr>
</tbody>
</table>

6\. Test định vị, evidence & Profile (single-axis)

Track A1 nhận học viên từ test định vị. A1 được đo chủ yếu ở P4 (Prompt/Plan), cross-check ở P5 (Mini-viva) — theo bản đồ test→evidence của SoT §7.

| **Phần test**  | **Vai trò với A1**                | **Evidence sinh ra**                                          |
|----------------|-----------------------------------|---------------------------------------------------------------|
| P4 Prompt/Plan | Đo chính                          | plan, scoped prompt, context/constraints, acceptance criteria |
| P5 Mini-viva   | Cross-check (C8)                  | giải thích lựa chọn direction & đánh đổi                      |
| P1 MCQ         | Cấp tín hiệu nông về khái niệm A1 | đáp án MCQ về prompting/context (answer_key)                  |

6.1 Hiển thị Profile ở giai đoạn vertical-1

- Single-axis view: thanh tiến độ A1 (L0→L4) + level hiện tại + anchor mô tả, thay vì radar 5 cánh trống.

- Gap analysis A1: chỉ ra tiêu chí (C1–C8) còn not-met → map sang node cần học.

- 3 quick wins: node gần nhất giúp lên tiêu chí còn thiếu.

- Red flag A1: nếu viva fail (không giải thích nổi direction) → highlight riêng, không bị che bởi điểm.

6.2 Chỉ số thành công track A1 (V0)

| **Chỉ số**            | **Mục tiêu V0**                             | **Cách đo**                                                |
|-----------------------|---------------------------------------------|------------------------------------------------------------|
| Độ tin cậy chấm A1    | AI↔human agreement tương đương kappa \> 0.7 | So judge vs ground-truth label người chú thích trên set A1 |
| Hoàn tất track tới L2 | ≥ X% học viên thử nghiệm pass Gate L2       | Tỷ lệ pass Gate Exam L2                                    |
| Demo end-to-end       | ≤ 2 phút mỗi phần                           | Walkthrough test→chấm→Profile→path→gate                    |

7\. A1 là reference template — tái dùng cho A2–A5

Để build dọc không tạo nợ kiến trúc, mọi thành phần A1 thiết kế generic theo trục. Track sau chỉ thay config + nội dung, không viết lại engine.

| **Thành phần**     | **Phần generic (dùng chung)**                                       | **Phần config theo trục**                        |
|--------------------|---------------------------------------------------------------------|--------------------------------------------------|
| Scoring engine     | Pipeline: judge → tiêu chí met/not-met → luật cứng → level          | Bộ tiêu chí (Cx) + bảng luật cứng của trục       |
| Judge prompt       | Khung prompt: vai trò, định dạng output JSON tiêu chí + evidence    | Mô tả tiêu chí, ví dụ met/not-met của trục       |
| Rubric config      | Schema rubric\_\<axis\>.yaml (anchor L0–L4, mapping tiêu chí→level) | Nội dung anchor & mapping của trục               |
| Item bank          | Schema bảng item (axis, level, difficulty, answer_key, anchor)      | Câu hỏi + artifact đề + ground-truth của trục    |
| Node/Capstone/Gate | Cấu trúc 3 tầng + ngưỡng 80% + cooldown + chống học vẹt             | Nội dung lesson, đề Capstone, item Gate của trục |
| Profile view       | Single-axis component (progress + gap + quick wins + red flag)      | Anchor mô tả & danh sách tiêu chí của trục       |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Definition of Done — Track A1 (gate để mở build A2)</strong></p>
<p>rubric_a1.yaml + judge_prompt_a1 + item bank A1 (≥ ngưỡng §5.2) đã có và validate.</p>
<p>Scoring engine generic chạy A1 end-to-end; luật cứng (không LLM tự chọn level) đã kiểm.</p>
<p>Ground-truth A1 do người chú thích độc lập; agreement đo được, mục tiêu kappa &gt; 0.7.</p>
<p>Demo: test→chấm AI→Profile A1→Learning Path A1→Gate Exam L2 chạy thông trong 2 phút/phần.</p>
<p>Tài liệu quyết định vertical-1 đã ghi vào SoT Change Log.</p></td>
</tr>
</tbody>
</table>

*— Hết đặc tả Track A1 —*
