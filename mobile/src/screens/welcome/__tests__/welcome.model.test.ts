import { describe, expect, it } from "vitest";

import { createWelcomeModel } from "../welcome.model";

describe("createWelcomeModel", () => {
  it("exposes the 3 welcome pages in order", () => {
    const model = createWelcomeModel({ activeIndex: 0 });

    expect(model.pages.map((page) => page.key)).toEqual(["cards", "convert", "cashout"]);
    expect(model.pages[0].title).toBe("Turn gift cards into cash");
  });

  it("shows Next on every page except the last", () => {
    expect(createWelcomeModel({ activeIndex: 0 }).nextLabel).toBe("Next");
    expect(createWelcomeModel({ activeIndex: 1 }).nextLabel).toBe("Next");
    expect(createWelcomeModel({ activeIndex: 0 }).isLastPage).toBe(false);
  });

  it("shows Get Started on the last page", () => {
    const model = createWelcomeModel({ activeIndex: 2 });

    expect(model.nextLabel).toBe("Get Started");
    expect(model.isLastPage).toBe(true);
  });

  it("clamps an out-of-range index into bounds", () => {
    expect(createWelcomeModel({ activeIndex: -1 }).activeIndex).toBe(0);
    expect(createWelcomeModel({ activeIndex: 99 }).activeIndex).toBe(2);
  });
});
