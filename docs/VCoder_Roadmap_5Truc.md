**VCODER**

**ROADMAP 5 TRỤC NĂNG LỰC**

Chiến lược vertical build — từng track độc lập, A1 đi đầu

*Tài liệu trình bày cho Ban tổ chức · Mentor · Stakeholder*

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Đọc tài liệu này thế nào</strong></p>
<p>Đây là bản đồ toàn cảnh 5 trục năng lực và trình tự xây dựng. Mức chi tiết khác nhau theo chủ đích: Trục A1 đã được đặc tả sâu tới tầng build (tài liệu riêng); A2–A5 trình bày ở tầng roadmap — anchor mỗi cấp độ, node tiêu biểu, điểm đo, mốc chứng minh giá trị.</p>
<p>Lý do chênh lệch là CỐ Ý: vertical build nghĩa là hoàn thiện và kiểm chứng một trục trước, rút bài học, rồi mới nhân khung sang trục kế. Đặc tả sâu cả 5 trục ngay từ đầu sẽ phải viết lại sau khi A1 chạy thật.</p>
<p>Mọi định nghĩa neo vào Source of Truth v1.1. Khi mâu thuẫn, SoT thắng.</p></td>
</tr>
</tbody>
</table>

Mục lục

1\. Bức tranh tổng — VCoder đo gì

Trong thời đại AI sinh được sản phẩm, bản thân sản phẩm không còn là tín hiệu đáng tin về năng lực con người. VCoder đo cái khác: học viên có ĐIỀU KHIỂN được AI một cách có kiểm soát hay không. Năng lực đó được tách thành 5 trục, mỗi trục đo trên 5 cấp độ L0→L4.

| **Trục** | **Tên ngắn**      | **Trọng số** | **Đo điều gì**                                                            | **Ngưỡng tốt nghiệp** |
|----------|-------------------|--------------|---------------------------------------------------------------------------|-----------------------|
| A1       | AI Direction      | 25%          | Giao việc rõ, chia task, quản context, đặt ràng buộc trước khi agent code | ≥ L2 (bắt buộc)       |
| A2       | Output Evaluation | 25%          | Review diff, phát hiện lỗi logic, security bug, hallucination             | ≥ L2 (bắt buộc)       |
| A3       | Recovery & Debug  | 20%          | Khi agent sai: tìm nguyên nhân, giới hạn scope, rollback/fix có lý do     | ≥ L1                  |
| A4       | Eng. Foundations  | 20%          | Test, Git hygiene, secret management, kiểm tra data access cơ bản         | ≥ L2 (bắt buộc)       |
| A5       | AI Product Arch   | 10%          | Tool boundary, MCP, human approval, workflow agent ở mức hệ thống         | Đo, không gate        |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>AI-Ready 🎓 nghĩa là</strong></p>
<p>Đạt A1 ≥ L2 · A2 ≥ L2 · A3 ≥ L1 · A4 ≥ L2 (A5 đo nhưng không gate). Đây là chuẩn tốt nghiệp mà nhà tuyển dụng có thể dựa vào.</p></td>
</tr>
</tbody>
</table>

1.1 Năm cấp độ chung (Bộ A)

| **Cấp độ** | **Tên**              | **Mô tả — ship được gì**                                                                      |
|------------|----------------------|-----------------------------------------------------------------------------------------------|
| L0         | AI-Curious           | Biết AI coding tools tồn tại, dùng rời rạc, chưa có workflow.                                 |
| L1         | Vibe Coder           | Dùng AI build prototype, biết iterate qua nhiều prompt. Ship demo, tool cá nhân.              |
| L2         | AI-Ready Engineer 🎓 | Vibe code CÓ TƯ DUY: scoped prompt, review diff, có test, security cơ bản. NGƯỠNG TỐT NGHIỆP. |
| L3         | Context Engineer     | Thiết kế workflow AI cho team, MCP stack, SKILL files, anchor reference app.                  |
| L4         | Agentic Engineer     | Điều phối multi-agent, eval pipeline, AI-native product có observability & governance.        |

2\. Chiến lược vertical build & trình tự trục

