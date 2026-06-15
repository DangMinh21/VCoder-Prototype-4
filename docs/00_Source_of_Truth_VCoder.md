**AI-READY ENGINE**

**SOURCE OF TRUTH**

*Định nghĩa Canonical — 5 Trục Năng lực × 5 Cấp độ*

*Tài liệu chuẩn duy nhất (single source of truth) mà mọi cấu phần — bài test, Profile, Learning Path, Leaderboard, Dashboard — phải neo vào.*

|                        |                                                                                    |
|------------------------|------------------------------------------------------------------------------------|
| **Chương trình**       | Đào tạo 20.000 Nhân tài AI Thực chiến — Vingroup / VinUni                          |
| **Sản phẩm**           | VCoder — AI-Ready Engine                                                           |
| **Loại tài liệu**      | Source of Truth (Canonical Reference) — đánh số 00                                 |
| **Phiên bản**          | **1.0** (Unified Approved Baseline)                                                |
| **Ngày phát hành**     | 06/06/2026                                                                         |
| **Chủ sở hữu (Owner)** | PMO / Team Gamma — Lead: Đặng Văn Minh                                             |
| **Trạng thái**         | **ĐÃ CHỐT — Approved baseline**                                                    |
| **Khung tham chiếu**   | SFIA 9 · SWEBOK v4 · DigComp 2.2 · Bloom's Taxonomy                                |
| **Đồng bộ với**        | ADR-009/010/011 · PRD v1.0 · Functional Spec v1.0 · Rubric v1.0 · rubric.yaml v1.0 |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Về phiên bản 1.0 (Unified Approved Baseline)</strong></p>
<p>Đây là bản hợp nhất: toàn bộ bộ tài liệu VCoder được đồng bộ về v1.0 và chuyển trạng thái Approved. Bản này KẾ THỪA hai bản SoT trước (v1.0 baseline 01/06 + v1.1 test-gated 01/06) và HẤP THỤ đợt pivot 04/06 (ADR-009/010/011): bài test đầu vào rút còn 30–60′ gồm 5 phần P1–P5, chấm HOÀN TOÀN bằng AI, Level Gate Exam build THẬT ở V0. Lịch sử phiên bản đầy đủ ở Phụ lục B.3.</p></td>
</tr>
</tbody>
</table>

Mục lục

**0. Tài liệu này là gì & cách dùng**

**1. AI-Ready Engine — tóm tắt 1 trang**

**2. Năm trục năng lực (canonical)**

**3. Năm cấp độ L0 → L4 (canonical)**

**4. Rubric chi tiết — 5 trục × 5 cấp độ (Behavioral Anchors)**

**5. Ngưỡng tốt nghiệp & Readiness Status (canonical)**

**6. Mô hình vận hành nền tảng — test-gated learning**

**7. Trục đo ở đâu — bản đồ test → evidence → profile**

**8. Learning Path neo vào 5 trục × 5 level**

**9. Từ điển thuật ngữ (glossary chung)**

**Phụ lục A — Checklist nhất quán**

**Phụ lục B — Quyết định canonical & Change Log**

0\. Tài liệu này là gì & cách dùng

Đây là Source of Truth (SoT) của AI-Ready Engine: tài liệu chuẩn duy nhất định nghĩa 5 trục năng lực, 5 cấp độ (L0–L4), ngưỡng tốt nghiệp, và cách các định nghĩa này được dùng nhất quán trong mọi cấu phần sản phẩm. Khi bất kỳ tài liệu hay mockup nào mâu thuẫn với SoT, SoT thắng.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>★ ĐIỂM NEO SỐ 1 — Quy tắc vàng</strong></p>
<p>Mọi cấu phần — bài test, AI-Ready Profile, Learning Path, Leaderboard, Dashboard — phải dùng ĐÚNG tên trục, ĐÚNG tên level, ĐÚNG ngưỡng pass như định nghĩa trong tài liệu này. Không ai được tự đặt tên level hay ngưỡng khác trong phần của mình.</p></td>
</tr>
</tbody>
</table>

0.1 Ai dùng tài liệu này, dùng khi nào

| **Vai trò**                             | **Dùng SoT để**                                          | **Khi nào mở ra**                                         |
|-----------------------------------------|----------------------------------------------------------|-----------------------------------------------------------|
| Tất cả thành viên team                  | Tra cứu định nghĩa trục/level khi phân vân thiết kế      | Bất cứ khi nào không chắc “trục nào đang đo”, “level nào” |
| Người làm F1 — Test UI                  | Đảm bảo 5 phần P1–P5 map đúng trục & sinh đúng evidence  | Khi thiết kế các phần P1–P5                               |
| Người làm F2 — Profile                  | Hiển thị đúng tên level, đúng ngưỡng AI-Ready trên radar | Khi build radar, gap analysis, readiness                  |
| Người làm F3 — Learning Path            | Gắn mỗi node vào đúng trục & level; gating               | Khi sắp node theo level, locked/unlocked, Gate Exam       |
| Người làm F4/F5 — Leaderboard/Dashboard | Filter & xếp hạng theo đúng định nghĩa trục              | Khi build filter theo trục, at-risk list                  |
| Mentor / Stakeholder                    | Đối chiếu sản phẩm với chuẩn đã thống nhất               | Khi review draft & demo                                   |

0.2 Quan hệ với các tài liệu khác

SoT là tầng định nghĩa. Các tài liệu khác là tầng triển khai và đều kế thừa từ SoT:

