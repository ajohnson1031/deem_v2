import { getBankResumeContext, getBankResumeCopy } from "@/src/features/conversions/bankResume";

export type BankLinkBannerTone = "success" | "warning" | "error" | "info";

export type BankLinkBanner = {
  title: string;
  message: string;
  tone: BankLinkBannerTone;
};

export type BankLinkStep = {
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
  hero: {
    title: string;
    value: string;
    helper: string;
  };
  provider: {
    title: string;
    description: string;
    loadingLabel: string;
    buttonLabel: string;
    cancelLabel: string;
  };
  assurances: {
    title: string;
    rows: BankLinkStep[];
  };
  next: {
    title: string;
    description: string;
  };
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
    canCancel: boolean;
  };
  state: {
    loadingStart: boolean;
    loadingComplete: boolean;
    hasLinkToken: boolean;
  };
};

function createHeroCopy(context: BankLinkModel["context"]) {
  if (context === "conversion") {
    return {
      title: "Payout destination",
      value: "Bank required",
      helper: "Link a bank to continue this payout.",
    };
  }

  if (context === "quote") {
    return {
      title: "Ready for payout",
      value: "Link before converting",
      helper: "Add a bank now so payout is ready after conversion.",
    };
  }

  return {
    title: "Secure payout setup",
    value: "Link Bank",
    helper: "Connect an account for future cashouts.",
  };
}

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
    title: "Link Bank",
    subtitle: copy.subtitle,
    context,
    step,
    hero: createHeroCopy(context),
    provider: {
      title: "Connect securely",
      description:
        "Deem uses a secure bank-link partner to connect payout accounts without storing your banking password.",
      loadingLabel: "Preparing secure link…",
      buttonLabel: copy.buttonLabel,
      cancelLabel: "Cancel",
    },
    assurances: {
      title: "Why it’s safe",
      rows: [
        {
          title: "Read-only connection",
          description:
            "Used to verify payout account details, not to move money without your action.",
        },
        {
          title: "Credentials stay private",
          description: "Bank login credentials stay with the secure provider.",
        },
        {
          title: "Fast payout setup",
          description:
            "Once linked, eligible conversions can continue without pausing for bank details.",
        },
      ],
    },
    next: {
      title: "What happens next",
      description: copy.whatHappensNext,
    },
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
      canCancel: !loadingComplete,
    },
    state: {
      loadingStart,
      loadingComplete,
      hasLinkToken: Boolean(linkToken),
    },
  };
}
