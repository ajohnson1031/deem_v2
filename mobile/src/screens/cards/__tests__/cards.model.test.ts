import { describe, expect, it } from "vitest";

import { createCardsModel } from "../cards.model";

describe("createCardsModel", () => {
  it("creates the SSOT cards inventory contract", () => {
    const model = createCardsModel();

    expect(model.title).toBe("My Cards");
    expect(model.headerActionLabel).toBe("Add card");
    expect(model.convertLabel).toBe("Convert");
    expect(model.inventory.map((card) => card.brand)).toEqual([
      "Visa",
      "Amazon",
      "Target",
      "Best Buy",
    ]);
    expect(model.inventory.map((card) => card.networkLabel)).toEqual([
      "Visa Gift Card",
      "Amazon Gift Card",
      "Target Gift Card",
      "Best Buy Gift Card",
    ]);
    expect(model.inventory.map((card) => card.balanceLabel)).toEqual([
      "$125.00",
      "$41.00",
      "$25.00",
      "$0.00",
    ]);
    expect(
      model.inventory.slice(0, 3).every((card) => card.statusLabel === "Ready to convert"),
    ).toBe(true);
    expect(model.inventory.slice(0, 3).every((card) => card.convertActionLabel === "Convert")).toBe(
      true,
    );
    expect(model.inventory.slice(0, 3).every((card) => card.convertActionDisabled === false)).toBe(
      true,
    );
    expect(
      model.inventory.find((card) => card.networkLabel === "Best Buy Gift Card")?.statusLabel,
    ).toBe("Expired");
    expect(
      model.inventory.find((card) => card.networkLabel === "Best Buy Gift Card")?.statusHelper,
    ).toBe("This card can’t be converted.");
    expect(
      model.inventory.find((card) => card.networkLabel === "Best Buy Gift Card")?.canConvert,
    ).toBe(false);
    expect(
      model.inventory.find((card) => card.networkLabel === "Best Buy Gift Card")
        ?.convertActionLabel,
    ).toBeUndefined();
  });

  it("uses per-card updating labels while refreshing", () => {
    const model = createCardsModel({
      refreshing: true,
      error: "Unable to refresh cards.",
    });

    expect(model.title).toBe("My Cards");
    expect(model.convertLabel).toBe("Updating...");
    expect(model.state.error).toBe("Unable to refresh cards.");
    expect(model.state.hasCards).toBe(true);
    expect(
      model.inventory.slice(0, 3).every((card) => card.statusLabel === "Checking balance"),
    ).toBe(true);
    expect(
      model.inventory.slice(0, 3).every((card) => card.convertActionLabel === "Updating..."),
    ).toBe(true);
    expect(model.inventory.slice(0, 3).every((card) => card.convertActionDisabled === true)).toBe(
      true,
    );
    expect(model.inventory[3].statusLabel).toBe("Expired");
  });

  it("creates polished empty-state copy", () => {
    const model = createCardsModel({
      showEmpty: true,
    });

    expect(model.inventory).toEqual([]);
    expect(model.state.hasCards).toBe(false);
    expect(model.empty.title).toBe("No gift cards yet");
    expect(model.empty.description).toBe(
      "Add a Visa, Amazon, Target, or Best Buy gift card to start a conversion.",
    );
    expect(model.empty.actionLabel).toBe("Add Card");
  });
});
