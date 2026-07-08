const fs = require("node:fs");
const path = require("node:path");

const packagePath = path.join(process.cwd(), "mobile/package.json");
const pkg = JSON.parse(fs.readFileSync(packagePath, "utf8"));

pkg.scripts = {
  ...pkg.scripts,
  "test:report":
    "vitest run --config vitest.config.ts --reporter=default --reporter=junit --outputFile.junit=reports/vitest/junit.xml",
  "test:report:diagnostic":
    "vitest run --config vitest.config.ts --reporter=default --reporter=junit --outputFile.junit=reports/vitest/junit.xml || true",
  "test:coverage": "vitest run --config vitest.config.ts --coverage",
  "test:coverage:diagnostic": "vitest run --config vitest.config.ts --coverage || true",
};

pkg.devDependencies = {
  ...pkg.devDependencies,
  "@vitest/coverage-v8": pkg.devDependencies?.["@vitest/coverage-v8"] ?? "^4.1.9",
};

fs.writeFileSync(packagePath, `${JSON.stringify(pkg, null, 2)}\n`);

const packageSource = fs.readFileSync(packagePath, "utf8");

for (const required of [
  '"test:report:diagnostic"',
  '"test:coverage:diagnostic"',
  "|| true",
  '"test:coverage"',
]) {
  if (!packageSource.includes(required)) {
    throw new Error(`package.json missing ${required}`);
  }
}

if (!packageSource.includes('"@vitest/coverage-v8"')) {
  throw new Error("coverage provider dependency missing.");
}

console.log("Added non-blocking diagnostic test reporting scripts.");
