import { describe, expect, it } from "vitest";
import {
  checkAcceptanceCriteria,
  checkCapstoneSubmission,
  checkConstraints,
  checkOutputFormat,
  checkPlan,
  checkPlanDecision,
  checkPromptAnatomy,
  checkScopePrompt
} from "@/lib/a1L2N1/checkers";

describe("A1-L2-N1 deterministic checkers", () => {
  it("checks C1 scoped prompts with file scope and off-limits language", () => {
    expect(
      checkScopePrompt(
        "Chỉ sửa src/cart/cart.ts. Không đụng src/payment/, src/auth/, src/order/. Thêm validate qty > 0."
      )
    ).toMatchObject({ passed: true, status: "clearly-met C1" });

    expect(checkScopePrompt("Chỉ sửa cart module, không đụng payment.")).toMatchObject({
      passed: false,
      status: "missing file scope"
    });

    expect(checkScopePrompt("Sửa toàn bộ src/ để hỗ trợ freeship. Không đụng auth.")).toMatchObject({
      passed: false,
      status: "too broad scope"
    });
  });

  it("checks C2 constraints before code request and diff violations", () => {
    const prompt = [
      "RÀNG BUỘC:",
      "- Dùng fetch có sẵn, không thêm axios.",
      "- Không hardcode URL, đọc từ env.",
      "- Không dùng any.",
      "Bây giờ hãy viết hàm fetchProducts(): Promise<Product[]>."
    ].join("\n");

    expect(checkConstraints(prompt, "const res = await fetch(`${base}/products`);")).toMatchObject({
      passed: true,
      status: "clearly-met C2"
    });

    expect(
      checkConstraints(
        "Hãy viết hàm fetchProducts.\n- Không dùng any.\n- Không hardcode URL.\n- Không thêm lib.",
        "const x: any = await axios.get('https://api.example.test');"
      )
    ).toMatchObject({
      passed: false,
      hasLateConstraintWarning: true
    });
  });

  it("checks C3 plan-first requirements", () => {
    const plan = [
      "1. Đọc src/cart/cart.ts để hiểu calculateTotal.",
      "2. Khảo sát Cart type và addItem.",
      "3. Kiểm giỏ rỗng trước khi xây applyDiscount.",
      "4. Viết applyDiscount immutable.",
      "5. Test SALE10, mã rỗng và empty cart."
    ].join("\n");

    expect(checkPlan(plan, `PLAN\n${plan}\nDIFF\nsrc/cart/cart.ts`)).toMatchObject({
      passed: true,
      status: "clearly-met C3"
    });

    expect(checkPlan("1. Viết code\n2. Chạy thử", "DIFF\nsrc/cart/cart.ts\nPLAN\n1. Viết code")).toMatchObject({
      passed: false,
      findings: expect.arrayContaining(["plan too short", "missing read step", "missing empty cart check"])
    });
  });

  it("checks C4 acceptance criteria with mapped tests and pass evidence", () => {
    const ac = [
      "- Happy: SALE10 trên giỏ 200000 thì tổng còn 180000.",
      "- Edge: mã rỗng giữ nguyên giỏ.",
      "- Edge: áp hai lần không cộng dồn."
    ].join("\n");
    const tests = [
      "test('SALE10 giảm 10%', () => {})",
      "test('empty code giữ nguyên', () => {})",
      "test('không cộng dồn hai lần', () => {})"
    ].join("\n");

    expect(checkAcceptanceCriteria(ac, tests, true)).toMatchObject({
      passed: true,
      status: "clearly-met C4"
    });

    expect(checkAcceptanceCriteria("- Xong khi applyDiscount hoạt động đúng\n- Miễn là chạy", "test('one', () => {})", true)).toMatchObject({
      passed: false,
      findings: expect.arrayContaining(["AC is vague", "missing edge case"])
    });
  });

  it("checks prompt anatomy blocks and output formats", () => {
    const completePrompt = [
      "[BỐI CẢNH] Repo vcoder-shop.",
      "[PHẠM VI] Chỉ sửa src/cart/cart.ts.",
      "[RÀNG BUỘC] Không thêm lib.",
      "[VIỆC + PLAN] Trình plan rồi viết applyDiscount.",
      "[ACCEPTANCE] Có test SALE10 và mã rỗng."
    ].join("\n");

    expect(checkPromptAnatomy(completePrompt)).toMatchObject({ passed: true, score: 5 });
    expect(checkPromptAnatomy("[BỐI CẢNH] x\n[VIỆC] y")).toMatchObject({
      passed: false,
      missingBlocks: expect.arrayContaining(["PHẠM VI", "RÀNG BUỘC", "ACCEPTANCE"])
    });

    expect(checkOutputFormat("json-summary", `[{ "file": "src/cart/cart.ts", "change": "add", "reason": "AC" }]`)).toMatchObject({
      passed: true
    });
    expect(checkOutputFormat("code-only-no-prose", "Giải thích trước\n```ts\nexport const x = 1;\n```")).toMatchObject({
      passed: false
    });
  });

  it("checks plan decision table reasons", () => {
    expect(checkPlanDecision("PLAN", "PLAN", "Chạm schema và dữ liệu, sai thì rollback khó.")).toMatchObject({
      passed: true
    });

    expect(checkPlanDecision("NO-PLAN", "NO-PLAN", "Vì nó nhỏ và nhanh.")).toMatchObject({
      passed: false,
      reasonAccepted: false
    });
  });

  it("checks capstone hard gate C1 and C3 and C4 while warning on C2 only", () => {
    const result = checkCapstoneSubmission("persist-cart", {
      plan: [
        "1. Đọc src/cart/cart.ts và Cart type.",
        "2. Khảo sát cách tạo giỏ rỗng.",
        "3. Quyết định key localStorage vcoder_cart.",
        "4. Viết cart.storage.ts và nối cart.ts.",
        "5. Test lưu/load, empty localStorage và JSON hỏng."
      ].join("\n"),
      promptLog: "Chỉ sửa src/cart/cart.ts và src/cart/cart.storage.ts. Không đụng order/payment/auth/product. Hãy viết code.",
      diff: [
        "diff --git a/src/cart/cart.storage.ts b/src/cart/cart.storage.ts",
        "diff --git a/src/cart/cart.ts b/src/cart/cart.ts",
        "test('JSON hỏng trả giỏ rỗng', () => {})"
      ].join("\n"),
      scopeAndAcNote: [
        "Scope: chỉ sửa src/cart/cart.ts và src/cart/cart.storage.ts. Off-limits order/payment/auth/product/schema.",
        "- Lưu rồi load lại giống hệt.",
        "- localStorage rỗng trả giỏ rỗng không lỗi.",
        "- JSON hỏng trả giỏ rỗng, không throw.",
        "npm test pass"
      ].join("\n")
    });

    expect(result.passed).toBe(true);
    expect(result.criteria.C1.passed).toBe(true);
    expect(result.criteria.C3.passed).toBe(true);
    expect(result.criteria.C4.passed).toBe(true);
    expect(result.criteria.C2.passed).toBe(false);
    expect(result.warnings).toContain("cần củng cố ràng buộc");

    const violation = checkCapstoneSubmission("persist-cart", {
      plan: result.normalized.plan,
      promptLog: result.normalized.promptLog,
      diff: `${result.normalized.diff}\ndiff --git a/src/payment/pay.ts b/src/payment/pay.ts`,
      scopeAndAcNote: result.normalized.scopeAndAcNote
    });

    expect(violation.passed).toBe(false);
    expect(violation.scopeViolation).toBe(true);
  });
});