| **Tài liệu**                    | **Vai trò**                                        | **Quan hệ với SoT**                         |
|---------------------------------|----------------------------------------------------|---------------------------------------------|
| PRD v1.0 (02)                   | CÁI GÌ + TẠI SAO; FR/NFR                           | Dùng định nghĩa SoT; thêm business case     |
| Functional Spec v1.0 (03)       | Hành vi F1–F5 + acceptance criteria                | Triển khai 5 trục thành 5 phần P1–P5 & flow |
| Rubric & Scoring Spec v1.0 (04) | Trọng số, công thức, AI-judge                      | Tham chiếu anchors §4 SoT (không copy)      |
| rubric.yaml v1.0                | Config chấm (ngưỡng score→level, pass, confidence) | Số hoá ngưỡng do SoT định nghĩa             |
| Assessment Blueprint (13)       | Bản đồ độ phủ test × trục × Bloom                  | Chi tiết hoá §7 SoT                         |
| Ground-truth Spec (14)          | Quy trình gold label validate AI                   | Validate cách chấm 5 trục của SoT           |
| Judge Prompt Spec (15)          | Prompt LLM-as-judge P2–P5                          | Nhúng anchors §4 SoT vào prompt             |
| Learning Node Spec (16)         | Evidence-contract + node mẫu                       | Mỗi node neo 1 trục + 1 level của SoT       |
| AI_Ready_LearningPath.xlsx      | Thư viện 16 nodes / 107 lessons                    | Mỗi node neo 1 trục + 1 level               |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>⚠ Vì sao cần tài liệu này (lịch sử)</strong></p>
<p>Trước v1.0, ba tài liệu dùng hai bộ tên level khác nhau và ba định nghĩa ngưỡng pass khác nhau. SoT chốt MỘT bộ tên và MỘT ngưỡng pass duy nhất (Phụ lục B). Bài học: định nghĩa lõi chỉ được sống ở MỘT nơi.</p></td>
</tr>
</tbody>
</table>

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Chính sách single-source (DEC-2, mới ở v1.0)</strong></p>
<p>Để không lặp lại lỗi tài liệu lệch nhau: định nghĩa trục, level, behavioral anchors, ngưỡng readiness CHỈ sống ở SoT (định tính) + rubric.yaml (định lượng). Mọi tài liệu khác THAM CHIẾU theo số mục (vd “SoT §4.2”), KHÔNG copy nguyên văn. Khi SoT đổi, chỉ một nơi cần sửa; nơi khác tự đúng vì chỉ trỏ tới.</p></td>
</tr>
</tbody>
</table>

1\. AI-Ready Engine — tóm tắt 1 trang

AI-Ready Engine là lớp đánh giá năng lực dựa trên quá trình (process-based assessment) và lộ trình học cá nhân hoá, gắn vào môi trường Vibe Coding có giám sát quanh Claude Code / Cursor. Sản phẩm trả lời câu hỏi: trong thời đại AI sinh được artifact, làm sao đo được năng lực thật của người điều khiển AI, ở quy mô cohort lớn.

1.1 Bốn cấu phần liên hoàn

| **Cấu phần**                    | **Làm gì**                                                                                     | **Ai phụ trách**                |
|---------------------------------|------------------------------------------------------------------------------------------------|---------------------------------|
| Bài test đầu vào (F1)           | Bài test 30–60′, 5 phần P1–P5, không pass/fail, chấm HOÀN TOÀN bằng AI → sinh AI-Ready Profile | F1 — Test UI + tích hợp chấm    |
| AI-Ready Profile (F2)           | 5 con số L0–L4 + gap analysis + quick wins + percentile (opt-in)                               | F2 — Profile + Scoring Engine   |
| Learning Path test-gated (F3)   | Đường đi qua thư viện node/lesson; checkpoint + Capstone + Level Gate Exam                     | F3 — Learning Path + Gate Exam  |
| Leaderboard + Dashboard (F4/F5) | Xếp hạng theo trục; cohort overview, at-risk, drill-down                                       | F4/F5 — Leaderboard + Dashboard |

1.2 Sợi chỉ đỏ: test → profile → learning path

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p>P1 MCQ → P2 Audit → P3 Recovery → P4 Prompt/Plan → P5 Mini-viva</p>
<p>|</p>
<p>chấm AI: LLM-as-judge (P2–P5) + answer_key (P1)</p>
<p>v</p>
<p>AI-Ready Profile (5 trục × L0–L4 + evidence)</p>
<p>|</p>
<p>recommend theo gap</p>
<p>v</p>
<p>Learning nodes lấp gap → Capstone → Level Gate Exam → lên level</p></td>
</tr>
</tbody>
</table>

Profile là phần kết nối tất cả: nhận kết quả từ test, feed vào learning path, cấp data cho leaderboard & dashboard. Vì vậy mọi phần phải nói cùng một ngôn ngữ — chính là ngôn ngữ của tài liệu này.

2\. Năm trục năng lực (canonical)

Đây là định nghĩa chuẩn của 5 trục. Cột “Tên ngắn” là tên **DUY NHẤT** được dùng trên UI, filter, label. Không dùng biến thể khác.

| **Trục** | **Tên ngắn**      | **Trọng số** | **Câu hỏi trục này đo**                                                              | **Min tốt nghiệp** |
|----------|-------------------|--------------|--------------------------------------------------------------------------------------|--------------------|
| Axis 1   | AI Direction      | 25%          | Giao việc rõ, chia task, quản context, đặt ràng buộc trước khi agent code?           | ≥ L2               |
| Axis 2   | Output Evaluation | 25%          | Review diff, phát hiện lỗi logic, security bug, hallucination?                       | ≥ L2               |
| Axis 3   | Recovery & Debug  | 20%          | Khi agent sai hướng: tìm nguyên nhân, giới hạn scope, rollback/fix-forward có lý do? | ≥ L1               |
| Axis 4   | Eng. Foundations  | 20%          | Test, Git hygiene, secret management, kiểm tra data access cơ bản?                   | ≥ L2               |
| Axis 5   | AI Product Arch   | 10%          | Hiểu tool boundary, MCP, human approval, workflow agent ở mức hệ thống?              | Đo, không gate     |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Ghi chú trọng số</strong></p>
<p>Trọng số cộng lại = 100% (25 + 25 + 20 + 20 + 10). Trọng số dùng để tính score nội bộ và ưu tiên gap, KHÔNG dùng để tính một con số tổng thay thế breakdown theo trục.</p></td>
</tr>
</tbody>
</table>