Thay vì xây cùng lúc cả 5 trục ở mọi cấp độ (build ngang — chậm chứng minh giá trị, tốn công thiết kế nội dung/test đồng loạt), VCoder xây DỌC: hoàn thiện một trục end-to-end, kiểm chứng độ tin cậy chấm, rồi nhân khung sang trục kế. Mỗi trục là một track độc lập dùng chung engine chấm.

2.1 Trình tự đề xuất & lý do

| **Thứ tự** | **Trục**               | **Vì sao ở vị trí này**                                                                                                           |
|------------|------------------------|-----------------------------------------------------------------------------------------------------------------------------------|
| 1          | A1 — AI Direction      | Lời hứa cốt lõi của VCoder; trọng số cao nhất; evidence (prompt/plan/context) dễ chấm bằng LLM-as-judge → làm reference template. |
| 2          | A2 — Output Evaluation | Cùng trọng số 25%, bắt buộc tốt nghiệp; evidence (findings list) cũng dạng văn bản có cấu trúc, gần A1 → tái dùng engine dễ nhất. |
| 3          | A4 — Eng. Foundations  | Bắt buộc tốt nghiệp; phần lớn đo nông bằng MCQ (P1) → chi phí item bank thấp, bổ sung nhanh.                                      |
| 4          | A3 — Recovery & Debug  | Ngưỡng chỉ ≥ L1; đo qua recovery note ở P3 → ít rủi ro gating, làm sau khi engine ổn định.                                        |
| 5          | A5 — AI Product Arch   | Không gate (chỉ đo); trọng số thấp nhất 10%; đo chủ yếu qua viva → để cuối, ít ảnh hưởng kết quả tốt nghiệp.                      |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Nguyên tắc nhân khung (generic-by-axis)</strong></p>
<p>Engine chấm, khung judge prompt, schema rubric/item bank, và component Profile single-axis đều thiết kế dùng chung. Mỗi track mới chủ yếu NẠP config + nội dung, không viết lại engine.</p>
<p>Track A1 phải đạt Definition of Done (agreement ~kappa &gt; 0.7, demo 2 phút) TRƯỚC khi mở A2 — để khung đã kiểm chứng mới nhân ra.</p></td>
</tr>
</tbody>
</table>

3\. Chi tiết từng trục

Mỗi trục trình bày: định danh, điểm đo trong bài test, node tiêu biểu, và anchor hành vi L0→L4 (canonical, SoT §4). Track A1 có đặc tả build riêng; A2–A5 ở mức roadmap.

3.1 Trục A1 — AI Direction & Context Engineering

| **Thuộc tính**         | **Giá trị**                                                                                                                                     |
|------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------|
| Tên đầy đủ             | AI Direction & Context Engineering                                                                                                              |
| Trọng số · Ngưỡng      | 25% · ≥ L2 (bắt buộc)                                                                                                                           |
| SFIA 9 · Bloom         | AI & Data Literacy + AIPD · Apply → Evaluate                                                                                                    |
| Đo chính · Cross-check | P4 Prompt/Plan · cross-check P5 Viva                                                                                                            |
| Evidence sinh ra       | plan, scoped prompt, context/constraints, acceptance criteria                                                                                   |
| Node tiêu biểu         | Prompt đầu tiên (L0) · Iterate & cấp context (L1) · Scoped/Plan-first + CLAUDE.md (L2) · Context pack & SKILL (L3) · Multi-agent direction (L4) |
| Mức đặc tả hiện tại    | Đã đặc tả SÂU tới tầng build (tài liệu Track A1 riêng: node, lesson, Capstone, Gate Exam, rubric).                                              |

| **Cấp độ**           | **Behavioral anchor — học viên làm được**                                                            |
|----------------------|------------------------------------------------------------------------------------------------------|
| L0 AI-Curious        | Câu hỏi đơn giản cho AI; không context, không scoping; accept-all không review.                      |
| L1 Vibe Coder        | Iterate nhiều prompt khi AI sai; thêm context cơ bản; giải thích vấn đề thay vì đòi solution.        |
| L2 AI-Ready Engineer | Scoped prompt (giới hạn file/folder); constrained; plan-first; có CLAUDE.md / context file.          |
| L3 Context Engineer  | Context engineering hoàn chỉnh: schema, constraints, examples; quản context window; off-limits zone. |
| L4 Agentic Engineer  | Workflow lặp lại cho team: role, structured handoff, system prompt multi-agent, meta-prompting.      |

