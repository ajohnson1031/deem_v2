const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(process.cwd(), "mobile/src/scenarios/CardsScenario/CardsScenario.tsx");
let source = fs.readFileSync(filePath, "utf8");

const insertAfter = `const cardActivityGroups: CardActivityGroup[] = [
  {
    label: "Today",
    items: [
      { id: "balance-checked", title: "Balance checked", time: "9:12 AM", icon: "balance" },
      { id: "quote-generated", title: "Quote generated", time: "9:14 AM", icon: "quote" },
      {
        id: "conversion-completed",
        title: "Conversion completed",
        time: "9:16 AM",
        amount: "+102.4 XRP",
        tone: "positive",
        icon: "conversion",
      },
    ],
  },
  {
    label: "Yesterday",
    items: [
      {
        id: "withdrawal",
        title: "Withdrawal",
        time: "10:58 AM",
        amount: "-50.00 XRP",
        tone: "negative",
        icon: "withdrawal",
      },
    ],
  },
  {
    label: "Jul 6",
    items: [{ id: "card-added", title: "Card added", time: "8:42 AM", icon: "added" }],
  },
];`;

const dynamicHelper = `const cardActivityGroups: CardActivityGroup[] = [
  {
    label: "Today",
    items: [
      { id: "balance-checked", title: "Balance checked", time: "9:12 AM", icon: "balance" },
      { id: "quote-generated", title: "Quote generated", time: "9:14 AM", icon: "quote" },
      {
        id: "conversion-completed",
        title: "Conversion completed",
        time: "9:16 AM",
        amount: "+102.4 XRP",
        tone: "positive",
        icon: "conversion",
      },
    ],
  },
  {
    label: "Yesterday",
    items: [
      {
        id: "withdrawal",
        title: "Withdrawal",
        time: "10:58 AM",
        amount: "-50.00 XRP",
        tone: "negative",
        icon: "withdrawal",
      },
    ],
  },
  {
    label: "Jul 6",
    items: [{ id: "card-added", title: "Card added", time: "8:42 AM", icon: "added" }],
  },
];

const cardActivityAmountByBrand: Record<string, string> = {
  visa: "+102.4 XRP",
  amazon: "+41.2 XRP",
  target: "+31.6 XRP",
  "best-buy": "+27.8 XRP",
  generic: "+18.4 XRP",
};

function getSelectedCardActivityGroups(card: CardInventoryItem): CardActivityGroup[] {
  const artKind = getCardArtKind(card);
  const processorLabel = getMetadataProcessorLabel(card);
  const conversionAmount = cardActivityAmountByBrand[artKind] ?? cardActivityAmountByBrand.generic;

  return cardActivityGroups.map((group) => ({
    ...group,
    items: group.items.map((item) => {
      if (item.id === "balance-checked") {
        return {
          ...item,
          title: \`\${processorLabel} balance checked\`,
        };
      }

      if (item.id === "quote-generated") {
        return {
          ...item,
          title: \`\${processorLabel} quote generated\`,
        };
      }

      if (item.id === "conversion-completed") {
        return {
          ...item,
          title: \`\${processorLabel} conversion completed\`,
          amount: conversionAmount,
        };
      }

      if (item.id === "card-added") {
        return {
          ...item,
          title: \`\${card.networkLabel} added\`,
        };
      }

      return item;
    }),
  }));
}`;

if (!source.includes("function getSelectedCardActivityGroups(card: CardInventoryItem)")) {
  if (!source.includes(insertAfter)) {
    throw new Error("Expected cardActivityGroups block not found.");
  }
  source = source.replace(insertAfter, dynamicHelper);
}

source = source.replace(
  `function CardActivityPanel() {
  return (`,
  `function CardActivityPanel({ card }: { card: CardInventoryItem }) {
  const groups = getSelectedCardActivityGroups(card);

  return (`
);

source = source.replace(
  `{cardActivityGroups.map((group) => (`,
  `{groups.map((group) => (`
);

source = source.replaceAll("<CardActivityPanel />", "<CardActivityPanel card={card} />");

for (const required of [
  "function getSelectedCardActivityGroups(card: CardInventoryItem)",
  "const cardActivityAmountByBrand",
  "function CardActivityPanel({ card }: { card: CardInventoryItem })",
  "const groups = getSelectedCardActivityGroups(card);",
  "<CardActivityPanel card={card} />",
]) {
  if (!source.includes(required)) {
    throw new Error(`Required output missing: ${required}`);
  }
}

fs.writeFileSync(filePath, source);
console.log("Patched Cards active activity to follow selected card context.");
