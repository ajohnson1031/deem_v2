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

const ssotContracts = [
  {
    label: "Home SSOT",
    files: ["src/screens/home/home.model.ts", "src/scenarios/HomeScenario/HomeScenario.tsx"],
    required: ["Latest Conversion", "Conversion in Progress", "Add Card", "Withdraw"],
    forbidden: ["Recent Activity"],
  },
  {
    label: "Cards SSOT",
    files: ["src/screens/cards/cards.model.ts", "src/scenarios/CardsScenario/CardsScenario.tsx"],
    // Brand names are no longer hardcoded here — cards.model.ts derives them
    // from real gift-card API data at runtime, so only the brandKey mapping
    // logic (lowercase comparisons) and static copy remain as literal tokens.
    required: ["My Cards", "visa", "amazon", "target", "best-buy", "Convert"],
    forbidden: ["Saved Cards"],
  },
  {
    label: "Wallet SSOT",
    files: [
      "src/screens/wallet/wallet.model.ts",
      "src/scenarios/WalletScenario/WalletScenario.tsx",
    ],
    required: [
      "Wallet",
      "Withdraw",
      "Link Account",
      "Linked Accounts",
      "Available",
      "In Conversions",
    ],
    forbidden: ["View Activity"],
  },
  {
    label: "Activity SSOT",
    files: [
      "src/screens/activity/activity.model.ts",
      "src/scenarios/ActivityScenario/ActivityScenario.tsx",
    ],
    required: [
      "Activity",
      "All",
      "Completed",
      "Pending",
      "Failed",
      "Today",
      "Yesterday",
      "Conversion",
      "Withdrawal",
    ],
    forbidden: ["History", "summary"],
  },
  {
    label: "Profile SSOT",
    files: [
      "src/screens/profile/profile.model.ts",
      "src/scenarios/ProfileScenario/ProfileScenario.tsx",
    ],
    required: [
      "Profile",
      "Settings",
      "Banks & Payouts",
      "Notifications",
      "Security",
      "Help Center",
      "About Deem",
      "Developer",
      "Admin Tools",
      "Verification Pending",
      "Finish Verification",
      "Sign Out",
    ],
    forbidden: ["Account Status", "Bank Accounts"],
  },
  {
    label: "Add Card SSOT",
    files: [
      "src/screens/addCard/addCard.model.ts",
      "src/scenarios/AddCardScenario/AddCardScenario.tsx",
    ],
    required: ["Add a Card", "Scan Card", "Enter Manually", "Available Balance", "already added"],
    forbidden: ["Saved Cards", "Manual Entry", "reticle", "1/2", "< Back"],
  },
  {
    label: "Quote SSOT",
    files: [
      "src/screens/quoteConfirm/quoteConfirm.model.ts",
      "src/scenarios/QuoteConfirmScenario/QuoteConfirmScenario.tsx",
    ],
    required: [
      "Quote",
      "Available:",
      "Tap to enter an exact amount",
      "Amount to convert",
      "Exchange Rate",
      "You’ll Receive",
      "Review & Convert",
    ],
    forbidden: ["Your Quote", "Payout Destination", "Get Quote"],
  },
  {
    label: "Confirm Conversion SSOT",
    files: [
      "src/screens/confirmConversion/confirmConversion.model.ts",
      "src/scenarios/ConfirmConversionScenario/ConfirmConversionScenario.tsx",
    ],
    required: [
      "Confirm & Convert",
      "Summary",
      "Converting",
      "Exchange Rate",
      "Destination",
      "You’ll Receive",
      "XRP Wallet",
    ],
    forbidden: ["Confirm Conversion", "Pay with", "Final action"],
  },
  {
    label: "Processing SSOT",
    files: [
      "src/screens/conversionDetail/conversionDetail.model.ts",
      "src/scenarios/ConversionDetailScenario/ConversionDetailScenario.tsx",
    ],
    required: ["Processing", "Checklist", "Back to Home", "Start Another"],
    forbidden: [],
  },
  {
    label: "Conversion Complete SSOT",
    files: [
      "src/screens/conversionDetail/conversionDetail.model.ts",
      "src/scenarios/ConversionDetailScenario/ConversionDetailScenario.tsx",
    ],
    required: ["Conversion Complete", "Completed", "Share Receipt", "Back to Home"],
    forbidden: [],
  },
  {
    label: "Link Bank SSOT",
    files: [
      "src/screens/bankLink/bankLink.model.ts",
      "src/scenarios/BankLinkScenario/BankLinkScenario.tsx",
    ],
    required: ["Link Your Bank", "Secure", "Private", "Fast", "Select Bank"],
    forbidden: [],
  },
  {
    label: "Withdraw SSOT",
    files: [
      "src/screens/withdraw/withdraw.model.ts",
      "src/scenarios/WithdrawScenario/WithdrawScenario.tsx",
    ],
    // XRP is now the primary editable amount (mock's decision), with USD
    // shown only as a derived "≈ $..." estimate — so "USD Amount" and
    // "Available Balance" (capitalized, USD-first framing) no longer appear
    // as literal copy.
    required: ["Withdraw", "Available balance", "25%", "50%", "75%", "Max", "Review Withdrawal"],
    forbidden: [],
  },
  {
    label: "Confirm Withdrawal SSOT",
    files: [
      "src/screens/confirmWithdrawal/confirmWithdrawal.model.ts",
      "src/scenarios/ConfirmWithdrawalScenario/ConfirmWithdrawalScenario.tsx",
    ],
    required: ["Confirm Withdrawal", "Fee", "Destination", "Estimated Arrival"],
    forbidden: [],
  },
  {
    label: "Withdrawal Detail SSOT",
    files: [
      "src/screens/withdrawalDetail/withdrawalDetail.model.ts",
      "src/scenarios/WithdrawalDetailScenario/WithdrawalDetailScenario.tsx",
    ],
    required: ["Back to Wallet", "Try Again"],
    forbidden: [],
  },
  {
    label: "Kyc SSOT",
    files: ["src/screens/kyc/kyc.model.ts", "src/scenarios/KycScenario/KycScenario.tsx"],
    required: [
      "Verify Identity",
      "Verify your identity",
      "Get Started",
      "Legal Name",
      "Date of Birth",
      "Social Security Number",
      "Front of ID",
      "Back of ID",
      "Submit for Review",
      "reviewing your information",
      "You're verified",
      "Retake Photo",
    ],
    forbidden: [],
  },
  {
    label: "Admin Tools SSOT",
    files: [
      "app/(app)/admin/conversions/index.tsx",
      "src/screens/profile/profile.model.ts",
      "src/scenarios/AdminToolsScenario/AdminToolsScenario.tsx",
    ],
    required: [
      "Admin Tools",
      "Search Conversions",
      "Event Log",
      "Reconciliation",
      "System Health",
      "Developer",
      "Profile → Developer",
    ],
    forbidden: ["Hidden operational tools", "Long press version", "long press version"],
  },
];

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

