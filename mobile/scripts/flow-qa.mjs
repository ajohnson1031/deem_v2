#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

const requiredFiles = [
  "app/(app)/index.tsx",
  "app/(app)/cards.tsx",
  "app/(app)/wallet.tsx",
  "app/(app)/withdraw.tsx",
  "app/(app)/activity.tsx",
  "app/(app)/profile.tsx",
  "app/(app)/add-card.tsx",
  "app/(app)/quote-confirm.tsx",
  "app/(app)/confirm-conversion.tsx",
  "app/(app)/conversions/[id].tsx",
  "app/(app)/receipt/[id].tsx",
  "app/(app)/bank/link.tsx",
  "app/(app)/admin/conversions/index.tsx",
  "app/(app)/admin/conversions/search.tsx",
  "app/(app)/admin/conversions/[id].tsx",
  "app/(app)/admin/conversions/[id]/events.tsx",
  "src/navigation/routes.ts",
  "src/navigation/appDestinations.ts",
  "src/navigation/appShell.ts",
  "src/navigation/appShellRouter.ts",
  "src/scenarios/AdminToolsScenario/AdminToolsScenario.tsx",
];

const requiredRouteConstants = [
  "home",
  "activity",
  "cards",
  "profile",
  "wallet",
  "withdraw",
  "addCard",
  "confirmConversion",
  "adminConversions",
  "adminConversionSearch",
  "developerComponentGallery",
];

const requiredDynamicRoutes = [
  "conversionDetail",
  "adminConversionDetail",
  "adminConversionEvents",
];

const requiredNavOrder = ["home", "cards", "wallet", "activity", "profile"];

function read(relPath) {
  return fs.readFileSync(path.join(root, relPath), "utf8");
}

function exists(relPath) {
  return fs.existsSync(path.join(root, relPath));
}

function combinedSource(relPaths) {
  return relPaths.filter(exists).map(read).join("\n\n");
}

const failures = [];
const warnings = [];

for (const relPath of requiredFiles) {
  if (!exists(relPath)) {
    failures.push(`Missing required flow file: ${relPath}`);
  }
}

if (exists("src/navigation/routes.ts")) {
  const routes = read("src/navigation/routes.ts");

  for (const key of requiredRouteConstants) {
    if (!routes.includes(`${key}:`)) {
      failures.push(`APP_ROUTES is missing key: ${key}`);
    }
  }

  for (const key of requiredDynamicRoutes) {
    if (!routes.includes(`${key}:`)) {
      failures.push(`DYNAMIC_ROUTES is missing key: ${key}`);
    }
  }

  if (!routes.includes('withdraw: "/(app)/withdraw"')) {
    failures.push("Withdraw route path changed unexpectedly.");
  }

  if (!routes.includes('confirmConversion: "/(app)/confirm-conversion"')) {
    failures.push("Confirm Conversion route path changed unexpectedly.");
  }

  if (!routes.includes('adminConversions: "/(app)/admin/conversions"')) {
    failures.push("Admin Tools entry route path changed unexpectedly.");
  }

  if (!routes.includes('adminConversionSearch: "/(app)/admin/conversions/search"')) {
    failures.push("Admin search route path changed unexpectedly.");
  }
}

if (exists("src/navigation/appShell.ts")) {
  const appShell = read("src/navigation/appShell.ts");

  const shellContracts = [
    {
      tab: "cards",
      tokens: [
        "/(app)/add-card",
        "/(app)/quote-confirm",
        "/(app)/confirm-conversion",
        "/(app)/conversions",
        "/(app)/receipt",
      ],
    },
    {
      tab: "wallet",
      tokens: ["/(app)/withdraw"],
    },
    {
      tab: "profile",
      tokens: ["/(app)/admin", "/(app)/developer"],
    },
  ];

  for (const contract of shellContracts) {
    for (const token of contract.tokens) {
      if (!appShell.includes(token)) {
        failures.push(`AppShell active-tab metadata missing ${token} for ${contract.tab}.`);
      }
    }
  }
}

if (exists("src/navigation/appDestinations.ts")) {
  const destinations = read("src/navigation/appDestinations.ts");

  for (const key of requiredNavOrder) {
    if (!destinations.includes(`key: "${key}"`) && !destinations.includes(`"${key}"`)) {
      failures.push(`Bottom nav destination appears missing: ${key}`);
    }
  }

  const addCardDestinationPattern = /key:\s*"addCard"|key:\s*"add-card"/;
  if (addCardDestinationPattern.test(destinations)) {
    failures.push("Add Card appears to be registered as a primary/bottom nav destination.");
  }

  if (
    destinations.includes('key: "withdraw"') ||
    destinations.includes('key: "confirmConversion"')
  ) {
    failures.push("Stack-flow routes should not be registered as bottom nav destinations.");
  }
}

