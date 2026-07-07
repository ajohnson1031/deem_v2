const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(process.cwd(), "mobile/src/scenarios/CardsScenario/CardsScenario.tsx");
let source = fs.readFileSync(filePath, "utf8");

const replacements = [
  ["const stackCardHeight = 270;", "const stackCardHeight = 228;"],
  ["const stackCardOverlap = 78;", "const stackCardOverlap = 60;"],

  // Visa card face: tighten vertical anchors after height reduction.
  ['top: 24,\n        }}\n        gap="xs"', 'top: 22,\n        }}\n        gap="xs"'],
  ["right: 26,\n          top: 28,", "right: 26,\n          top: 24,"],
  [
    'bottom: 38,\n          color: "#FFFFFF",\n          ...cardsType.cardLast4,',
    'bottom: 30,\n          color: "#FFFFFF",\n          ...cardsType.cardLast4,',
  ],
  ["right: 34,\n          bottom: 34,", "right: 34,\n          bottom: 30,"],

  // Brand layer cards: tighten anchors proportionally.
  [
    'left: 26,\n          top: 22,\n          color: "#FFFFFF",\n          ...cardsType.stackBrand,',
    'left: 26,\n          top: 18,\n          color: "#FFFFFF",\n          ...cardsType.stackBrand,',
  ],
  ["left: 68,\n          top: 58,", "left: 68,\n          top: 54,"],
  ["right: 68,\n          top: 48,", "right: 68,\n          top: 44,"],
  [
    'left: 26,\n          top: 24,\n          color: "#FFFFFF",\n          ...cardsType.stackBrand,',
    'left: 26,\n          top: 20,\n          color: "#FFFFFF",\n          ...cardsType.stackBrand,',
  ],
  ["right: 44,\n          top: 34,", "right: 44,\n          top: 28,"],
  ["right: 144,\n          top: 64,", "right: 144,\n          top: 58,"],
];

for (const [from, to] of replacements) {
  if (!source.includes(from)) {
    console.warn(`Pattern not found, skipping: ${from}`);
    continue;
  }
  source = source.replace(from, to);
}

if (
  source.includes("const stackCardHeight = 270;") ||
  source.includes("const stackCardOverlap = 78;")
) {
  throw new Error("Failed to update Cards landing stack sizing constants.");
}

if (source.includes('variant="display"')) {
  throw new Error('Unsupported Text variant="display" is still present in CardsScenario.tsx.');
}

fs.writeFileSync(filePath, source);
console.log("Patched CardsScenario stack height and overlap.");
