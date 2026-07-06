import { describe, expect, it } from "vitest";

import { createProfileModel } from "../profile.model";

describe("createProfileModel", () => {
  it("creates the SSOT profile rows and developer admin section", () => {
    const model = createProfileModel({
      userId: "aaron.johnson1031@gmail.com",
      kycStatus: "VERIFIED",
      isAuthenticated: true,
      signingOut: false,
    });

    expect(model.title).toBe("Profile");
    expect(model.identity.displayName).toBe("Aaron Johnson");
    expect(model.identity.verificationLabel).toBe("Verified");

    expect(model.sections[0]?.rows.map((row) => row.label)).toEqual([
      "Settings",
      "Banks & Payouts",
      "Notifications",
      "Security",
      "Help Center",
      "About Deem",
    ]);

    expect(model.sections[1]?.title).toBe("Developer");
    expect(model.sections[1]?.rows.map((row) => row.label)).toEqual(["Admin Tools"]);
    expect(model.footer.versionHint).toBe(
      "Developer tools are available from the Profile Developer section.",
    );
  });

  it("shows non-verified KYC states", () => {
    const pending = createProfileModel({
      userId: "aaron",
      kycStatus: "PENDING",
      isAuthenticated: true,
      signingOut: false,
    });

    expect(pending.identity.verificationLabel).toBe("Pending");
    expect(pending.identity.verificationTone).toBe("warn");

    const rejected = createProfileModel({
      userId: "aaron",
      kycStatus: "REJECTED",
      isAuthenticated: true,
      signingOut: false,
    });

    expect(rejected.identity.verificationLabel).toBe("Action needed");
    expect(rejected.identity.verificationTone).toBe("bad");
  });
});
