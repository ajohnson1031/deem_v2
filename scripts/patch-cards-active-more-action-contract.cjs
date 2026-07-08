const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(process.cwd(), "mobile/src/scenarios/CardsScenario/CardsScenario.tsx");
let source = fs.readFileSync(filePath, "utf8");

const current = `          <ActiveCardView
            card={selectedCard}
            onClose={closeActiveView}
            onMore={() => undefined}
            onConvert={() => onAction("convertCard", selectedCard)}
          />`;

const next = `          <ActiveCardView
            card={selectedCard}
            onClose={closeActiveView}
            onMore={() => onAction("cardActions", selectedCard)}
            onConvert={() => onAction("convertCard", selectedCard)}
          />`;

if (!source.includes(current)) {
  throw new Error("Expected ActiveCardView action block not found.");
}

source = source.replace(current, next);

if (!source.includes('onMore={() => onAction("cardActions", selectedCard)}')) {
  throw new Error("Failed to wire active card More action.");
}

if (source.includes("onMore={() => undefined}")) {
  throw new Error("No-op active card More action is still present.");
}

fs.writeFileSync(filePath, source);
console.log("Patched active card More action contract.");
