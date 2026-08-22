import { describe, expect, it } from "vitest";

import { createSignInModel } from "../signIn.model";

describe("createSignInModel", () => {
  it("disables submit until both phone and code are entered", () => {
    expect(
      createSignInModel({ phone: "", code: "", loading: false, error: null }).actions.canSubmit,
    ).toBe(false);

    expect(
      createSignInModel({ phone: "5551234567", code: "", loading: false, error: null }).actions
        .canSubmit,
    ).toBe(false);

    expect(
      createSignInModel({ phone: "5551234567", code: "123456", loading: false, error: null })
        .actions.canSubmit,
    ).toBe(true);
  });

  it("disables submit and shows a busy label while loading", () => {
    const model = createSignInModel({
      phone: "5551234567",
      code: "123456",
      loading: true,
      error: null,
    });

    expect(model.actions.canSubmit).toBe(false);
    expect(model.actions.submitLabel).toBe("Signing in…");
  });

  it("preserves error state", () => {
    const model = createSignInModel({
      phone: "5551234567",
      code: "000000",
      loading: false,
      error: "Invalid code.",
    });

    expect(model.state.error).toBe("Invalid code.");
  });
});
