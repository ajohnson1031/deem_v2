import { getBankResumeContext, getBankResumeCopy } from "@/src/features/conversions/bankResume";

export type BankLinkBannerTone = "success" | "warning" | "error" | "info";

export type BankLinkBanner = {
  title: string;
  message: string;
  tone: BankLinkBannerTone;
};

export type BankLinkFeature = {
  title: string;
  description: string;
};

export type BankLinkFlowStep = "consent" | "select" | "success";

export type BankLinkInstitution = {
  key: string;
  name: string;
  // Must stay paired with backend/src/modules/bank/routes.ts MOCK_INSTITUTIONS —
  // sending this provider/last4 pair back to /bank/link/complete makes the
  // user's tap actually pick the mock institution, instead of only cosmetically
  // decorating a value the backend rotation would have chosen anyway.
  last4: string;
};

export const BANK_LINK_INSTITUTIONS: BankLinkInstitution[] = [
  { key: "chase", name: "Chase", last4: "4321" },
  { key: "wells", name: "Wells Fargo", last4: "9876" },
  { key: "boa", name: "Bank of America", last4: "1111" },
  { key: "capitalOne", name: "Capital One", last4: "2468" },
];

export type BankLinkLinkedAccount = {
  provider: string;
  masked: string | null;
  isPrimary: boolean;
};

export type BankLinkModelInput = {
  conversionId?: string | null;
  returnToQuote?: string | null;
  linkToken?: string | null;
  step: BankLinkFlowStep;
  loadingStart: boolean;
  loadingComplete: boolean;
  linkedAccount?: BankLinkLinkedAccount | null;
};

export type BankLinkModel = {
  title: string;
  subtitle: string;
  context: "conversion" | "quote" | "default";
  step: BankLinkFlowStep;
  continueLabel: string;
  features: BankLinkFeature[];
  select: {
    title: string;
    description: string;
    loadingLabel: string;
    institutions: BankLinkInstitution[];
  };
  success: {
    title: string;
    subtitle: string;
    ctaLabel: string;
  };
  linkedAccount: BankLinkLinkedAccount | null;
  banners: BankLinkBanner[];
  actions: {
    canContinue: boolean;
    canSelect: boolean;
  };
  state: {
    loadingStart: boolean;
    loadingComplete: boolean;
    hasLinkToken: boolean;
  };
};

export function createBankLinkModel({
  conversionId,
  returnToQuote,
  linkToken,
  step,
  loadingStart,
  loadingComplete,
  linkedAccount,
}: BankLinkModelInput): BankLinkModel {
  const context = getBankResumeContext({
    conversionId,
    returnToQuote,
  });

  const copy = getBankResumeCopy({
    conversionId,
    returnToQuote,
  });

  const banners: BankLinkBanner[] = [];

  if (conversionId) {
    banners.push({
      title: "Payout paused",
      message: "Link a bank account to resume the payout flow.",
      tone: "warning",
    });
  }

  return {
    title: "Link Your Bank",
    subtitle: copy.subtitle,
    context,
    step,
    continueLabel: copy.buttonLabel,
    features: [
      {
        title: "Secure",
        description: "Bank-level encryption",
      },
      {
        title: "Private",
        description: "Read-only access",
      },
      {
        title: "Fast",
        description: "Takes less than a minute",
      },
    ],
    select: {
      title: "Select Bank",
      description: "Choose your bank to finish linking this account.",
      loadingLabel: "Linking your account…",
      institutions: BANK_LINK_INSTITUTIONS,
    },
    success: {
      title: copy.successTitle,
      subtitle: copy.successMessage,
      ctaLabel: copy.continueLabel,
    },
    linkedAccount: linkedAccount ?? null,
    banners,
    actions: {
      canContinue: !loadingStart && Boolean(linkToken),
      canSelect: !loadingComplete,
    },
    state: {
      loadingStart,
      loadingComplete,
      hasLinkToken: Boolean(linkToken),
    },
  };
}
