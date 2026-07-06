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
  if (!userId) return "A";

  const cleaned = userId.replace(/[^a-zA-Z0-9]/g, " ").trim();

  if (!cleaned) return "A";

  const parts = cleaned.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return cleaned.slice(0, 2).toUpperCase();
}

function getDisplayName(userId: string | null) {
  if (!userId) return "Deem account";

  return "Aaron Johnson";
}

function getEmailLabel(userId: string | null) {
  if (!userId) return "No email available";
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
  adminUnlocked = false,
  versionTapCount = 0,
}: ProfileModelInput): ProfileModel {
  const verification = getVerification(kycStatus);
  const remainingTaps = Math.max(0, 5 - versionTapCount);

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
        rows: [
          {
            key: "admin",
            label: "Admin Tools",
            description: adminUnlocked
              ? "Hidden access for conversion search and event logs."
              : "Unlock from the version row below.",
            hidden: !adminUnlocked,
          },
        ],
      },
    ],
    footer: {
      authLabel: isAuthenticated ? "Signed in" : "Signed out",
      signOutLabel: signingOut ? "Signing Out..." : "Sign Out",
      versionLabel: "Version 0.9.4",
      versionHint: adminUnlocked
        ? "Developer access unlocked."
        : remainingTaps > 0
          ? `Long press version ${remainingTaps} more time${remainingTaps === 1 ? "" : "s"} to access.`
          : "Developer access unlocked.",
    },
    signingOut,
  };
}