3.2 Trục A2 — AI Output Evaluation & Critical Review

| **Thuộc tính**         | **Giá trị**                                                                                                              |
|------------------------|--------------------------------------------------------------------------------------------------------------------------|
| Tên đầy đủ             | AI Output Evaluation & Critical Review                                                                                   |
| Trọng số · Ngưỡng      | 25% · ≥ L2 (bắt buộc)                                                                                                    |
| SFIA 9 · Bloom         | Software Testing + QA · Analyse → Evaluate                                                                               |
| Đo chính · Cross-check | P2 Audit · cross-check P5 Viva                                                                                           |
| Evidence sinh ra       | findings list (vị trí + loại + severity + reasoning)                                                                     |
| Node tiêu biểu         | Accept/Reject output AI (L1) · Code Review — reject AI khi cần (L2) · Phát hiện hallucinated API & rủi ro kiến trúc (L3) |
| Mức đặc tả hiện tại    | Roadmap — anchor + node tiêu biểu. Đặc tả build sau khi A1 đạt Definition of Done.                                       |

| **Cấp độ**           | **Behavioral anchor — học viên làm được**                                                                                  |
|----------------------|----------------------------------------------------------------------------------------------------------------------------|
| L0 AI-Curious        | Tin output AI gần như mặc định; không đọc diff hoặc chỉ kiểm giao diện cuối.                                               |
| L1 Vibe Coder        | Đọc diff cơ bản trước khi accept; phát hiện lỗi rõ như syntax/compilation; chạy app thử.                                   |
| L2 AI-Ready Engineer | Review diff trước khi accept; phát hiện hardcoded secret, SQL injection, thiếu auth, lỗi business logic; ghi reasoning.    |
| L3 Context Engineer  | Phát hiện hallucinated API, dependency rủi ro, vấn đề kiến trúc/data access khó thấy; đánh giá code quality; đề xuất test. |
| L4 Agentic Engineer  | Thiết kế eval/regression suite, multi-review workflow; build eval pipeline; honeypot test bắt hallucination có hệ thống.   |

3.3 Trục A4 — Engineering Foundations (Production-grade)

| **Thuộc tính**         | **Giá trị**                                                                                                                                       |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------|
| Tên đầy đủ             | Engineering Foundations (Production-grade)                                                                                                        |
| Trọng số · Ngưỡng      | 20% · ≥ L2 (bắt buộc)                                                                                                                             |
| SFIA 9 · Bloom         | Software Construction + Security · Apply → Create                                                                                                 |
| Đo chính · Cross-check | P1 MCQ (đo nông) · cross-check P5 Viva                                                                                                            |
| Evidence sinh ra       | đáp án MCQ test/security/git/secret; giải thích reasoning                                                                                         |
| Node tiêu biểu         | Ship sản phẩm đầu tiên (L0) · Test & Lint sau mỗi thay đổi AI (L2) · Secret Management & Security (L2) · Security gate trong CI/CD + Runbook (L3) |
| Mức đặc tả hiện tại    | Roadmap — anchor + node tiêu biểu. Phần lớn đo nông bằng MCQ → bổ sung item bank nhanh.                                                           |

| **Cấp độ**           | **Behavioral anchor — học viên làm được**                                                                         |
|----------------------|-------------------------------------------------------------------------------------------------------------------|
| L0 AI-Curious        | Không có test; commit tùy ý; có thể hardcode secret; không phân biệt prototype với production.                    |
| L1 Vibe Coder        | Chạy app thủ công; biết commit cơ bản; sửa lỗi dễ thấy.                                                           |
| L2 AI-Ready Engineer | Có unit/scenario test; dùng .env, không commit secret; commit có ý nghĩa; kiểm happy & failure path; lint cơ bản. |
| L3 Context Engineer  | Thêm CI; dependency check; data access review; migration safety; checklist deploy; security review vào CI/CD.     |
| L4 Agentic Engineer  | Thiết kế production gate, observability, incident response, maintainability guideline cho team.                   |

