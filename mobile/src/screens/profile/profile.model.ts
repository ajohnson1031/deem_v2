export type ProfileKycStatus = "NOT_STARTED" | "PENDING" | "VERIFIED" | "REJECTED" | null;

export type ProfileActionKey =
  | "settings"
  | "banks"
  | "notifications"
  | "security"
  | "help"
  | "about"
  | "admin"
  | "version"
  | "signOut";

export type ProfileRow = {
  key: ProfileActionKey;
  label: string;
  description: string;
  value?: string;
  hidden?: boolean;
  badgeLabel?: string;
};

export type ProfileModelInput = {
  userId: string | null;
  kycStatus: ProfileKycStatus;
  isAuthenticated: boolean;
  signingOut?: boolean;
  adminUnlocked?: boolean;
  versionTapCount?: number;
};

export type ProfileModel = {
  title: string;
  identity: {
    avatarLabel: string;
    displayName: string;
    emailLabel: string;
    verificationLabel: string;
    verificationDescription: string;
    verificationTone: "neutral" | "good" | "warn" | "bad";
  };
  sections: {
    title?: string;
    description?: string;
    rows: ProfileRow[];
  }[];
  footer: {
    authLabel: string;
    signOutLabel: string;
    versionLabel: string;
    versionHint: string;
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

function getEmailLabel(userId: string | null) {
  if (!userId) return "aaron.johnson1031@gmail.com";
  if (userId.includes("@")) return userId;

  return `${userId}@deem.local`;
}

function getVerification(kycStatus: ProfileKycStatus): {
  verificationLabel: string;
  verificationDescription: string;
  verificationTone: ProfileModel["identity"]["verificationTone"];
} {
  if (kycStatus === "VERIFIED") {
    return {
      verificationLabel: "Verified",
      verificationDescription: "Your identity is verified for conversions and payouts.",
      verificationTone: "good",
    };
  }

  if (kycStatus === "PENDING") {
    return {
      verificationLabel: "Pending",
      verificationDescription: "Verification is being reviewed.",
      verificationTone: "warn",
    };
  }

  if (kycStatus === "REJECTED") {
    return {
      verificationLabel: "Action needed",
      verificationDescription: "Update verification details to continue.",
      verificationTone: "bad",
    };
  }

  return {
    verificationLabel: "Not verified",
    verificationDescription: "Complete verification to unlock larger conversions.",
    verificationTone: "neutral",
  };
}

export function createProfileModel({
  userId,
  kycStatus,
  isAuthenticated,
  signingOut = false,
}: ProfileModelInput): ProfileModel {
  const verification = getVerification(kycStatus);

  return {
    title: "Profile",
    identity: {
      avatarLabel: getAvatarLabel(userId),
      displayName: getDisplayName(userId),
      emailLabel: getEmailLabel(userId),
      verificationLabel: verification.verificationLabel,
      verificationDescription: verification.verificationDescription,
      verificationTone: verification.verificationTone,
    },
    sections: [
      {
        rows: [
          {
            key: "settings",
            label: "Settings",
            description: "Account preferences and app defaults.",
          },
          {
            key: "banks",
            label: "Banks & Payouts",
            description: "Linked accounts and payout preferences.",
          },
          {
            key: "notifications",
            label: "Notifications",
            description: "Conversion, payout, and security alerts.",
          },
          {
            key: "security",
            label: "Security",
            description: "Session, device, and verification controls.",
          },
          {
            key: "help",
            label: "Help Center",
            description: "Support resources and troubleshooting.",
          },
          {
            key: "about",
            label: "About Deem",
            description: "Version, legal, and product information.",
          },
        ],
      },
      {
        title: "Developer",
        description: "Secondary operational tools for this build.",
        rows: [
          {
            key: "admin",
            label: "Admin Tools",
            description:
              "Profile → Developer access for conversion search, event diagnostics, reconciliation, and system health.",
            badgeLabel: "Visible",
          },
        ],
      },
    ],
    footer: {
      authLabel: isAuthenticated ? "Signed in" : "Signed out",
      signOutLabel: signingOut ? "Signing Out..." : "Sign Out",
      versionLabel: "Version 0.9.4",
      versionHint: "Admin Tools are visible from Profile → Developer. No hidden long-press access.",
    },
    signingOut,
  };
}
