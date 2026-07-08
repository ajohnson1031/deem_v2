const fs = require("node:fs");
const path = require("node:path");

const packagePath = path.join(process.cwd(), "mobile/package.json");
const pkg = JSON.parse(fs.readFileSync(packagePath, "utf8"));

pkg.scripts = {
  ...pkg.scripts,
  "test:summary": "node scripts/vitest-summary.cjs",
  "test:summary:diagnostic": "node scripts/vitest-summary.cjs || true",
};

fs.writeFileSync(packagePath, `${JSON.stringify(pkg, null, 2)}\n`);

const scriptDir = path.join(process.cwd(), "mobile/scripts");
fs.mkdirSync(scriptDir, { recursive: true });

fs.writeFileSync(
  path.join(scriptDir, "vitest-summary.cjs"),
  `const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const repo = process.cwd();
const reportsDir = path.join(repo, "reports", "vitest");
const junitPath = path.join(reportsDir, "junit.xml");
const summaryPath = path.join(reportsDir, "summary.md");

fs.mkdirSync(reportsDir, { recursive: true });

const result = spawnSync(
  "npx",
  [
    "vitest",
    "run",
    "--config",
    "vitest.config.ts",
    "--reporter=default",
    "--reporter=junit",
    "--outputFile.junit=reports/vitest/junit.xml",
  ],
  {
    cwd: repo,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    shell: process.platform === "win32",
  },
);

const stdout = result.stdout ?? "";
const stderr = result.stderr ?? "";

function decodeXml(value) {
  return value
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
}

function getAttr(attrs, name) {
  const match = attrs.match(new RegExp(\`\${name}="([^"]*)"\`, "i"));
  return match ? decodeXml(match[1]) : "";
}

function parseJUnit(xml) {
  const suiteMatches = [...xml.matchAll(/<testsuite\\b([^>]*)>([\\s\\S]*?)<\\/testsuite>/g)];
  const suites = suiteMatches.map((suiteMatch) => {
    const suiteAttrs = suiteMatch[1];
    const suiteBody = suiteMatch[2];
    const suiteName = getAttr(suiteAttrs, "name");
    const tests = Number(getAttr(suiteAttrs, "tests") || 0);
    const failures = Number(getAttr(suiteAttrs, "failures") || 0);
    const errors = Number(getAttr(suiteAttrs, "errors") || 0);
    const skipped = Number(getAttr(suiteAttrs, "skipped") || 0);

    const failedCases = [...suiteBody.matchAll(/<testcase\\b([^>]*)>([\\s\\S]*?)<\\/testcase>/g)]
      .filter((caseMatch) => /<(failure|error)\\b/.test(caseMatch[2]))
      .map((caseMatch) => ({
        name: getAttr(caseMatch[1], "name"),
        classname: getAttr(caseMatch[1], "classname"),
      }));

    return {
      name: suiteName,
      tests,
      failures,
      errors,
      skipped,
      failedCases,
    };
  });

  const totals = suites.reduce(
    (acc, suite) => {
      acc.tests += suite.tests;
      acc.failures += suite.failures;
      acc.errors += suite.errors;
      acc.skipped += suite.skipped;
      return acc;
    },
    { tests: 0, failures: 0, errors: 0, skipped: 0 },
  );

  return { suites, totals };
}

function fallbackSummary() {
  const combined = \`\${stdout}\\n\${stderr}\`.trim();
  return [
    "# Vitest Summary",
    "",
    \`Status: \${result.status === 0 ? "PASS" : "FAIL"}\`,
    "",
    "JUnit XML was not found, so this is the raw Vitest output.",
    "",
    "\`\`\`txt",
    combined.slice(-12000),
    "\`\`\`",
    "",
  ].join("\\n");
}

let summary;

if (fs.existsSync(junitPath)) {
  const xml = fs.readFileSync(junitPath, "utf8");
  const { suites, totals } = parseJUnit(xml);
  const failedSuites = suites.filter((suite) => suite.failures + suite.errors > 0);
  const passedSuites = suites.filter((suite) => suite.failures + suite.errors === 0);
  const failedTests = totals.failures + totals.errors;
  const passedTests = Math.max(totals.tests - failedTests - totals.skipped, 0);

  const lines = [
    "# Vitest Summary",
    "",
    \`Status: \${failedTests === 0 && result.status === 0 ? "PASS" : "FAIL"}\`,
    \`Files: \${failedSuites.length} failed / \${passedSuites.length} passed\`,
    \`Tests: \${failedTests} failed / \${passedTests} passed / \${totals.skipped} skipped\`,
    "",
  ];

  if (failedSuites.length > 0) {
    lines.push("## Failed files", "");

    for (const suite of failedSuites) {
      lines.push(\`- \${suite.name || "Unknown test file"}\`);

      for (const testCase of suite.failedCases) {
        lines.push(\`  - \${testCase.name || "Unnamed failed test"}\`);
      }
    }

    lines.push("");
  } else {
    lines.push("No failed tests.", "");
  }

  lines.push("## Commands", "");
  lines.push("\`\`\`bash");
  lines.push("npm run test:summary");
  lines.push("open reports/vitest/summary.md");
  lines.push("\`\`\`");
  lines.push("");

  summary = lines.join("\\n");
} else {
  summary = fallbackSummary();
}

fs.writeFileSync(summaryPath, summary);

console.log("\\n" + summary);

if (result.status !== 0) {
  process.exitCode = result.status;
}
`,
);

const packageSource = fs.readFileSync(packagePath, "utf8");
const scriptSource = fs.readFileSync(path.join(scriptDir, "vitest-summary.cjs"), "utf8");

for (const required of [
  '"test:summary"',
  '"test:summary:diagnostic"',
  "reports/vitest/summary.md",
]) {
  if (!packageSource.includes(required) && !scriptSource.includes(required)) {
    throw new Error(`Missing ${required}`);
  }
}

console.log("Added pasteable local Vitest summary reporter.");
