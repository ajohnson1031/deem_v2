export type ProfileKycStatus = "NOT_STARTED" | "PENDING" | "VERIFIED" | "REJECTED" | null;

export type ProfileActionKey = "openWallet" | "openActivity" | "openCards" | "signOut";

export type ProfileAction = {
  key: ProfileActionKey;
  label: string;
  description: string;
  tone: "primary" | "secondary" | "danger";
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
    initials: string;
    displayName: string;
    userIdLabel: string;
    authLabel: string;
  };
  kyc: {
    label: string;
    value: string;
    description: string;
    tone: "neutral" | "good" | "warn" | "bad";
  };
  sections: {
    label: string;
    value: string;
    description: string;
  }[];
  actions: ProfileAction[];
  signingOut: boolean;
};

function getInitials(userId: string | null) {
  if (!userId) return "D";

  const cleaned = userId.replace(/[^a-zA-Z0-9]/g, " ").trim();

  if (!cleaned) return "D";

  const parts = cleaned.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return cleaned.slice(0, 2).toUpperCase();
}

function getKycCopy(kycStatus: ProfileKycStatus): ProfileModel["kyc"] {
  if (kycStatus === "VERIFIED") {
    return {
      label: "KYC status",
      value: "Verified",
      description: "Your account is verified for higher-value conversion flows.",
      tone: "good",
    };
  }

  if (kycStatus === "PENDING") {
    return {
      label: "KYC status",
      value: "Pending",
      description: "Verification is in progress. Some limits may still apply.",
      tone: "warn",
    };
  }

  if (kycStatus === "REJECTED") {
    return {
      label: "KYC status",
      value: "Action needed",
      description: "Verification needs attention before higher-value conversions can continue.",
      tone: "bad",
    };
  }

  return {
    label: "KYC status",
    value: "Not started",
    description: "Verification may be required for larger conversion amounts.",
    tone: "neutral",
  };
}

export function createProfileModel({
  userId,
  kycStatus,
  isAuthenticated,
  signingOut = false,
}: ProfileModelInput): ProfileModel {
  const displayName = userId ? "Deem account" : "Guest profile";

  return {
    title: "Profile",
    subtitle: "Review account status, verification state, and app shortcuts.",
    identity: {
      initials: getInitials(userId),
      displayName,
      userIdLabel: userId ?? "No user ID available",
      authLabel: isAuthenticated ? "Signed in" : "Signed out",
    },
    kyc: getKycCopy(kycStatus),
    sections: [
      {
        label: "Account",
        value: isAuthenticated ? "Active" : "Inactive",
        description: "Authentication state for this app session.",
      },
      {
        label: "Security",
        value: "Secure storage",
        description: "Session credentials are persisted with Expo SecureStore.",
      },
      {
        label: "Product mode",
        value: "Custodial",
        description: "Current wallet and conversion flows are custodial placeholders.",
      },
    ],
    actions: [
      {
        key: "openWallet",
        label: "Open Wallet",
        description: "Review XRP balance and custodial wallet status.",
        tone: "secondary",
      },
      {
        key: "openActivity",
        label: "View Activity",
        description: "Track conversions, payouts, and required actions.",
        tone: "secondary",
      },
      {
        key: "openCards",
        label: "Manage Cards",
        description: "Add cards or review the current card flow.",
        tone: "secondary",
      },
      {
        key: "signOut",
        label: signingOut ? "Signing Out..." : "Sign Out",
        description: "Clear the local session and return to auth.",
        tone: "danger",
      },
    ],
    signingOut,
  };
}
