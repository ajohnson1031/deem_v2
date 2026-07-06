import { describe, expect, it } from "vitest";

import { createCardsModel } from "../cards.model";

describe("createCardsModel", () => {
  it("creates the SSOT cards inventory contract", () => {
    const model = createCardsModel();

    expect(model.title).toBe("My Cards");
    expect(model.headerActionLabel).toBe("Add card");
    expect(model.convertLabel).toBe("Convert");
    expect(model.inventory.map((card) => card.networkLabel)).toEqual([
      "Visa Gift Card",
      "Amazon Gift Card",
      "Target Gift Card",
      "Best Buy Gift Card",
    ]);
    expect(model.inventory.map((card) => card.balanceLabel)).toEqual([
      "$82.50",
      "$41.00",
      "$25.00",
      "$0.00",
    ]);
    expect(
      model.inventory.find((card) => card.networkLabel === "Best Buy Gift Card")?.statusLabel,
    ).toBe("Expired");
    expect(
      model.inventory.find((card) => card.networkLabel === "Best Buy Gift Card")?.canConvert,
    ).toBe(false);
  });

  it("keeps refresh state in labels without changing the primary screen contract", () => {
    const model = createCardsModel({
      refreshing: true,
      error: "Unable to refresh cards.",
    });

    expect(model.title).toBe("My Cards");
    expect(model.convertLabel).toBe("Refreshing");
    expect(model.state.error).toBe("Unable to refresh cards.");
    expect(model.state.hasCards).toBe(true);
  });
});
