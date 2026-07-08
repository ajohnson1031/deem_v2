const fs = require("node:fs");
const path = require("node:path");

const repo = process.cwd();

const packagePath = path.join(repo, "mobile/package.json");
const packageJson = JSON.parse(fs.readFileSync(packagePath, "utf8"));

packageJson.scripts = {
  ...packageJson.scripts,
  "test:report":
    "vitest run --config vitest.config.ts --reporter=default --reporter=junit --outputFile.junit=reports/vitest/junit.xml",
  "test:coverage": "vitest run --config vitest.config.ts --coverage",
};

packageJson.devDependencies = {
  ...packageJson.devDependencies,
  "@vitest/coverage-v8": "^4.1.9",
};

fs.writeFileSync(packagePath, `${JSON.stringify(packageJson, null, 2)}\n`);

fs.writeFileSync(
  path.join(repo, "mobile/vitest.config.ts"),
  `import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
  test: {
    environment: "node",
    reporters: ["default"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "json-summary", "cobertura"],
      reportsDirectory: "reports/coverage",
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "src/**/*.types.{ts,tsx}",
        "src/**/__tests__/**",
        "src/**/*.test.{ts,tsx}",
        "src/**/*.spec.{ts,tsx}",
      ],
    },
  },
});
`,
);

const gitignorePath = path.join(repo, "mobile/.gitignore");
let gitignore = "";
if (fs.existsSync(gitignorePath)) {
  gitignore = fs.readFileSync(gitignorePath, "utf8");
}

for (const entry of ["reports/", "coverage/"]) {
  if (!gitignore.includes(entry)) {
    gitignore += `${gitignore.endsWith("\n") || gitignore.length === 0 ? "" : "\n"}${entry}\n`;
  }
}

fs.writeFileSync(gitignorePath, gitignore);

for (const required of ['"test:report"', '"test:coverage"', '"@vitest/coverage-v8"']) {
  const content = fs.readFileSync(packagePath, "utf8");
  if (!content.includes(required)) throw new Error(`package.json missing ${required}`);
}

const vitest = fs.readFileSync(path.join(repo, "mobile/vitest.config.ts"), "utf8");
for (const required of [
  'provider: "v8"',
  '"cobertura"',
  'reportsDirectory: "reports/coverage"',
  '"json-summary"',
]) {
  if (!vitest.includes(required)) throw new Error(`vitest.config.ts missing ${required}`);
}

console.log("Patched Vitest reporting with Cobertura coverage output.");
