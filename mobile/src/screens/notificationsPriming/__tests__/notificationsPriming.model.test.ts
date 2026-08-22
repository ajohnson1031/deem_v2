import { describe, expect, it } from "vitest";

import { createNotificationsPrimingModel } from "../notificationsPriming.model";

describe("createNotificationsPrimingModel", () => {
  it("provides the priming copy and both actions", () => {
    const model = createNotificationsPrimingModel();

    expect(model.title).toBe("Stay in the loop");
    expect(model.enableLabel).toBe("Enable Notifications");
    expect(model.notNowLabel).toBe("Not Now");
  });
});