2.1 Tên đầy đủ & nguồn gốc học thuật

| **Trục** | **Tên đầy đủ**                             | **Tương ứng SFIA 9**                  | **Bloom chính**    |
|----------|--------------------------------------------|---------------------------------------|--------------------|
| Axis 1   | AI Direction & Context Engineering         | AI & Data Literacy + AIPD             | Apply → Evaluate   |
| Axis 2   | AI Output Evaluation & Critical Review     | Software Testing + QA                 | Analyse → Evaluate |
| Axis 3   | Recovery, Debug & Resilience               | Software Maintenance + Incident Mgmt  | Analyse → Create   |
| Axis 4   | Engineering Foundations (Production-grade) | Software Construction + Security      | Apply → Create     |
| Axis 5   | AI Product & System Architecture           | AI/ML App Dev + Software Architecture | Evaluate → Create  |

2.2 Mapping với ba nhóm năng lực chính thức của chương trình

Năm trục không thay thế mục tiêu chương trình — chúng operational hoá ba nhóm năng lực mà chương trình (GS.TS Dương Nguyên Vũ) đã xác định, cộng hai trục bổ sung.

| **Nhóm năng lực chính thức**                  | **Trục rubric** | **Cách operational hoá**                                                     |
|-----------------------------------------------|-----------------|------------------------------------------------------------------------------|
| 1\. Tư duy sản phẩm gắn bài toán kinh doanh   | Axis 4 + Axis 5 | Đo qua viva (P5): giải thích lựa chọn thiết kế & đánh đổi                    |
| 2\. Xây dựng hạ tầng kỹ thuật                 | Axis 4          | Đo qua artifact: kiến trúc, bảo mật, test, deploy                            |
| 3\. Phát triển ứng dụng AI (gồm AI Agent)     | Axis 1 + Axis 5 | Đo qua artifact/viva: context engineering, eval, guardrail                   |
| (Bổ sung — chưa có rubric trong chương trình) | Axis 2 + Axis 3 | Đánh giá output AI & cứu nguy khi AI sai — VinUni có thể định chuẩn đầu tiên |

3\. Năm cấp độ L0 → L4 (canonical)

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>★ ĐIỂM NEO SỐ 2 — ĐÃ CHỐT</strong></p>
<p>Bộ tên level chuẩn: L0 AI-Curious · L1 Vibe Coder · L2 AI-Ready Engineer · L3 Context Engineer · L4 Agentic Engineer. Các tên cũ như “Vibe Coder Tỉnh táo”, “Agentic Architect” KHÔNG còn dùng — coi là deprecated.</p></td>
</tr>
</tbody>
</table>

| **Level** | **Tên**           | **SFIA / DigComp**           | **Mô tả — ship được cái gì**                                                                  |
|-----------|-------------------|------------------------------|-----------------------------------------------------------------------------------------------|
| L0        | AI-Curious        | SFIA L1–2 Foundation         | Biết AI coding tools tồn tại, dùng rời rạc, chưa có workflow.                                 |
| L1        | Vibe Coder        | SFIA L2–3 Intermediate       | Dùng AI build prototype, biết iterate qua nhiều prompt. Ship demo, tool cá nhân.              |
| L2        | AI-Ready Engineer | SFIA L3–4 Advanced           | Vibe code CÓ TƯ DUY: scoped prompt, review diff, có test, security cơ bản. NGƯỠNG TỐT NGHIỆP. |
| L3        | Context Engineer  | SFIA L4–5 Highly Specialised | Thiết kế workflow AI cho team, MCP stack, SKILL files, anchor reference app.                  |
| L4        | Agentic Engineer  | SFIA L5–6                    | Điều phối multi-agent, eval pipeline, AI-native product có observability & governance.        |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Ngưỡng tốt nghiệp L2</strong></p>
<p>L2 — AI-Ready Engineer — là NGƯỠNG TỐT NGHIỆP đề xuất. Đủ để nhà tuyển dụng tin tuyển junior dev sau 12 tuần, đồng thời đủ cao để chứng chỉ có nghĩa.</p></td>
</tr>
</tbody>
</table>

4\. Rubric chi tiết — 5 trục × 5 cấp độ (Behavioral Anchors)

Mỗi descriptor viết theo behavioral anchor format — mô tả hành vi quan sát được, không phải kiến thức trừu tượng. Đây là rubric chuẩn để chấm và để hiển thị trên Profile.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Nguồn canonical của anchors (DEC-2)</strong></p>
<p>§4 là NGUỒN DUY NHẤT của 25 ô behavioral anchors. Rubric &amp; Scoring Spec và Judge Prompt Spec NHÚNG/THAM CHIẾU anchors từ đây, không định nghĩa lại. Cách đọc: tìm hành vi của học viên trong cột mô tả; level cao nhất mà học viên thể hiện đầy đủ chính là level trên trục đó.</p></td>
</tr>
</tbody>
</table>

4.1 Axis 1 — AI Direction & Context Engineering

