const fs = require("node:fs");
const path = require("node:path");

const repo = process.cwd();

function file(rel) {
  return path.join(repo, rel);
}

function write(rel, content) {
  fs.mkdirSync(path.dirname(file(rel)), { recursive: true });
  fs.writeFileSync(file(rel), content);
}

write(
  "mobile/src/screens/home/__tests__/home.model.test.ts",
  'import { describe, expect, it } from "vitest";\n\nimport { readFileSync } from "node:fs";\nimport { resolve } from "node:path";\n\nconst modelSource = readFileSync(resolve(process.cwd(), "src/screens/home/home.model.ts"), "utf8");\n\ndescribe("home model Figma SSoT contract", () => {\n  it("uses the current Figma Home quick actions", () => {\n    expect(modelSource).toContain(\'key: "addCard"\');\n    expect(modelSource).toContain(\'label: "Add Card"\');\n    expect(modelSource).toContain(\'key: "withdraw"\');\n    expect(modelSource).toContain(\'label: "Withdraw"\');\n\n    expect(modelSource).not.toContain(\'key: "convert"\');\n    expect(modelSource).not.toContain(\'key: "scan"\');\n  });\n\n  it("keeps the fields required by Home default, populated, loading, and error states", () => {\n    expect(modelSource).toContain("loading");\n    expect(modelSource).toContain("loadError");\n    expect(modelSource).toContain("recentConversion");\n    expect(modelSource).toContain("inProgressConversion");\n    expect(modelSource).toContain("balance");\n    expect(modelSource).toContain("fiatValue");\n    expect(modelSource).toContain("cryptoValue");\n  });\n});\n',
);

const source = fs.readFileSync(
  file("mobile/src/screens/home/__tests__/home.model.test.ts"),
  "utf8",
);

for (const required of [
  "home model Figma SSoT contract",
  'key: "addCard"',
  'key: "withdraw"',
  "recentConversion",
  "inProgressConversion",
]) {
  if (!source.includes(required)) {
    throw new Error(`home.model.test hotfix missing required contract: ${required}`);
  }
}

console.log("Applied 9B6.10.19.5 home.model test hotfix.");