3.4 Trục A3 — Recovery, Debug & Resilience

| **Thuộc tính**         | **Giá trị**                                                                                                       |
|------------------------|-------------------------------------------------------------------------------------------------------------------|
| Tên đầy đủ             | Recovery, Debug & Resilience                                                                                      |
| Trọng số · Ngưỡng      | 20% · ≥ L1                                                                                                        |
| SFIA 9 · Bloom         | Software Maintenance + Incident Mgmt · Analyse → Create                                                           |
| Đo chính · Cross-check | P3 Recovery · cross-check P5 Viva                                                                                 |
| Evidence sinh ra       | recovery note (triage + bước + lý do rollback/fix)                                                                |
| Node tiêu biểu         | Debug với AI khi gặp lỗi (L1) · Root-cause & checkpoint/bisect (L2) · Recovery strategy & quarantine context (L3) |
| Mức đặc tả hiện tại    | Roadmap — anchor + node tiêu biểu. Ngưỡng chỉ ≥ L1 → ít rủi ro gating.                                            |

| **Cấp độ**           | **Behavioral anchor — học viên làm được**                                                                                     |
|----------------------|-------------------------------------------------------------------------------------------------------------------------------|
| L0 AI-Curious        | Bí là restart từ đầu hoặc bỏ cuộc; không có recovery strategy.                                                                |
| L1 Vibe Coder        | Paste error vào AI và thử đề xuất đầu; sửa lỗi đơn giản nhưng dễ kẹt vòng lặp.                                                |
| L2 AI-Ready Engineer | Đọc stack trace / test failure trước khi hỏi AI; giới hạn scope; biết checkpoint / git bisect; nêu bước xử lý an toàn.        |
| L3 Context Engineer  | Lập recovery strategy trước; tạo repro nhỏ; phân tích root cause; chọn rollback/fix-forward có lý do; quarantine context sai. |
| L4 Agentic Engineer  | Thiết kế observability, fallback, runbook và post-mortem discipline để giảm lặp lại.                                          |

3.5 Trục A5 — AI Product & System Architecture

| **Thuộc tính**         | **Giá trị**                                                                                         |
|------------------------|-----------------------------------------------------------------------------------------------------|
| Tên đầy đủ             | AI Product & System Architecture                                                                    |
| Trọng số · Ngưỡng      | 10% · Đo, KHÔNG gate                                                                                |
| SFIA 9 · Bloom         | AI/ML App Dev + Software Architecture · Evaluate → Create                                           |
| Đo chính · Cross-check | P5 Viva · cross-check P1 scenario                                                                   |
| Evidence sinh ra       | tool boundary reasoning, least-privilege, human-approval points                                     |
| Node tiêu biểu         | MCP Stack — cấu hình 3+ MCP servers (L3) · Security gate + runbook (L3) · Multi-agent phân vai (L4) |
| Mức đặc tả hiện tại    | Roadmap — anchor + node tiêu biểu. Không gate → để cuối, ít ảnh hưởng kết quả tốt nghiệp.           |

| **Cấp độ**           | **Behavioral anchor — học viên làm được**                                                 |
|----------------------|-------------------------------------------------------------------------------------------|
| L0 AI-Curious        | Chưa phân biệt chatbot, coding assistant, tool và agent workflow.                         |
| L1 Vibe Coder        | Hiểu agent gọi tools và cần giới hạn quyền, nhưng chưa thiết kế boundary rõ.              |
| L2 AI-Ready Engineer | Vẽ flow cơ bản; chọn đúng tools; áp dụng least privilege; chỉ ra điểm cần human approval. |
| L3 Context Engineer  | Thiết kế MCP stack / workflow nhiều bước có permission boundary, fallback và audit trail. |
| L4 Agentic Engineer  | Thiết kế multi-agent workflow, eval pipeline, observability và governance phù hợp rủi ro. |

4\. Roadmap theo pha & điểm chứng minh giá trị

Mỗi pha kết thúc bằng một mốc chứng minh giá trị (proof point) demo được cho stakeholder. Pha sau chỉ mở khi pha trước đạt cổng quyết định (decision gate).

