export type ProfileKycStatus = "NOT_STARTED" | "PENDING" | "VERIFIED" | "REJECTED" | null;

export type ProfileActionKey =
  | "settings"
  | "banks"
  | "notifications"
  | "security"
  | "help"
  | "about"
  | "admin"
  | "signOut"
  | "finishVerification";

export type ProfileRow = {
  key: ProfileActionKey;
  label: string;
};

export type ProfileSection = {
  title: string;
  rows: ProfileRow[];
};

export type ProfileModelInput = {
  userId: string | null;
  kycStatus: ProfileKycStatus;
  signingOut?: boolean;
};

export type ProfileModel = {
  title: string;
  identity: {
    avatarLabel: string;
    displayName: string;
    verificationLabel: string;
    verificationTone: "verified" | "pending";
    showFinishVerificationCta: boolean;
  };
  sections: ProfileSection[];
  footer: {
    signOutLabel: string;
    versionLabel: string;
  };
  signingOut: boolean;
};

function getAvatarLabel(userId: string | null) {
  if (!userId) return "AJ";

  const localPart = userId.includes("@") ? userId.split("@")[0] : userId;
  const cleaned = localPart
    .replace(/[._-]+/g, " ")
    .replace(/\d+/g, " ")
    .trim();

  if (!cleaned) return "AJ";

  const parts = cleaned.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  if (parts[0]?.length >= 2) return parts[0].slice(0, 2).toUpperCase();

  return "AJ";
}

function getDisplayName(userId: string | null) {
  if (!userId) return "Aaron Johnson";

  return "Aaron Johnson";
}

// The mock only ever designs two visual states — a green "Verified" pill and
// an amber "Verification Pending" one with a Finish Verification CTA — which
// matches how the rest of the app already gates on KYC (Withdraw's gate is a
// binary `!== "VERIFIED"` check, not a per-status treatment), so
// NOT_STARTED/PENDING/REJECTED all collapse into the same "pending" pill here.
function getVerification(kycStatus: ProfileKycStatus): {
  verificationLabel: string;
  verificationTone: ProfileModel["identity"]["verificationTone"];
  showFinishVerificationCta: boolean;
} {
  if (kycStatus === "VERIFIED") {
    return {
      verificationLabel: "Verified",
      verificationTone: "verified",
      showFinishVerificationCta: false,
    };
  }

  return {
    verificationLabel: "Verification Pending",
    verificationTone: "pending",
    showFinishVerificationCta: true,
  };
}

export function createProfileModel({
  userId,
  kycStatus,
  signingOut = false,
}: ProfileModelInput): ProfileModel {
  const verification = getVerification(kycStatus);

  return {
    title: "Profile",
    identity: {
      avatarLabel: getAvatarLabel(userId),
      displayName: getDisplayName(userId),
      verificationLabel: verification.verificationLabel,
      verificationTone: verification.verificationTone,
      showFinishVerificationCta: verification.showFinishVerificationCta,
    },
    sections: [
      {
        title: "Account",
        rows: [
          { key: "settings", label: "Settings" },
          { key: "banks", label: "Banks & Payouts" },
          { key: "notifications", label: "Notifications" },
          { key: "security", label: "Security" },
        ],
      },
      {
        title: "Support",
        rows: [
          { key: "help", label: "Help Center" },
          { key: "about", label: "About Deem" },
        ],
      },
      {
        title: "Developer",
        rows: [{ key: "admin", label: "Admin Tools" }],
      },
    ],
    footer: {
      signOutLabel: signingOut ? "Signing Out..." : "Sign Out",
      versionLabel: "Deem v1.0.0 (42)",
    },
    signingOut,
  };
}
