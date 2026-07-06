export type ProfileKycStatus = "NOT_STARTED" | "PENDING" | "VERIFIED" | "REJECTED" | null;

export type ProfileActionKey =
  | "settings"
  | "banks"
  | "notifications"
  | "security"
  | "help"
  | "about"
  | "admin"
  | "signOut";

export type ProfileRow = {
  key: ProfileActionKey;
  label: string;
  description: string;
};

export type ProfileModelInput = {
  userId: string | null;
  kycStatus: ProfileKycStatus;
  isAuthenticated: boolean;
  signingOut?: boolean;
};

export type ProfileModel = {
  title: string;
  subtitle: string;
  identity: {
    avatarLabel: string;
    displayName: string;
    userIdLabel: string;
    verificationLabel: string;
    verificationTone: "neutral" | "good" | "warn" | "bad";
  };
  sections: {
    title?: string;
    rows: ProfileRow[];
  }[];
  footer: {
    authLabel: string;
    signOutLabel: string;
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

function getVerification(kycStatus: ProfileKycStatus): {
  verificationLabel: string;
  verificationTone: ProfileModel["identity"]["verificationTone"];
} {
  if (kycStatus === "VERIFIED") {
    return {
      verificationLabel: "Verified",
      verificationTone: "good",
    };
  }

  if (kycStatus === "PENDING") {
    return {
      verificationLabel: "Pending",
      verificationTone: "warn",
    };
  }

  if (kycStatus === "REJECTED") {
    return {
      verificationLabel: "Action needed",
      verificationTone: "bad",
    };
  }

  return {
    verificationLabel: "Not verified",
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
    subtitle: "Manage account settings, payout access, and developer tools.",
    identity: {
      avatarLabel: getAvatarLabel(userId),
      displayName: userId ? "Aaron Johnson" : "Deem account",
      userIdLabel: userId ?? "No user ID available",
      verificationLabel: verification.verificationLabel,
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
            description: "Hidden access for conversion search and event logs.",
          },
        ],
      },
    ],
    footer: {
      authLabel: isAuthenticated ? "Signed in" : "Signed out",
      signOutLabel: signingOut ? "Signing Out..." : "Sign Out",
    },
    signingOut,
  };
}
