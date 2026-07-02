import { describe, expect, it } from "vitest";

import { CardList, Inline, Screen, ScrollPage, Section, Stack } from "../layouts";

describe("layout primitive exports", () => {
  it("exports layout primitives", () => {
    expect(Screen).toBeTypeOf("function");
    expect(ScrollPage).toBeTypeOf("function");
    expect(Stack).toBeTypeOf("function");
    expect(Inline).toBeTypeOf("function");
    expect(Section).toBeTypeOf("function");
    expect(CardList).toBeTypeOf("function");
  });
});
