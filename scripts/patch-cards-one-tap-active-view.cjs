const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(process.cwd(), "mobile/src/scenarios/CardsScenario/CardsScenario.tsx");
let source = fs.readFileSync(filePath, "utf8");

const current = `            <CardsLandingStack
              cards={model.inventory}
              selectedCard={selectedCard}
              onSelectCard={(card) => {
                configureCardsLandingTransition();
                setSelectedCardId(card.id);
              }}
            />`;

const next = `            <CardsLandingStack
              cards={model.inventory}
              selectedCard={selectedCard}
              onSelectCard={(card) => {
                openActiveView(card);
              }}
            />`;

if (source.includes(current)) {
  source = source.replace(current, next);
} else {
  const startToken = "            <CardsLandingStack";
  const startIndex = source.indexOf(startToken);

  if (startIndex === -1) {
    throw new Error("CardsLandingStack call not found.");
  }

  const endToken = "            />";
  const endIndex = source.indexOf(endToken, startIndex);

  if (endIndex === -1) {
    throw new Error("CardsLandingStack closing token not found.");
  }

  const blockEnd = endIndex + endToken.length;
  const block = source.slice(startIndex, blockEnd);

  if (!block.includes("cards={model.inventory}") || !block.includes("onSelectCard={(card) => {")) {
    throw new Error(
      "Located CardsLandingStack block does not look like the landing interaction block.",
    );
  }

  source = source.slice(0, startIndex) + next + source.slice(blockEnd);
}

if (
  !source.includes(
    "onSelectCard={(card) => {\n                openActiveView(card);\n              }}",
  )
) {
  throw new Error("Failed to set one-tap active view semantics.");
}

if (
  source.includes(
    "onSelectCard={(card) => {\n                configureCardsLandingTransition();\n                setSelectedCardId(card.id);\n              }}",
  )
) {
  throw new Error("Old focus-only card tap semantics still present.");
}

if (source.includes("if (card.id === selectedCard.id)")) {
  throw new Error("Two-step dominant-card branch is still present.");
}

fs.writeFileSync(filePath, source);
console.log("Patched Cards landing to open active view from any card tap.");