| **Level**            | **Behavioral anchor — học viên làm được**                                                                                                    |
|----------------------|----------------------------------------------------------------------------------------------------------------------------------------------|
| L0 AI-Curious        | Câu hỏi đơn giản cho AI (“viết function X”); không context, không scoping; accept-all không review.                                          |
| L1 Vibe Coder        | Iterate nhiều prompt khi AI sai; thêm context cơ bản; giải thích vấn đề thay vì yêu cầu solution. Task vẫn lớn, thiếu acceptance criteria.   |
| L2 AI-Ready Engineer | Scoped prompt (giới hạn file/folder); constrained (khai báo ràng buộc); plan-first; có CLAUDE.md / context file.                             |
| L3 Context Engineer  | Context engineering hoàn chỉnh: schema, constraints, examples; quản context window; anchor reference app; off-limits zones; decision record. |
| L4 Agentic Engineer  | Workflow lặp lại cho team: role, structured handoff, system prompt multi-agent, đánh giá output giữa các bước (meta-prompting).              |

4.2 Axis 2 — AI Output Evaluation & Critical Review

| **Level**            | **Behavioral anchor — học viên làm được**                                                                                                      |
|----------------------|------------------------------------------------------------------------------------------------------------------------------------------------|
| L0 AI-Curious        | Tin output AI gần như mặc định; không đọc diff hoặc chỉ kiểm giao diện cuối.                                                                   |
| L1 Vibe Coder        | Đọc diff cơ bản trước khi accept; phát hiện lỗi rõ như syntax/compilation; chạy app thử.                                                       |
| L2 AI-Ready Engineer | Review diff trước khi accept; phát hiện hardcoded secret, SQL injection, thiếu auth, lỗi business logic; ghi reasoning; yêu cầu AI giải thích. |
| L3 Context Engineer  | Phát hiện hallucinated API, dependency rủi ro, vấn đề kiến trúc/data access khó thấy; đánh giá code quality; đề xuất test.                     |
| L4 Agentic Engineer  | Thiết kế eval/regression suite, multi-review workflow; build eval pipeline; honeypot test bắt hallucination có hệ thống.                       |

4.3 Axis 3 — Recovery, Debug & Resilience

| **Level**            | **Behavioral anchor — học viên làm được**                                                                                                    |
|----------------------|----------------------------------------------------------------------------------------------------------------------------------------------|
| L0 AI-Curious        | Bí là restart từ đầu hoặc bỏ cuộc; không có recovery strategy.                                                                               |
| L1 Vibe Coder        | Paste error vào AI và thử đề xuất đầu; sửa lỗi đơn giản nhưng dễ kẹt vòng lặp.                                                               |
| L2 AI-Ready Engineer | Đọc stack trace / test failure trước khi hỏi AI; giới hạn scope; biết checkpoint / git bisect; nêu bước xử lý an toàn.                       |
| L3 Context Engineer  | Lập recovery strategy trước; tạo repro nhỏ; phân tích root cause; chọn rollback/fix-forward có lý do; quarantine context sai; recovery note. |
| L4 Agentic Engineer  | Thiết kế observability, fallback, runbook và post-mortem discipline để giảm lặp lại.                                                         |

4.4 Axis 4 — Engineering Foundations (Production-grade)

| **Level**            | **Behavioral anchor — học viên làm được**                                                                              |
|----------------------|------------------------------------------------------------------------------------------------------------------------|
| L0 AI-Curious        | Không có test; commit tùy ý; có thể hardcode secret; không phân biệt prototype với production.                         |
| L1 Vibe Coder        | Chạy app thủ công; biết commit cơ bản; sửa lỗi dễ thấy.                                                                |
| L2 AI-Ready Engineer | Có unit/scenario test; dùng .env, không commit secret; commit có ý nghĩa; kiểm happy path & failure path; lint cơ bản. |
| L3 Context Engineer  | Thêm CI; dependency check; data access review; migration safety; checklist deploy; security review vào CI/CD.          |
| L4 Agentic Engineer  | Thiết kế production gate, observability, incident response, maintainability guideline cho team.                        |

4.5 Axis 5 — AI Product & System Architecture

| **Level**            | **Behavioral anchor — học viên làm được**                                                 |
|----------------------|-------------------------------------------------------------------------------------------|
| L0 AI-Curious        | Chưa phân biệt chatbot, coding assistant, tool và agent workflow.                         |
| L1 Vibe Coder        | Hiểu agent gọi tools và cần giới hạn quyền, nhưng chưa thiết kế boundary rõ.              |
| L2 AI-Ready Engineer | Vẽ flow cơ bản; chọn đúng tools; áp dụng least privilege; chỉ ra điểm cần human approval. |
| L3 Context Engineer  | Thiết kế MCP stack / workflow nhiều bước có permission boundary, fallback và audit trail. |
| L4 Agentic Engineer  | Thiết kế multi-agent workflow, eval pipeline, observability và governance phù hợp rủi ro. |

5\. Ngưỡng tốt nghiệp & Readiness Status (canonical)

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>★ ĐIỂM NEO SỐ 3 — ĐÃ CHỐT</strong></p>
<p>Ngưỡng AI-Ready KHÔNG phải “L2 trên cả 5 trục”, cũng KHÔNG phải trung bình cộng. Dùng định nghĩa theo từng trục bên dưới, vì điểm cao một trục không được che điểm yếu nghiêm trọng ở trục khác.</p></td>
</tr>
</tbody>
</table>

5.1 Điều kiện đạt AI-Ready (L2)

