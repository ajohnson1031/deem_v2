const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(process.cwd(), "mobile/src/scenarios/CardsScenario/CardsScenario.tsx");
let source = fs.readFileSync(filePath, "utf8");

const loosePattern =
  /<CardsLandingStack\s+cards=\{model\.inventory\}\s+selectedCard=\{selectedCard\}\s+onSelectCard=\{\(card\) => \{\s*configureCardsLandingTransition\(\);\s*setSelectedCardId\(card\.id\);\s*\}\}\s+\/>/m;

const replacement = `<CardsLandingStack
              cards={model.inventory}
              selectedCard={selectedCard}
              onSelectCard={(card) => {
                configureCardsLandingTransition();

                if (card.id === selectedCard.id) {
                  openActiveView(card);
                  return;
                }

                setSelectedCardId(card.id);
              }}
            />`;

if (!loosePattern.test(source)) {
  throw new Error(
    "Expected CardsLandingStack onSelectCard block not found. Apply after 9B6.10.8.4.",
  );
}

source = source.replace(loosePattern, replacement);

if (!source.includes("if (card.id === selectedCard.id)")) {
  throw new Error("Failed to add dominant-card active-view semantics.");
}

fs.writeFileSync(filePath, source);
console.log("Patched Cards landing interaction semantics.");
