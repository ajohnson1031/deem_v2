import { describe, expect, it } from "vitest";

import { createCreateProfileModel } from "../createProfile.model";

describe("createCreateProfileModel", () => {
  it("requires first and last name but not email", () => {
    const model = createCreateProfileModel({
      firstName: "Aaron",
      lastName: "Johnson",
      email: "",
      loading: false,
      error: null,
    });

    expect(model.actions.canContinue).toBe(true);
  });

  it("blocks continue when first or last name is missing", () => {
    expect(
      createCreateProfileModel({
        firstName: "",
        lastName: "Johnson",
        email: "",
        loading: false,
        error: null,
      }).actions.canContinue,
    ).toBe(false);

    expect(
      createCreateProfileModel({
        firstName: "Aaron",
        lastName: "",
        email: "",
        loading: false,
        error: null,
      }).actions.canContinue,
    ).toBe(false);
  });

  it("blocks continue when email is present but malformed", () => {
    const model = createCreateProfileModel({
      firstName: "Aaron",
      lastName: "Johnson",
      email: "not-an-email",
      loading: false,
      error: null,
    });

    expect(model.actions.canContinue).toBe(false);
  });

  it("allows continue with a well-formed optional email", () => {
    const model = createCreateProfileModel({
      firstName: "Aaron",
      lastName: "Johnson",
      email: "aaron@example.com",
      loading: false,
      error: null,
    });

    expect(model.actions.canContinue).toBe(true);
  });

  it("blocks continue while loading", () => {
    const model = createCreateProfileModel({
      firstName: "Aaron",
      lastName: "Johnson",
      email: "",
      loading: true,
      error: null,
    });

    expect(model.actions.canContinue).toBe(false);
    expect(model.actions.continueLabel).toBe("Saving…");
  });
});