async function readContractSources(files) {
  const sources = [];

  for (const relPath of files) {
    const fullPath = path.join(root, relPath);
    if (!(await exists(fullPath))) {
      return {
        missing: relPath,
        source: "",
      };
    }

    sources.push(await readFile(fullPath, "utf8"));
  }

  return {
    missing: null,
    source: sources.join("\n\n"),
  };
}

async function runSsotContracts() {
  const results = [];

  for (const contract of ssotContracts) {
    const { missing, source } = await readContractSources(contract.files);
    const issues = [];

    if (missing) {
      issues.push(`Missing contract file: ${missing}`);
    }

    if (!missing) {
      for (const token of contract.required) {
        if (!source.includes(token)) {
          issues.push(`Missing SSOT token "${token}".`);
        }
      }

      for (const token of contract.forbidden) {
        if (source.includes(token)) {
          issues.push(`Forbidden drift token "${token}" is present.`);
        }
      }
    }

    results.push({
      label: contract.label,
      files: contract.files,
      issues,
    });
  }

  return results;
}

function printSsotResult(result) {
  const status = result.issues.length === 0 ? "PASS" : "WARN";
  console.log(`${status} ${result.label}`);
  console.log(`     files: ${result.files.join(", ")}`);

  for (const issue of result.issues) {
    console.log(`     - ${issue}`);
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

  printSection("SSOT Screen Contract QA");
  const ssotResults = await runSsotContracts();

  for (const result of ssotResults) {
    printSsotResult(result);
  }

  const duplicates = findDuplicateTitles(allResults);
  const issueCount = allResults.reduce((count, result) => count + result.issues.length, 0);
  const ssotIssueCount = ssotResults.reduce((count, result) => count + result.issues.length, 0);

  printSection("Design QA Summary");

  console.log(`Story files checked: ${allResults.length}`);
  console.log(`Coverage issues: ${issueCount}`);
  console.log(`Duplicate titles: ${duplicates.length}`);
  console.log(`SSOT contract issues: ${ssotIssueCount}`);

  for (const duplicate of duplicates) {
    console.log(`WARN Duplicate Storybook title "${duplicate.title}"`);

    for (const file of duplicate.files) {
      console.log(`     - ${file}`);
    }
  }

  if (strict && (issueCount > 0 || duplicates.length > 0 || ssotIssueCount > 0)) {
    console.error("");
    console.error("Design QA strict mode failed.");
    process.exit(1);
  }

  if (issueCount > 0 || duplicates.length > 0 || ssotIssueCount > 0) {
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