if (exists("src/navigation/bottomNav.ts")) {
  const bottomNav = read("src/navigation/bottomNav.ts");
  const foundOrder = requiredNavOrder
    .map((key) => ({ key, index: bottomNav.indexOf(`"${key}"`) }))
    .filter((item) => item.index >= 0);

  if (foundOrder.length === requiredNavOrder.length) {
    const sorted = [...foundOrder].sort((a, b) => a.index - b.index).map((item) => item.key);
    if (sorted.join(",") !== requiredNavOrder.join(",")) {
      failures.push(
        `Bottom nav order is ${sorted.join(" > ")}, expected ${requiredNavOrder.join(" > ")}.`,
      );
    }
  } else {
    warnings.push("Could not fully verify bottom nav order from bottomNav.ts.");
  }

  if (bottomNav.includes('"addCard"') || bottomNav.includes('"add-card"')) {
    failures.push("Add Card appears in bottomNav.ts.");
  }

  if (bottomNav.includes('"withdraw"') || bottomNav.includes('"confirmConversion"')) {
    failures.push("Withdraw/Confirm Conversion stack-flow routes appear in bottomNav.ts.");
  }

  if (bottomNav.includes('"admin"') || bottomNav.includes("adminConversion")) {
    failures.push("Admin appears in bottomNav.ts.");
  }
}

const scrollableRoutes = [
  "app/(app)/index.tsx",
  "app/(app)/cards.tsx",
  "app/(app)/wallet.tsx",
  "app/(app)/withdraw.tsx",
  "app/(app)/activity.tsx",
  "app/(app)/profile.tsx",
  "app/(app)/add-card.tsx",
  "app/(app)/quote-confirm.tsx",
  "app/(app)/confirm-conversion.tsx",
  "app/(app)/conversions/[id].tsx",
  "app/(app)/receipt/[id].tsx",
  "app/(app)/bank/link.tsx",
  "app/(app)/admin/conversions/index.tsx",
  "app/(app)/admin/conversions/search.tsx",
  "app/(app)/admin/conversions/[id].tsx",
  "app/(app)/admin/conversions/[id]/events.tsx",
];

for (const relPath of scrollableRoutes) {
  if (!exists(relPath)) continue;
  const source = read(relPath);
  if (!source.includes("ScrollableScreen") && !source.includes("ScrollView")) {
    warnings.push(`${relPath} does not appear to use ScrollableScreen or ScrollView.`);
  }
}

const flowChecks = [
  {
    file: "app/(app)/index.tsx",
    contains: ["APP_ROUTES.withdraw", "APP_ROUTES.addCard"],
    label: "Home quick actions route to Withdraw and Add Card stack flows",
  },
  {
    file: "app/(app)/wallet.tsx",
    contains: ["APP_ROUTES.withdraw", "APP_ROUTES.addCard"],
    label: "Wallet actions route to Withdraw and Add Card stack flows",
  },
  {
    file: "app/(app)/add-card.tsx",
    contains: ["/(app)/quote-confirm", "giftCardId", "prefillCents"],
    label: "Add Card routes to Quote Confirm with giftCardId and prefillCents",
  },
  {
    file: "app/(app)/quote-confirm.tsx",
    contains: ["APP_ROUTES.confirmConversion", "quoteId", "bankAccountId"],
    label: "Quote Confirm routes to Confirm Conversion with quote and bank context",
  },
  {
    file: "app/(app)/confirm-conversion.tsx",
    contains: ["createConversion", "/(app)/conversions/[id]", "ConfirmConversionScenario"],
    label: "Confirm Conversion creates conversion and routes to Processing",
  },
  {
    file: "app/(app)/conversions/[id].tsx",
    contains: ["/(app)/receipt/[id]", "/(app)/bank/link"],
    label: "Conversion Detail can route to Receipt and Link Bank",
  },
  {
    file: "app/(app)/receipt/[id].tsx",
    contains: ["/(app)/conversions/[id]", "/(app)/add-card"],
    label: "Receipt can route back to status and start another conversion",
  },
  {
    file: "app/(app)/profile.tsx",
    contains: ["adminConversions"],
    label: "Profile can reach Admin Tools entry",
  },
  {
    file: "app/(app)/admin/conversions/search.tsx",
    contains: ["/(app)/admin/conversions/[id]"],
    label: "Admin Search can route to Admin Detail",
  },
  {
    file: "app/(app)/admin/conversions/[id].tsx",
    contains: ["/(app)/admin/conversions/[id]/events", "/(app)/admin/conversions/search"],
    label: "Admin Detail can route to Events and back to Search",
  },
];

for (const check of flowChecks) {
  if (!exists(check.file)) continue;
  const source = read(check.file);
  for (const token of check.contains) {
    if (!source.includes(token)) {
      failures.push(`${check.label}: missing "${token}" in ${check.file}`);
    }
  }
}

const adminEntrySource = combinedSource([
  "app/(app)/admin/conversions/index.tsx",
  "src/scenarios/AdminToolsScenario/AdminToolsScenario.tsx",
  "src/scenarios/AdminToolsScenario/AdminToolsScenario.stories.tsx",
]);

const adminEntryTokens = [
  "/(app)/admin/conversions/search",
  "AdminToolsScenario",
  "Admin Tools",
  "Search Conversions",
  "Event Log",
  "Reconciliation",
  "System Health",
];

for (const token of adminEntryTokens) {
  if (!adminEntrySource.includes(token)) {
    failures.push(`Admin Tools entry route/scenario contract is missing "${token}".`);
  }
}

console.log("Deem flow QA");
console.log("============");
console.log(
  `Checked ${requiredFiles.length} required files and ${flowChecks.length + 1} route contracts.`,
);

if (warnings.length) {
  console.log("");
  console.log("Warnings:");
  for (const warning of warnings) {
    console.log(`- ${warning}`);
  }
}

if (failures.length) {
  console.log("");
  console.error("Failures:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("");
console.log("Flow QA passed.");
