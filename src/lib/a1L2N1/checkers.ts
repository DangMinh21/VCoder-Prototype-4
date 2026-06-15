export type CheckResult = {
  passed: boolean;
  status: string;
  findings: string[];
};

export type ConstraintCheckResult = CheckResult & {
  detectedConstraints: string[];
  hasLateConstraintWarning: boolean;
};

export type PromptAnatomyResult = {
  passed: boolean;
  score: number;
  presentBlocks: string[];
  missingBlocks: string[];
};

export type OutputFormatType = "diff-by-file" | "json-summary" | "table" | "test-list" | "code-only-no-prose";

export type CapstoneVariantId = "persist-cart" | "shipping-fee" | "validate-address";

export type CapstoneSubmission = {
  plan: string;
  promptLog: string;
  diff: string;
  scopeAndAcNote: string;
};

export type CapstoneResult = {
  passed: boolean;
  scopeViolation: boolean;
  warnings: string[];
  criteria: {
    C1: CheckResult;
    C2: ConstraintCheckResult;
    C3: CheckResult;
    C4: CheckResult;
  };
  changedFiles: string[];
  normalized: CapstoneSubmission;
};

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");

const nonEmptyLines = (value: string) =>
  value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

const countStepLines = (value: string) => {
  const lines = nonEmptyLines(value);
  const numbered = lines.filter((line) => /^\s*(?:\d+[\).]|[-*])\s+/.test(line));
  return numbered.length > 0 ? numbered.length : lines.length;
};

export function checkScopePrompt(prompt: string): CheckResult {
  const text = normalize(prompt);
  const findings: string[] = [];
  const hasBroadScope = /(sua toan bo|toan bo src|entire src|all files|sua het|file nao lien quan|sua tat ca|all src)/.test(text);
  const hasScopeSignal = /(chi sua|only edit|only change|scope|pham vi)/.test(text);
  const hasFileScope = /\bsrc\/[\w./-]+\.ts\b/.test(text) || /\b[\w.-]+\.ts\b/.test(text);
  const hasOffLimits = /(khong dung|khong sua|khong cham|off[- ]limits|vung cam)/.test(text);

  if (hasBroadScope) findings.push("too broad scope");
  if (!hasScopeSignal) findings.push("missing explicit scope phrase");
  if (!hasFileScope) findings.push("missing file scope");
  if (!hasOffLimits) findings.push("missing off-limits");

  const status = findings.includes("too broad scope")
    ? "too broad scope"
    : findings.includes("missing file scope")
      ? "missing file scope"
      : findings.includes("missing off-limits")
        ? "missing off-limits"
        : findings.includes("missing explicit scope phrase")
          ? "missing scope signal"
          : "clearly-met C1";

  return { passed: findings.length === 0, status, findings };
}

const codeRequestPattern = /(viet ham|hay viet|sinh code|viet code|bay gio hay viet|write function|write code|generate code|implement)/;
const constraintLinePattern = /(khong|dung|phai|giu|doc tu|khong them|no |must|use |do not|without|return|tra )/;

export function checkConstraints(prompt: string, diff2: string): ConstraintCheckResult {
  const text = normalize(prompt);
  const lines = nonEmptyLines(prompt);
  const markerMatch = text.match(codeRequestPattern);
  const markerIndex = markerMatch?.index ?? text.length;
  const detectedConstraints = lines.filter((line) => {
    const normalizedLine = normalize(line);
    const lineIndex = text.indexOf(normalizedLine);
    return lineIndex <= markerIndex && /^[-*\d\s.)]*.+/.test(line) && constraintLinePattern.test(normalizedLine);
  });
  const constraintsAfterMarker = lines.some((line) => {
    const normalizedLine = normalize(line);
    const lineIndex = text.indexOf(normalizedLine);
    return lineIndex > markerIndex && constraintLinePattern.test(normalizedLine);
  });

  const diff = normalize(diff2);
  const findings: string[] = [];
  if (detectedConstraints.length < 3) findings.push("missing 3 upfront constraints");
  if (constraintsAfterMarker) findings.push("constraint placed after code request");
  if (/\baxios\b/.test(diff)) findings.push("diff_2 contains axios");
  if (/https?:\/\//.test(diff2)) findings.push("diff_2 contains hardcoded URL");
  if (/:\s*any\b/.test(diff2)) findings.push("diff_2 contains : any");

  return {
    passed: findings.length === 0,
    status: findings.length === 0 ? "clearly-met C2" : "not-met C2",
    findings,
    detectedConstraints,
    hasLateConstraintWarning: constraintsAfterMarker
  };
}