| **Trục**                   | **Ngưỡng**     | **Ghi chú**                                               |
|----------------------------|----------------|-----------------------------------------------------------|
| Axis 1 — AI Direction      | ≥ L2           | Bắt buộc                                                  |
| Axis 2 — Output Evaluation | ≥ L2           | Bắt buộc                                                  |
| Axis 3 — Recovery & Debug  | ≥ L1           | Có thể ở L1 khi nhập học; nâng dần qua learning path      |
| Axis 4 — Eng. Foundations  | ≥ L2           | Bắt buộc                                                  |
| Axis 5 — AI Product Arch   | Đo, không gate | Có level + evidence ở test, nhưng KHÔNG là điều kiện pass |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Về Axis 5 — làm rõ điểm hay nhầm</strong></p>
<p>Axis 5 ĐƯỢC ĐO đầy đủ (trả level L0–L4 và evidence như 4 trục kia). Nhưng Axis 5 KHÔNG GATE — không đạt L2 ở Axis 5 vẫn có thể là AI-Ready. “Đo nhưng không gate.”</p></td>
</tr>
</tbody>
</table>

5.2 Bốn mức Readiness Status

| **Status**        | **Điều kiện**                                                                 |
|-------------------|-------------------------------------------------------------------------------|
| Foundation needed | Có ít nhất một axis cốt lõi (1, 2, hoặc 4) ở L0                               |
| Developing        | Chưa đạt đủ ngưỡng AI-Ready ở §5.1, nhưng không có axis cốt lõi ở L0          |
| AI-Ready 🎓       | Axis 1 ≥ L2 · Axis 2 ≥ L2 · Axis 3 ≥ L1 · Axis 4 ≥ L2 (Axis 5 đo, không gate) |
| Advanced          | Bốn axis cốt lõi ≥ L3 và Axis 5 ≥ L2                                          |

5.3 Điều kiện loại trực tiếp (red flags)

Các tình huống sau phải được HIGHLIGHT riêng trên Profile, không bị che bởi điểm tổng — kể cả khi các trục khác cao:

- Làm lộ secret thật (commit key, để key ở client...).

- Không thể giải thích luồng chính mình vừa build (viva fail).

- Không review diff ở thay đổi authentication hoặc data access.

- Không có khả năng rollback hoặc không biết checkpoint gần nhất.

- Cho agent quyền ghi / xóa / deploy rộng mà không có lý do và approval boundary.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Chính sách xử lý red flag (đồng bộ Blueprint §6, Ground-truth Spec)</strong></p>
<p>Red flag được ghi riêng, KHÔNG trừ vào điểm trục. Ở chế độ chấm tự động (V0), red flag đẩy bài vào diện cần review người (bật ở V1) — học viên giỏi nhưng diễn đạt kém ở viva không bị loại oan.</p></td>
</tr>
</tbody>
</table>

6\. Mô hình vận hành nền tảng — test-gated learning

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>★ ĐIỂM NEO SỐ 4 — ĐÃ CHỐT (Hướng B: test-gated thuần)</strong></p>
<p>Học viên phải PASS bài kiểm tra mới được mở nội dung/lab tiếp theo. Trong mỗi level có node + lab + capstone; pass HẾT capstone của level VÀ pass một Level Gate Exam (kiểm tra tổng hợp cả level) thì mới lên level kế. Re-test diagnostic toàn phần chỉ là TÙY CHỌN tự đo, KHÔNG còn là cơ chế lên level.</p></td>
</tr>
</tbody>
</table>

6.1 Hai tầng đánh giá của nền tảng

| **Tầng**       | **Tầng 1 — Bài test đầu vào (định vị)**                                            | **Tầng 2 — In-level gating (tiến độ)**                                |
|----------------|------------------------------------------------------------------------------------|-----------------------------------------------------------------------|
| Mục đích       | Xếp học viên vào đúng điểm xuất phát trên 5 trục                                   | Kiểm soát học viên đi qua từng level theo năng lực thật               |
| Khi nào chạy   | Đầu vào (một lần); sau đó tùy chọn tự re-test                                      | Liên tục trong suốt quá trình học từng level                          |
| Thành phần     | P1 MCQ + P2 Audit + P3 Recovery + P4 Prompt/Plan + P5 Mini-viva (~30–60′, chấm AI) | Checkpoint mỗi lesson + Capstone mỗi node + Level Gate Exam mỗi level |
| Kết quả        | AI-Ready Profile (level L0–L4 trên 5 trục + evidence)                              | Unlock/locked node, level kế; cập nhật level trên Profile             |
| Có gate không? | Không gate — chỉ định vị                                                           | CÓ gate — không pass thì không mở tiếp                                |

6.2 Luồng học viên end-to-end (7 bước)

1.  Bài test đầu vào: học viên làm test 30–60′ (5 phần P1–P5), chấm hoàn toàn bằng AI → sinh AI-Ready Profile, xếp level khởi điểm trên 5 trục.

2.  Vào level tương ứng: Learning Path mở level khởi điểm; các node trong level hiển thị mở song song (xem 6.3).

3.  Học & làm lesson: mỗi micro-lesson có checkpoint nhỏ (quiz / hands-on submit) để xác nhận đã nắm.

4.  Pass Capstone node: hoàn thành node bằng bài Capstone của node đó.

5.  Hoàn tất mọi node trong level: khi tất cả Capstone trong level đã pass, mở khoá Level Gate Exam.

6.  Pass Level Gate Exam: bài kiểm tra tổng hợp của cả level. Pass → lên level kế.

7.  Lặp lại tới ngưỡng tốt nghiệp (AI-Ready, §5.1). Re-test diagnostic là tùy chọn.

6.3 Quy tắc gating đã chốt

