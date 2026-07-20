import { describe, expect, it } from "vitest";

import { createCardsModel } from "@/src/screens/cards";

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

  it("provides empty, populated, active, and expired state data", () => {
    const emptyModel = createCardsModel({ showEmpty: true });
    const populatedModel = createCardsModel();

    expect(emptyModel.inventory).toEqual([]);
    expect(emptyModel.empty.title).toBe("No Gift Cards in Wallet");

    expect(populatedModel.inventory.length).toBe(4);
    expect(populatedModel.inventory.some((card) => card.canConvert)).toBe(true);
    expect(populatedModel.inventory.some((card) => card.statusLabel === "Expired")).toBe(true);
  });
});
