const fs = require("node:fs");
const path = require("node:path");

const repo = process.cwd();

function file(rel) {
  return path.join(repo, rel);
}

function read(rel) {
  return fs.readFileSync(file(rel), "utf8");
}

function write(rel, content) {
  fs.mkdirSync(path.dirname(file(rel)), { recursive: true });
  fs.writeFileSync(file(rel), content);
}

const homePath = "mobile/src/scenarios/HomeScenario/HomeScenario.tsx";
let source = read(homePath);

// Section labels: Quick Actions / Latest Conversion / Conversion in Progress.
// These are hierarchy labels and should read stronger than body copy.
source = source.replace(
  /fontWeight:\s*"650",\n\s*}\n\s*>\n\s*\{children\}/,
  'fontWeight: "800",\n        letterSpacing: -0.1,\n      }\n    >\n      {children}',
);

// Quick action button labels: Add Card / Withdraw.
source = source.replace(
  /fontWeight:\s*"650",\n\s*}\n\s*>\n\s*\{action\.label\}/,
  'fontWeight: "800",\n            letterSpacing: -0.15,\n          }\n        >\n          {action.label}',
);

// Defensive targeted replacements if formatting differs.
source = source.replace(
  /fontSize:\s*metrics\.sectionLabelSize,\n\s*lineHeight:\s*Math\.round\(metrics\.sectionLabelSize \* 1\.25\),\n\s*fontWeight:\s*"650",/g,
  'fontSize: metrics.sectionLabelSize,\n        lineHeight: Math.round(metrics.sectionLabelSize * 1.25),\n        fontWeight: "800",\n        letterSpacing: -0.1,',
);

source = source.replace(
  /fontSize:\s*metrics\.actionLabelSize,\n\s*lineHeight:\s*Math\.round\(metrics\.actionLabelSize \* 1\.25\),\n\s*fontWeight:\s*"650",/g,
  'fontSize: metrics.actionLabelSize,\n            lineHeight: Math.round(metrics.actionLabelSize * 1.25),\n            fontWeight: "800",\n            letterSpacing: -0.15,',
);

write(homePath, source);

const testPath =
  "mobile/src/scenarios/HomeScenario/__tests__/HomeScenario.label-weight-polish.test.ts";
write(
  testPath,
  `import { describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(currentDir, "../HomeScenario.tsx"), "utf8");

describe("HomeScenario label weight polish", () => {
  it("makes section labels stronger than body text", () => {
    expect(source).toContain("sectionLabelSize: Math.round(14 * scale)");
    expect(source).toContain('fontWeight: "800"');
    expect(source).toContain("letterSpacing: -0.1");
  });

  it("makes quick action button labels stronger than body text", () => {
    expect(source).toContain("actionLabelSize: Math.round(13 * scale)");
    expect(source).toContain("letterSpacing: -0.15");
    expect(source).toContain("{action.label}");
  });
});
`,
);

const finalSource = read(homePath);

for (const required of [
  'fontWeight: "800"',
  "letterSpacing: -0.1",
  "letterSpacing: -0.15",
  "{children}",
  "{action.label}",
]) {
  if (!finalSource.includes(required)) {
    throw new Error(`Home label weight polish missing required contract: ${required}`);
  }
}

console.log("Applied 9B6.10.19.6 Home label weight polish.");