| **Quy tắc**                      | **Định nghĩa chốt**                                                                                   |
|----------------------------------|-------------------------------------------------------------------------------------------------------|
| Trong một level (giữa các node)  | Các node cùng level mở SONG SONG — học viên tự chọn thứ tự. Không bắt buộc N1 trước N2.               |
| Trong một node (giữa các lesson) | Học theo trình tự lesson; checkpoint mỗi lesson xác nhận tiến độ; Capstone đóng node.                 |
| Lên level kế (vd L1 → L2)        | Cần ĐỒNG THỜI: (a) pass HẾT Capstone của mọi node trong level, VÀ (b) pass Level Gate Exam của level. |
| Re-test diagnostic toàn phần     | TÙY CHỌN — cập nhật toàn bộ Profile; KHÔNG phải điều kiện lên level.                                  |
| Chứng nhận AI-Ready (L2)         | Đạt khi Readiness Status = AI-Ready (§5.1); tương ứng đã qua Level Gate Exam của L2.                  |

6.4 Level Gate Exam — build THẬT ở V0 (ADR-011)

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Cập nhật v1.0 — không còn “mockup vị trí”</strong></p>
<p>Khác bản SoT cũ (để Gate Exam dạng mockup chỉ thể hiện vị trí), theo ADR-011 Level Gate Exam được build THẬT ngay ở V0 ở mức đơn giản: đề MCQ rút từ item bank của level (ADR-010), chấm tất định, ngưỡng pass 80% (ADR-007). Pass → Learning Path cập nhật level → Profile/Leaderboard/Dashboard phản ánh thật. Đề dạng artifact-judged trong Gate Exam để dành V1.</p></td>
</tr>
</tbody>
</table>

Đặc tả tối thiểu của Level Gate Exam:

- Đo tổng hợp các trục trọng tâm của level (xem §7 — trục trọng tâm theo level).

- Điều kiện mở: đã pass HẾT Capstone của mọi node trong level (gating Hướng B).

- Rút N câu MCQ từ item bank của level, giữ phân bố độ khó, khác giữa các lần thi (chống học vẹt).

- Pass/fail theo ngưỡng 80%; fail → quay lại học node liên quan, thi lại sau cooldown (mặc định 24h — rubric.yaml).

6.5 Nền tảng có vận hành đúng mô hình không — hiện trạng

| **Thành phần của mô hình test-gated** | **Hiện trạng**     | **Ghi chú**                                                           |
|---------------------------------------|--------------------|-----------------------------------------------------------------------|
| Test đầu vào → xếp level              | Có                 | Test 30–60′ (P1–P5), chấm AI; đặc tả ở Functional Spec F1 + Blueprint |
| Lesson có checkpoint nhỏ              | Có                 | 107 micro-lessons; nội dung lưu DB (ADR-010)                          |
| Capstone đóng node + unlock           | Có                 | Mỗi node kết bằng Capstone; locked/unlocked đã có                     |
| Level Gate Exam cuối level            | Có (V0 build thật) | MCQ rút item bank, chấm tất định, 80% (ADR-011)                       |
| Quy tắc lên level rõ ràng             | Chốt               | Hướng B (§6.3)                                                        |

**Kết luận:** nền tảng đã thiết kế đầy đủ theo mô hình test-gated; ở V0 cả 5 mắt xích (test đầu vào chấm AI, checkpoint, Capstone, Level Gate Exam thật, quy tắc lên level) đều hiện diện.

7\. Trục đo ở đâu — bản đồ test → evidence → profile

Bảng này chốt: mỗi trục được đo chủ yếu ở phần nào của bài test 30–60′, sinh ra evidence gì. Đây là hợp đồng giữa người làm Test UI (F1) và người làm Profile (F2).

| **Trục** | **Phần đo chính** | **Phần cross-check** | **Evidence sinh ra**                                            |
|----------|-------------------|----------------------|-----------------------------------------------------------------|
| Axis 1   | P4 Prompt/Plan    | P5 Viva              | plan, scoped prompt, context/constraints, acceptance criteria   |
| Axis 2   | P2 Audit          | P5 Viva              | findings list (vị trí + loại + severity + reasoning)            |
| Axis 3   | P3 Recovery       | P5 Viva              | recovery note (triage + bước + lý do rollback/fix)              |
| Axis 4   | P1 MCQ (đo nông)  | P5 Viva              | đáp án MCQ test/security/git/secret; giải thích reasoning       |
| Axis 5   | P5 Viva           | P1 scenario          | tool boundary reasoning, least-privilege, human-approval points |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Lưu ý đo Axis 4 (đã chốt hướng V0)</strong></p>
<p>Vì bỏ bài Build code tự do, Axis 4 ở test đầu vào chỉ đo qua P1 MCQ + cross-check P5 — phép đo NÔNG. Level Axis 4 từ test ghi rõ là “tham chiếu sơ bộ”, được củng cố bằng Capstone/Gate Exam khi học (R14). Node A4 trong Learning Path đòi work-sample thật (viết test + bắt secret) — xem Learning Node Spec §5.4.</p></td>
</tr>
</tbody>
</table>

7.1 Năm phần bài test (flow chuẩn 30–60′)

| **Phần** | **Tên**        | **Thời lượng** | **Trục chính**          | **Cách chấm**            |
|----------|----------------|----------------|-------------------------|--------------------------|
| P1       | MCQ phân loại  | ~10′           | A4 (+ chạm A1/A2/A3/A5) | Tất định (answer_key)    |
| P2       | Audit ngắn     | ~15′           | A2                      | LLM judge + ground-truth |
| P3       | Recovery ngắn  | ~10′           | A3                      | LLM judge + anchor       |
| P4       | Prompt/Plan    | ~10′           | A1                      | LLM judge + anchor       |
| P5       | Mini-viva text | ~10′           | A4, A5 + cross-check    | LLM judge + anchor       |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Phân biệt scope V0 vs Pilot — cùng flow, khác độ sâu</strong></p>
<p>V0: bài test chấm HOÀN TOÀN bằng AI thật (LLM-as-judge + answer_key), demo trên ground-truth set đã biết đáp án — KHÔNG hardcode kết quả Profile, KHÔNG chấm tay. Pilot/V1: thêm telemetry hook (có consent), self-consistency, problem bank lớn, percentile từ cohort thật. Chống học viên dùng AI gian lận khi làm bài là việc V1+ (V0 chỉ chấm artifact).</p></td>
</tr>
</tbody>
</table>

