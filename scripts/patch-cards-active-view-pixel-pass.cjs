const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(process.cwd(), "mobile/src/scenarios/CardsScenario/CardsScenario.tsx");
let source = fs.readFileSync(filePath, "utf8");

const replacements = [
  ["const activeCardHeight = 236;", "const activeCardHeight = 224;"],
  ["const summaryButtonRadius = 8;", "const summaryButtonRadius = 10;"],
  ["const activeActionSize = 44;", "const activeActionSize = 42;"],

  // Active metadata should breathe a bit less than lg but more than md.
  [
    '<Stack gap="lg" style={{ flex: 1 }}>',
    '<Stack gap="lg" style={{ flex: 1, paddingBottom: 18 }}>',
  ],

  // Move action row away from card just enough.
  [
    '<Inline align="center" justify="space-between">',
    '<Inline align="center" justify="space-between" style={{ marginBottom: 2 }}>',
  ],

  // Add explicit active content rhythm and bottom breathing room.
  [
    '<Stack gap="md">\n        <View\n          style={{\n            height: activeCardHeight,',
    '<Stack gap="md" style={{ paddingBottom: 22 }}>\n        <View\n          style={{\n            height: activeCardHeight,',
  ],

  // Convert button should be softer-square and not too tall.
  [
    "minHeight: 50,\n            borderRadius: summaryButtonRadius,",
    "minHeight: 48,\n            borderRadius: summaryButtonRadius,",
  ],

  // Activity panel should sit comfortably below CTA.
  ["<CardActivityPanel />", "<View style={{ height: 4 }} />\n\n        <CardActivityPanel />"],

  // Activity rows need slightly tighter padding so panel isn't oversized.
  [
    "paddingVertical: 11,\n        borderBottomWidth:",
    "paddingVertical: 10,\n        borderBottomWidth:",
  ],
];

for (const [from, to] of replacements) {
  if (!source.includes(from)) {
    console.warn(`Pattern not found, skipping: ${from}`);
    continue;
  }
  source = source.replace(from, to);
}

if (!source.includes("const activeCardHeight = 224")) {
  throw new Error("Failed to reduce active card height.");
}

if (!source.includes("paddingBottom: 18")) {
  throw new Error("Failed to add active-view bottom breathing room.");
}

if (!source.includes("<View style={{ height: 4 }} />")) {
  throw new Error("Failed to add CTA-to-activity spacer.");
}

fs.writeFileSync(filePath, source);
console.log("Patched Cards active view pixel rhythm.");