| **Pha**             | **Phạm vi**                                                                           | **Proof point (demo được)**                                    | **Decision gate để sang pha kế**           |
|---------------------|---------------------------------------------------------------------------------------|----------------------------------------------------------------|--------------------------------------------|
| P0 — Nền chung      | Engine chấm generic, schema rubric/item bank, Profile single-axis, test định vị P1–P5 | Khung chấm chạy trên 1 mẫu A1; sợi chỉ test→chấm→Profile thông | Engine generic ổn định, validate           |
| P1 — Track A1 (sâu) | A1 đầy đủ L0→L4: node, Capstone, Gate Exam thật, item bank A1                         | Học viên đi A1 end-to-end tới Gate L2; agreement đo được       | A1 đạt DoD: kappa \> 0.7, demo 2 phút/phần |
| P2 — Track A2       | Nạp rubric/judge/item bank A2 vào khung đã kiểm                                       | Đo song song A1+A2 trên Profile (radar 2 cánh)                 | A2 agreement đạt ngưỡng                    |
| P3 — Track A4       | Bổ sung A4 (đo nông MCQ là chính)                                                     | Đủ 3/4 trục bắt buộc → tiệm cận chuẩn AI-Ready                 | A4 item bank đủ phủ L0–L2                  |
| P4 — Track A3       | Bổ sung A3 (ngưỡng L1)                                                                | Đủ 4 trục gating → cấp được trạng thái AI-Ready thật           | A3 recovery note chấm ổn định              |
| P5 — Track A5       | Bổ sung A5 (đo, không gate)                                                           | Profile 5 cánh đầy đủ; Advanced status                         | Hoàn tất 5 trục                            |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Vì sao trình tự này thuyết phục stakeholder</strong></p>
<p>Mỗi pha có kết quả nhìn thấy được, không phải chờ tới cuối mới có demo.</p>
<p>Giá trị cốt lõi (đo năng lực điều khiển AI) được chứng minh sớm nhất ở P1 với trục quan trọng nhất.</p>
<p>Chuẩn tốt nghiệp AI-Ready thật sự cấp được từ P4 (đủ 4 trục gating) — mốc có ý nghĩa với nhà tuyển dụng.</p></td>
</tr>
</tbody>
</table>

5\. Chỉ số thành công & rủi ro chính

5.1 Chỉ số theo dõi

| **Chỉ số**                 | **Mục tiêu**                                | **Áp dụng từ pha**     |
|----------------------------|---------------------------------------------|------------------------|
| Độ tin cậy chấm (mỗi trục) | AI↔human agreement tương đương kappa \> 0.7 | Mỗi track khi hoàn tất |
| Thời lượng demo mỗi phần   | ≤ 2 phút                                    | P1 trở đi              |
| Tỷ lệ pass Gate tốt nghiệp | Theo dõi để hiệu chỉnh ngưỡng/độ khó        | Từ khi có trục gating  |
| Phủ item bank              | Đủ số câu/đề tối thiểu mỗi level            | Mỗi track              |

5.2 Rủi ro & cách kiểm soát

| **Rủi ro**                                     | **Cách kiểm soát**                                                                                        |
|------------------------------------------------|-----------------------------------------------------------------------------------------------------------|
| Track A1 build quá riêng → A2–A5 phải viết lại | Bắt buộc engine generic-by-axis; A1 là reference; DoD trước khi mở A2.                                    |
| Profile/Leaderboard trống ở giai đoạn ít trục  | Dùng single-axis view có chủ đích; tăng dần số cánh theo pha.                                             |
| Ground-truth lệch (suy từ chính LLM)           | Ground-truth phải do người chú thích độc lập; kiểm điểm này trong repo trước khi đo agreement.            |
| LLM tự chọn level → chấm không nhất quán       | Luật cứng suy level từ tiêu chí rời rạc; LLM chỉ trả met/not-met + evidence (DEC-1).                      |
| Phình phạm vi sang trục chưa tới lượt          | Mỗi track giữ đúng một trục; phần chồng lấn (vd multi-agent) tách rõ direction (A1) vs architecture (A5). |

*— Hết roadmap 5 trục —*