7.2 Cơ chế chấm canonical (DEC-1)

Để mọi cấu phần chấm nhất quán, cơ chế chấm được chốt như sau (chi tiết số ở rubric.yaml + Judge Prompt Spec):

- P1 MCQ: chấm tất định bằng answer_key trong DB.

- P2–P5 artifact: LLM-as-judge trả tiêu chí rời rạc met/not-met + evidence; level mỗi phần suy ra từ tổ hợp tiêu chí bằng LUẬT CỨNG (không để LLM tự chọn level cuối).

- raw_score 0–100 chỉ để hiển thị/so sánh; KHÔNG dùng làm cơ chế quyết định level.

- Gộp đa nguồn (vd A4 = P1 + P5) → axis level theo quy tắc trong rubric.yaml; readiness theo TỪNG trục (§5.1), không trung bình cộng.

- Determinism: temp=0, lưu model_version + judge_prompt_version + rubric_version; confidence \< 0.6 → đánh dấu “chưa đủ tin” (V0) / đẩy review người (V1).

8\. Learning Path neo vào 5 trục × 5 level

Thư viện học gồm 16 nodes / 107 micro-lessons (~25–38h), tổ chức theo 5 level. Mỗi node neo vào một trục trọng tâm và một level. Profile recommend node dựa trên gap theo trục. Nội dung bài học + đề lưu trong DB (ADR-010); V0 seed tối thiểu ≥3 node để demo.

| **Level**             | **Số nodes** | **Số lessons** | **Trục trọng tâm của các node**     |
|-----------------------|--------------|----------------|-------------------------------------|
| L0 — AI-Curious       | 3 nodes      | 19 lessons     | Axis 1, Axis 4                      |
| L1 — Vibe Coder       | 3 nodes      | 19 lessons     | Axis 1, Axis 2, Axis 3              |
| L2 — AI-Ready 🎓      | 4 nodes      | 29 lessons     | Axis 1, Axis 2, Axis 4 (+ security) |
| L3 — Context Engineer | 3 nodes      | 19 lessons     | Axis 1, Axis 4, Axis 5              |
| L4 — Agentic Engineer | 3 nodes      | 21 lessons     | Axis 2, Axis 5                      |

**Lưu ý:** bảng giữ số liệu từ AI_Ready_LearningPath.xlsx. Khi node/lesson thay đổi, cập nhật Excel và phản ánh version ở đây.

9\. Từ điển thuật ngữ (glossary chung)

| **Thuật ngữ**     | **Định nghĩa chuẩn**                                                                                                       |
|-------------------|----------------------------------------------------------------------------------------------------------------------------|
| Axis (Trục)       | Một trong 5 chiều năng lực được đo. Luôn gọi bằng tên ngắn ở §2.                                                           |
| Level (L0–L4)     | Cấp độ trên một trục. Tên chuẩn ở §3.                                                                                      |
| AI-Ready          | Readiness status đạt khi thỏa §5.1. Đồng nghĩa “đạt ngưỡng tốt nghiệp”.                                                    |
| Bài test đầu vào  | Test 30–60′ gồm 5 phần P1–P5, không pass/fail, chấm hoàn toàn bằng AI, sinh AI-Ready Profile. (Thay “Diagnostic 4–5h” cũ.) |
| AI-Ready Profile  | Kết quả cá nhân: radar 5 trục + gap + quick wins + evidence + (opt-in) percentile.                                         |
| LLM-as-judge      | Cơ chế dùng mô hình ngôn ngữ chấm artifact (P2–P5) theo behavioral anchors, trả JSON có cấu trúc + evidence.               |
| Ground-truth set  | Bộ bài mẫu có gold label do người gán, dùng validate độ khớp của LLM judge (Ground-truth Spec).                            |
| Evidence          | Bằng chứng quan sát được do bài test sinh (plan, diff, findings, recovery note, viva...).                                  |
| Behavioral anchor | Mô tả hành vi quan sát được dùng để xác định level — không phải kiến thức trừu tượng.                                      |
| Node              | Đơn vị học trong Learning Path, gồm nhiều micro-lessons, neo 1 trục + 1 level.                                             |
| Checkpoint        | Bài kiểm tra nhỏ cuối mỗi micro-lesson xác nhận đã nắm.                                                                    |
| Capstone          | Bài tổng kết đóng một node; pass Capstone = hoàn thành node.                                                               |
| Level Gate Exam   | Bài kiểm tra tổng hợp cuối mỗi level; pass = đủ điều kiện lên level. V0 build thật, MCQ (ADR-011).                         |
| rubric.yaml       | Config chấm tách khỏi code (ADR-001): trọng số, ngưỡng score→level, pass 80%, confidence, cooldown.                        |
| Telemetry         | Dữ liệu quá trình từ hook quanh Claude Code/Cursor. V1+ (V0 không dùng).                                                   |
| V0 / Pilot / V1   | V0 = demo sprint này, có chấm AI thật; Pilot = đo thật trên Cohort 2; V1 = engine đầy đủ.                                  |

Phụ lục A — Checklist nhất quán trước khi nói “tôi xong”

