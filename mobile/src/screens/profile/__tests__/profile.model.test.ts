import { describe, expect, it } from "vitest";

import { createProfileModel } from "../profile.model";

describe("createProfileModel", () => {
  it("creates the SSOT profile rows and visible developer admin section", () => {
    const model = createProfileModel({
      userId: "aaron.johnson1031@gmail.com",
      kycStatus: "VERIFIED",
      signingOut: false,
    });

    expect(model.title).toBe("Profile");
    expect(model.identity.avatarLabel).toBe("AJ");
    expect(model.identity.displayName).toBe("Aaron Johnson");
    expect(model.identity.verificationLabel).toBe("Verified");
    expect(model.identity.verificationTone).toBe("verified");
    expect(model.identity.showFinishVerificationCta).toBe(false);

    expect(model.sections.map((section) => section.title)).toEqual([
      "Account",
      "Support",
      "Developer",
    ]);

    expect(model.sections[0]?.rows.map((row) => row.label)).toEqual([
      "Settings",
      "Banks & Payouts",
      "Notifications",
      "Security",
    ]);

    expect(model.sections[1]?.rows.map((row) => row.label)).toEqual(["Help Center", "About Deem"]);

    expect(model.sections[2]?.title).toBe("Developer");
    expect(model.sections[2]?.rows.map((row) => row.label)).toEqual(["Admin Tools"]);

    expect(model.footer.signOutLabel).toBe("Sign Out");
    expect(model.footer.versionLabel).toBe("Deem v1.0.0 (42)");
  });

  it("shows mock-safe identity fallback when user id is missing", () => {
    const model = createProfileModel({
      userId: null,
      kycStatus: "VERIFIED",
      signingOut: false,
    });

    expect(model.identity.avatarLabel).toBe("AJ");
    expect(model.identity.displayName).toBe("Aaron Johnson");
  });

  it("collapses every non-VERIFIED kycStatus into the pending pill with a Finish Verification CTA", () => {
    for (const kycStatus of ["NOT_STARTED", "PENDING", "REJECTED", null] as const) {
      const model = createProfileModel({
        userId: "aaron",
        kycStatus,
        signingOut: false,
      });

      expect(model.identity.verificationLabel).toBe("Verification Pending");
      expect(model.identity.verificationTone).toBe("pending");
      expect(model.identity.showFinishVerificationCta).toBe(true);
    }
  });

  it("shows a signing-out label while the sign-out request is in flight", () => {
    const model = createProfileModel({
      userId: "aaron",
      kycStatus: "VERIFIED",
      signingOut: true,
    });

    expect(model.footer.signOutLabel).toBe("Signing Out...");
    expect(model.signingOut).toBe(true);
  });
});
