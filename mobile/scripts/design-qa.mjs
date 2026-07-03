import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const strict = process.argv.includes("--strict");

const targets = [
  {
    label: "Design",
    root: path.join(root, "src", "design"),
    type: "design",
  },
  {
    label: "Navigation",
    root: path.join(root, "src", "navigation"),
    type: "navigation",
  },
  {
    label: "Scenarios",
    root: path.join(root, "src", "scenarios"),
    type: "scenario",
  },
];

const storyFilePattern = /\.stories\.(ts|tsx|js|jsx)$/;

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function walk(directory) {
  if (!(await exists(directory))) return [];

  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
      continue;
    }

    if (entry.isFile() && storyFilePattern.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

function normalizePath(filePath) {
  return path.relative(root, filePath).split(path.sep).join("/");
}

function extractTitle(source) {
  const match = source.match(/title:\s*["'`]([^"'`]+)["'`]/);
  return match?.[1] ?? null;
}

function extractStoryExports(source) {
  const matches = source.matchAll(/export\s+const\s+([A-Za-z0-9_]+)\s*(?::|=)/g);
  return [...matches].map((match) => match[1]);
}

function analyzeStoryFile({ filePath, source, targetType }) {
  const relativePath = normalizePath(filePath);
  const title = extractTitle(source);
  const exports = extractStoryExports(source);
  const issues = [];

  function addIssue(message) {
    issues.push({
      file: relativePath,
      message,
    });
  }

  if (!title) {
    addIssue("Missing Storybook title.");
  }

  if (exports.length === 0) {
    addIssue("No exported stories found.");
  }

  if (!exports.includes("VisualQA")) {
    addIssue("Missing VisualQA story.");
  }

  if (targetType === "design") {
    if (!exports.includes("Variants")) {
      addIssue("Missing Variants story.");
    }

    if (!exports.includes("States")) {
      addIssue("Missing States story.");
    }
  }

  if (targetType === "navigation") {
    if (!exports.includes("Variants")) {
      addIssue("Missing Variants story.");
    }

    if (!exports.includes("States")) {
      addIssue("Missing States story.");
    }
  }

  if (targetType === "scenario") {
    const hasReadyState = exports.includes("Ready") || exports.includes("Variants");

    const hasRecoveryState =
      exports.includes("Error") ||
      exports.includes("ExpiredQuote") ||
      exports.includes("KycRequired") ||
      exports.includes("States");

    if (!hasReadyState) {
      addIssue("Scenario is missing a ready/default experience.");
    }

    if (!hasRecoveryState) {
      addIssue("Scenario is missing an error/recovery/edge experience.");
    }

    if (exports.length < 3) {
      addIssue("Scenario should include at least three stories.");
    }
  }

  return {
    file: relativePath,
    title,
    exports,
    issues,
  };
}

function findDuplicateTitles(results) {
  const seen = new Map();
  const duplicates = [];

  for (const result of results) {
    if (!result.title) continue;

    const existing = seen.get(result.title);

    if (existing) {
      duplicates.push({
        title: result.title,
        files: [existing, result.file],
      });
      continue;
    }

    seen.set(result.title, result.file);
  }

  return duplicates;
}

function printSection(title) {
  console.log("");
  console.log(title);
  console.log("=".repeat(title.length));
}

function printStoryResult(result) {
  const status = result.issues.length === 0 ? "PASS" : "WARN";
  const stories = result.exports.length > 0 ? result.exports.join(", ") : "none";

  console.log(`${status} ${result.file}`);
  console.log(`     title: ${result.title ?? "missing"}`);
  console.log(`     stories: ${stories}`);

  for (const issue of result.issues) {
    console.log(`     - ${issue.message}`);
  }
}

async function main() {
  const allResults = [];

  for (const target of targets) {
    const files = await walk(target.root);

    printSection(`${target.label} Storybook QA`);

    if (files.length === 0) {
      console.log(`WARN No story files found under ${normalizePath(target.root)}.`);
      continue;
    }

    const results = [];

    for (const filePath of files.sort()) {
      const source = await readFile(filePath, "utf8");

      const result = analyzeStoryFile({
        filePath,
        source,
        targetType: target.type,
      });

      results.push(result);
      allResults.push(result);
    }

    for (const result of results) {
      printStoryResult(result);
    }
  }

  const duplicates = findDuplicateTitles(allResults);
  const issueCount = allResults.reduce((count, result) => count + result.issues.length, 0);

  printSection("Design QA Summary");

  console.log(`Story files checked: ${allResults.length}`);
  console.log(`Coverage issues: ${issueCount}`);
  console.log(`Duplicate titles: ${duplicates.length}`);

  for (const duplicate of duplicates) {
    console.log(`WARN Duplicate Storybook title "${duplicate.title}"`);

    for (const file of duplicate.files) {
      console.log(`     - ${file}`);
    }
  }

  if (strict && (issueCount > 0 || duplicates.length > 0)) {
    console.error("");
    console.error("Design QA strict mode failed.");
    process.exit(1);
  }

  if (issueCount > 0 || duplicates.length > 0) {
    console.log("");
    console.log("Design QA completed with warnings.");
    console.log("Run with --strict to fail on warnings.");
    return;
  }

  console.log("");
  console.log("Design QA passed.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
