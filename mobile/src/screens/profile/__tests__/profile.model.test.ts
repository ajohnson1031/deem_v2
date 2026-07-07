import { describe, expect, it } from "vitest";

import { createProfileModel } from "../profile.model";

describe("createProfileModel", () => {
  it("creates the SSOT profile rows and visible developer admin section", () => {
    const model = createProfileModel({
      userId: "aaron.johnson1031@gmail.com",
      kycStatus: "VERIFIED",
      isAuthenticated: true,
      signingOut: false,
    });

    expect(model.title).toBe("Profile");
    expect(model.identity.avatarLabel).toBe("AJ");
    expect(model.identity.displayName).toBe("Aaron Johnson");
    expect(model.identity.emailLabel).toBe("aaron.johnson1031@gmail.com");
    expect(model.identity.verificationLabel).toBe("Verified");
    expect(model.identity.verificationDescription).toBe(
      "Your identity is verified for conversions and payouts.",
    );

    expect(model.sections[0]?.rows.map((row) => row.label)).toEqual([
      "Settings",
      "Banks & Payouts",
      "Notifications",
      "Security",
      "Help Center",
      "About Deem",
    ]);

    expect(model.sections[0]?.rows.map((row) => row.helperLabel)).toEqual([
      "Personalize Deem",
      "Payout destinations",
      "Alerts",
      "Protected",
      "Support",
      "App info",
    ]);

    expect(model.sections[0]?.rows.map((row) => row.description)).toEqual([
      "Profile preferences, display options, and app defaults.",
      "Manage linked bank accounts and default payout routing.",
      "Choose alerts for conversions, payouts, and account security.",
      "Review sessions, devices, verification, and account protection.",
      "Find support resources, troubleshooting, and contact options.",
      "View version, legal, and product information.",
    ]);

    expect(model.sections[1]?.title).toBe("Developer");
    expect(model.sections[1]?.description).toBe("Secondary operational tools for this build.");
    expect(model.sections[1]?.rows.map((row) => row.label)).toEqual(["Admin Tools"]);
    expect(model.sections[1]?.rows[0]?.description).toBe(
      "Profile → Developer access for conversion search, event diagnostics, reconciliation, and system health.",
    );
    expect(model.sections[1]?.rows[0]?.helperLabel).toBe("Operations");
    expect(model.sections[1]?.rows[0]?.badgeLabel).toBe("Visible");
    expect(model.sections[1]?.rows[0]?.hidden).toBeUndefined();
    expect(model.footer.versionHint).toBe(
      "Admin Tools are visible from Profile → Developer. No hidden long-press access.",
    );
  });

  it("shows mock-safe identity fallback when user id is missing", () => {
    const model = createProfileModel({
      userId: null,
      kycStatus: "VERIFIED",
      isAuthenticated: true,
      signingOut: false,
    });

    expect(model.identity.avatarLabel).toBe("AJ");
    expect(model.identity.displayName).toBe("Aaron Johnson");
    expect(model.identity.emailLabel).toBe("aaron.johnson1031@gmail.com");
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
