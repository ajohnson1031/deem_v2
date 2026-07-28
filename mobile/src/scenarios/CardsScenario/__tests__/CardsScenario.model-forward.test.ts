import { describe, expect, it } from "vitest";

import { createCardsModel } from "@/src/screens/cards";

const activeCard = { id: "gc_1", brand: "Visa", last4: "1234", balanceCents: 8250 };
const depletedCard = { id: "gc_2", brand: "Best Buy", last4: "3456", balanceCents: 0 };

describe("Cards model Figma 84:65 contract", () => {
  it("anchors Cards to the Figma intermediate-state node", () => {
    const model = createCardsModel();

    expect(model.figmaSsotNode).toBe("84:65");
    expect(model.figmaSsotName).toBe("Cards Screen Intermediate States");
  });

  it("uses Add Card and Convert Card as the only model actions", () => {
    expect(createCardsModel().headerActionLabel).toBe("Add card");
    expect(createCardsModel().convertLabel).toBe("Convert");
  });

  it("provides empty, populated, and fully-converted state data from real gift cards", () => {
    const emptyModel = createCardsModel({ giftCards: [] });
    const populatedModel = createCardsModel({ giftCards: [activeCard, depletedCard] });

    expect(emptyModel.inventory).toEqual([]);
    expect(emptyModel.empty.title).toBe("No Gift Cards in Wallet");

    expect(populatedModel.inventory.length).toBe(2);
    expect(populatedModel.inventory.some((card) => card.canConvert)).toBe(true);
    expect(populatedModel.inventory.some((card) => card.statusLabel === "Fully converted")).toBe(
      true,
    );
  });
});