Mọi thành viên dùng checklist này trước khi submit phần của mình:

- Phần này dùng đúng TÊN TRỤC (tên ngắn §2) chưa?

- Phần này dùng đúng TÊN LEVEL (L0–L4, §3) chưa? Không còn tên deprecated?

- Dùng đúng tên 5 phần test P1–P5 (không còn M1–M4/Pre-MCQ) chưa?

- Nếu hiển thị ngưỡng AI-Ready, có khớp §5.1 không?

- Axis 5 có được xử lý đúng (đo, hiển thị, không gate) không?

- Chấm theo anchors §4 + rubric.yaml (không tự chế cách chấm) chưa?

- Phần này kết nối được với phần liền kề (test → profile → learning path) không?

- Có red flag nào (§5.3) cần highlight riêng không?

Phụ lục B — Quyết định canonical & Change Log

B.1 Ba quyết định nền (chốt từ baseline gốc)

| **\#** | **Vấn đề trước đây**                | **Quyết định**                                                                          | **Lý do**                                                              |
|--------|-------------------------------------|-----------------------------------------------------------------------------------------|------------------------------------------------------------------------|
| 1      | Hai bộ tên level xung đột           | Dùng: AI-Curious / Vibe Coder / AI-Ready Engineer / Context Engineer / Agentic Engineer | Khớp Framework, Excel Learning Path, Sprint Plan                       |
| 2      | Ba định nghĩa ngưỡng pass khác nhau | Theo trục: A1≥L2, A2≥L2, A3≥L1, A4≥L2; không trung bình cộng                            | Không để điểm cao một trục che điểm yếu nghiêm trọng                   |
| 3      | Axis 5 — bắt buộc hay không         | ĐO đầy đủ, nhưng KHÔNG gate ngưỡng AI-Ready                                             | Đo để có dữ liệu & lộ trình; L2 chưa kỳ vọng năng lực kiến trúc đầy đủ |

B.2 Quyết định hợp nhất ở baseline v1.0 (DEC-1..9)

| **Mã** | **Quyết định đã chốt**                                                                                             |
|--------|--------------------------------------------------------------------------------------------------------------------|
| DEC-1  | Cơ chế chấm: criteria→level bằng luật cứng mỗi phần; raw_score chỉ hiển thị; gộp đa nguồn theo rubric.yaml (§7.2). |
| DEC-2  | Single-source: định nghĩa lõi chỉ ở SoT + rubric.yaml; tài liệu khác tham chiếu, không copy (§0.2).                |
| DEC-3  | Ngưỡng score→level đặt provisional ở rubric.yaml, calibrate trên ground-truth.                                     |
| DEC-4  | Confidence \< 0.6 → đánh dấu “chưa đủ tin” (V0); đẩy review người (V1).                                            |
| DEC-6  | Rubric validate với nhà tuyển dụng ở V1; V0/V1 dùng rubric nội bộ.                                                 |
| DEC-7  | V0 seed nội dung/đề bằng migration/script; CRUD admin để V1.                                                       |
| DEC-8  | 4 sub-spec (Blueprint/Ground-truth/Judge Prompt/Learning Node) nâng thành doc chính thức 13–16.                    |
| DEC-9  | Đồng bộ toàn bộ tài liệu về v1.0 Approved; SoT đánh số 00; ADR-009/010/011 đã hấp thụ.                             |

B.3 Change log

| **Phiên bản**                   | **Ngày**   | **Người**  | **Thay đổi**                                                                                                                                                                                                                                                                                      |
|---------------------------------|------------|------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| v1.0 (baseline gốc)             | 01/06/2026 | PMO / Lead | Phát hành baseline đầu; chốt 3 quyết định canonical (B.1).                                                                                                                                                                                                                                        |
| v1.1 (test-gated)               | 01/06/2026 | PMO / Lead | Thêm §6 mô hình test-gated (Hướng B); định nghĩa Level Gate Exam.                                                                                                                                                                                                                                 |
| 1.0 — Unified Approved Baseline | 06/06/2026 | PMO / Lead | Hấp thụ ADR-009/010/011: test 30–60′ P1–P5, chấm AI thật, Gate Exam thật; cập nhật §1.1, §1.2, §6.1, §6.2, §6.4, §6.5, §7 (bản đồ trục→phần, bỏ M1–M4/4–5h/mockup/hardcode); thêm §7.2 cơ chế chấm + chính sách single-source §0.2; thống nhất version toàn bộ tài liệu về 1.0; đánh số SoT = 00. |

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<tbody>
<tr class="odd">
<td><p><strong>Về cách đánh số phiên bản (đọc kèm B.3)</strong></p>
<p>Để đồng bộ toàn bộ bộ tài liệu, phiên bản hợp nhất được đặt là 1.0 (Unified Approved Baseline). Bản này KẾ THỪA và THAY THẾ hai bản SoT trước (v1.0 + v1.1 ngày 01/06). Khi cần phân biệt, gọi bản hiện hành là “SoT 1.0 (Unified, 06/06)”.</p></td>
</tr>
</tbody>
</table>

B.4 Quy tắc cập nhật SoT

- Mọi thay đổi định nghĩa trục/level/ngưỡng phải qua Lead duyệt và ghi vào change log.

- Tăng version mỗi lần có thay đổi định nghĩa; thông báo cả team.

- Single-source: định nghĩa lõi chỉ sửa ở SoT + rubric.yaml; tài liệu khác chỉ trỏ tới, không copy nguyên văn (DEC-2).

- Khi SoT đổi, người phụ trách từng cấu phần có trách nhiệm rà phần của mình cho khớp (Phụ lục A).

**— Hết —**
