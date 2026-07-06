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
  value?: string;
};

export type ProfileModelInput = {
  userId: string | null;
  kycStatus: ProfileKycStatus;
  isAuthenticated: boolean;
  signingOut?: boolean;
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
  accountStatus: {
    title: string;
    subtitle: string;
    rows: ProfileRow[];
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

function getDisplayName(userId: string | null) {
  if (!userId) return "Deem account";

  if (userId.includes("@")) {
    const local = userId.split("@")[0].replace(/[._-]/g, " ").trim();

    return local
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(" ");
  }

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
    accountStatus: {
      title: "Account Status",
      subtitle: verification.verificationDescription,
      rows: [
        {
          key: "security",
          label: "Verification",
          description: verification.verificationLabel,
          value: verification.verificationLabel,
        },
        {
          key: "banks",
          label: "Payout Account",
          description: "Chase Checking •••• 4321",
          value: "Linked",
        },
      ],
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
            label: "Bank Accounts",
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
          {
            key: "about",
            label: "About Deem",
            description: "Version, legal, and product information.",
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