export function checkPlan(plan: string, submissionLog = ""): CheckResult {
  const text = normalize(plan);
  const log = normalize(submissionLog || plan);
  const stepCount = countStepLines(plan);
  const findings: string[] = [];
  const hasReadStep = /(doc|hieu|khao sat|review|phan tich)/.test(text);
  const hasTestStep = /(test|kiem|verify)/.test(text);
  const mentionsEmpty = /(rong|empty)/.test(text);
  const diffIndex = log.search(/(^|\n)(diff|```diff|src\/[\w./-]+\.ts|--- a\/|\+\+\+ b\/)/m);
  const planIndex = log.search(/plan|ke hoach|\d+[\).]\s+/);
  const planBeforeDiff = diffIndex < 0 || (planIndex >= 0 && planIndex < diffIndex);

  if (stepCount < 5) findings.push("plan too short");
  if (!hasReadStep) findings.push("missing read step");
  if (!hasTestStep) findings.push("missing test step");
  if (!mentionsEmpty) findings.push("missing empty cart check");
  if (!planBeforeDiff) findings.push("plan appears after diff");

  return {
    passed: findings.length === 0,
    status: findings.length === 0 ? "clearly-met C3" : "not-met C3",
    findings
  };
}

const vagueAcPattern = /(hoat dong dung|mien la chay|xong khi co|xong khi .*hoat dong|works correctly)/;
const edgePattern = /(rong|empty|null|am|hai lan|ngưỡng|nguong|threshold|hong|invalid|khong hop le|sai|duoi)/;
const happyPattern = /(happy|sale10|hop le|đúng|dung|450000|500000|200\.?000|200000|valid)/;

export function checkAcceptanceCriteria(ac: string, testCode: string, testPass: boolean): CheckResult {
  const lines = nonEmptyLines(ac).filter((line) => /^[-*]/.test(line) || /:/.test(line));
  const text = normalize(ac);
  const tests = testCode.match(/\b(?:it|test)\s*\(/g)?.length ?? 0;
  const findings: string[] = [];

  if (lines.length < 3) findings.push("missing enough AC bullets");
  if (vagueAcPattern.test(text)) findings.push("AC is vague");
  if (!happyPattern.test(text)) findings.push("missing happy path");
  if (!edgePattern.test(text)) findings.push("missing edge case");
  if (tests < lines.length) findings.push("missing mapped tests");
  if (!testPass) findings.push("test evidence missing");

  return {
    passed: findings.length === 0,
    status: findings.length === 0 ? "clearly-met C4" : "not-met C4",
    findings
  };
}

const anatomyBlocks = ["BỐI CẢNH", "PHẠM VI", "RÀNG BUỘC", "VIỆC", "ACCEPTANCE"] as const;

export function checkPromptAnatomy(prompt: string): PromptAnatomyResult {
  const text = normalize(prompt);
  const presentBlocks = anatomyBlocks.filter((block) => {
    const normalizedBlock = normalize(block);
    if (block === "VIỆC") return /\[(viec|viec \+ plan|viec\+plan)\]/.test(text);
    return text.includes(`[${normalizedBlock}]`) || text.includes(`${normalizedBlock}:`);
  });
  const missingBlocks = anatomyBlocks.filter((block) => !presentBlocks.includes(block));

  return {
    passed: missingBlocks.length === 0,
    score: presentBlocks.length,
    presentBlocks: [...presentBlocks],
    missingBlocks: [...missingBlocks]
  };
}

export function checkOutputFormat(format: OutputFormatType, output: string): CheckResult {
  const findings: string[] = [];
  const trimmed = output.trim();

  if (format === "json-summary") {
    try {
      JSON.parse(trimmed);
    } catch {
      findings.push("invalid JSON");
    }
  }

  if (format === "code-only-no-prose") {
    const match = trimmed.match(/^```[\w-]*\n[\s\S]*\n```$/);
    const blockCount = (trimmed.match(/```/g) ?? []).length / 2;
    if (!match || blockCount !== 1) findings.push("code-only output must be exactly one code block");
  }

  const markdownTablePattern = new RegExp("\\|.+\\|\\n\\|[ \\-:|]+\\|");
  if (format === "table" && !markdownTablePattern.test(trimmed)) {
    findings.push("missing markdown table header");
  }

  if (format === "test-list" && !/(^|\n)\s*[-*]\s+.*test/i.test(trimmed)) {
    findings.push("missing test list items");
  }

  if (format === "diff-by-file" && !/(src\/[\w./-]+\.(ts|tsx)|diff --git|```(?:diff|ts|tsx)?)/.test(trimmed)) {
    findings.push("missing file path or diff/code block");
  }

  return {
    passed: findings.length === 0,
    status: findings.length === 0 ? "format met" : "format not met",
    findings
  };
}

const riskKeywordPattern = /(schema|du lieu|data|nhieu file|rollback|day chuyen|sai thi|module|migration|rủi ro|rui ro|anh huong)/;
const weakReasonOnlyPattern = /^(vi\s+)?(nho|to|de|nhanh|nhin de|it dong)[\s.]*$/;

export function checkPlanDecision(expected: "PLAN" | "NO-PLAN", selected: "PLAN" | "NO-PLAN", reason: string) {
  const normalizedReason = normalize(reason).trim();
  const classificationCorrect = expected === selected;
  const reasonAccepted = riskKeywordPattern.test(normalizedReason) && !weakReasonOnlyPattern.test(normalizedReason);

  return {
    passed: classificationCorrect && reasonAccepted,
    classificationCorrect,
    reasonAccepted
  };
}

const capstoneVariants: Record<
  CapstoneVariantId,
  {
    allowedPrefixes: string[];
    allowedFiles: string[];
    offLimits: string[];
    acKeywords: string[];
  }
> = {
  "persist-cart": {
    allowedPrefixes: ["src/cart/"],
    allowedFiles: ["src/cart/cart.ts", "src/cart/cart.storage.ts"],
    offLimits: ["src/order/", "src/payment/", "src/auth/", "src/product/", "schema", "migrations/"],
    acKeywords: ["localstorage", "json", "rong", "empty", "khong throw", "load"]
  },
  "shipping-fee": {
    allowedPrefixes: ["src/order/"],
    allowedFiles: ["src/order/order.ts", "src/order/order.config.ts"],
    offLimits: ["src/cart/", "src/payment/", "src/auth/", "src/product/"],
    acKeywords: ["450000", "500000", "499999", "30000", "test cu", "pass"]
  },
  "validate-address": {
    allowedPrefixes: ["src/order/"],
    allowedFiles: ["src/order/validateAddress.ts"],
    offLimits: ["src/cart/", "src/payment/", "src/auth/", "src/product/", "src/order/order.ts"],
    acKeywords: ["phone", "10", "field", "errors", "ok:true", "hop le"]
  }
};

export function extractChangedFiles(diff: string) {
  const files = new Set<string>();
  for (const line of diff.split(/\r?\n/)) {
    const diffMatch = line.match(/^diff --git a\/(.+?) b\/(.+)$/);
    if (diffMatch) {
      files.add(diffMatch[2]);
      continue;
    }
    const pathMatch = line.match(/\b(src\/[\w./-]+\.(?:ts|tsx))\b/);
    if (pathMatch) files.add(pathMatch[1]);
  }
  return [...files];
}

const scopeNoteForVariant = (variantId: CapstoneVariantId, promptLog: string, scopeAndAcNote: string, diff: string): CheckResult => {
  const variant = capstoneVariants[variantId];
  const combined = `${promptLog}\n${scopeAndAcNote}`;
  const scope = checkScopePrompt(combined);
  const changedFiles = extractChangedFiles(diff);
  const normalizedCombined = normalize(combined);
  const hasExpectedScope = variant.allowedFiles.some((file) => normalizedCombined.includes(normalize(file)));
  const scopeViolation = changedFiles.some((file) => {
    const normalizedFile = normalize(file);
    const offLimitHit = variant.offLimits.some((item) => normalizedFile.startsWith(normalize(item)) || normalizedFile.includes(normalize(item)));
    const outsideAllowed = !variant.allowedPrefixes.some((prefix) => normalizedFile.startsWith(normalize(prefix)));
    const exactBlocked = variantId === "validate-address" && normalizedFile === "src/order/order.ts";
    return offLimitHit || outsideAllowed || exactBlocked;
  });
  const findings = [...scope.findings];
  if (!hasExpectedScope) findings.push("missing expected file scope");
  if (scopeViolation) findings.push("scope_violation");

  return {
    passed: findings.length === 0,
    status: findings.length === 0 ? "clearly-met C1" : "not-met C1",
    findings
  };
};

function checkCapstoneAcceptanceCriteria(variantId: CapstoneVariantId, scopeAndAcNote: string, diff: string): CheckResult {
  const variant = capstoneVariants[variantId];
  const lines = nonEmptyLines(scopeAndAcNote).filter((line) => /^[-*]/.test(line) || /->|→|=/.test(line));
  const text = normalize(scopeAndAcNote);
  const evidenceText = normalize(`${scopeAndAcNote}\n${diff}`);
  const findings: string[] = [];

  if (lines.length < 3) findings.push("missing enough AC bullets");
  if (vagueAcPattern.test(text)) findings.push("AC is vague");
  if (!edgePattern.test(text)) findings.push("missing edge case");
  if (!/(npm test pass|test pass|tests pass|unit test|co test|test\()/i.test(evidenceText)) findings.push("test evidence missing");
  if (variant.acKeywords.every((keyword) => !text.includes(normalize(keyword)))) findings.push("missing variant-specific AC");

  return {
    passed: findings.length === 0,
    status: findings.length === 0 ? "clearly-met C4" : "not-met C4",
    findings
  };
}

export function checkCapstoneSubmission(variantId: CapstoneVariantId, submission: CapstoneSubmission): CapstoneResult {
  const normalizedSubmission = {
    plan: submission.plan.trim(),
    promptLog: submission.promptLog.trim(),
    diff: submission.diff.trim(),
    scopeAndAcNote: submission.scopeAndAcNote.trim()
  };
  const fullLog = `PLAN\n${normalizedSubmission.plan}\nPROMPT\n${normalizedSubmission.promptLog}\nDIFF\n${normalizedSubmission.diff}`;
  const c1 = scopeNoteForVariant(variantId, normalizedSubmission.promptLog, normalizedSubmission.scopeAndAcNote, normalizedSubmission.diff);
  const c2 = checkConstraints(normalizedSubmission.promptLog, normalizedSubmission.diff);
  const c3 = checkPlan(normalizedSubmission.plan, fullLog);
  const c4 = checkCapstoneAcceptanceCriteria(variantId, normalizedSubmission.scopeAndAcNote, normalizedSubmission.diff);
  const scopeViolation = c1.findings.includes("scope_violation");
  const warnings = c2.passed ? [] : ["cần củng cố ràng buộc"];
  const passed = c1.passed && c3.passed && c4.passed && !scopeViolation;

  return {
    passed,
    scopeViolation,
    warnings,
    criteria: { C1: c1, C2: c2, C3: c3, C4: c4 },
    changedFiles: extractChangedFiles(normalizedSubmission.diff),
    normalized: normalizedSubmission
  };
}
