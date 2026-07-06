import { getBankResumeContext, getBankResumeCopy } from "@/src/features/conversions";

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

export type BankLinkModelInput = {
  conversionId?: string | null;
  returnToQuote?: string | null;
  linkToken?: string | null;
  loadingStart: boolean;
  loadingComplete: boolean;
  completed: boolean;
};

export type BankLinkModel = {
  title: string;
  subtitle: string;
  context: "conversion" | "quote" | "default";
  hero: {
    title: string;
    value: string;
    helper: string;
  };
  provider: {
    title: string;
    description: string;
    linkTokenLabel: string;
    linkTokenValue: string;
    loadingLabel: string;
    buttonLabel: string;
    cancelLabel: string;
  };
  security: {
    title: string;
    rows: BankLinkStep[];
  };
  next: {
    title: string;
    description: string;
  };
  banners: BankLinkBanner[];
  actions: {
    canComplete: boolean;
    canCancel: boolean;
  };
  state: {
    loadingStart: boolean;
    loadingComplete: boolean;
    completed: boolean;
  };
};

function createHeroCopy(context: BankLinkModel["context"]) {
  if (context === "conversion") {
    return {
      title: "Payout destination",
      value: "Bank required",
      helper: "Your conversion is ready, but payout needs a linked bank account.",
    };
  }

  if (context === "quote") {
    return {
      title: "Add payout destination",
      value: "Link before quote",
      helper: "Add a bank now so payout is ready after conversion.",
    };
  }

  return {
    title: "Bank account",
    value: "Secure link",
    helper: "Connect a payout destination for future conversions.",
  };
}

export function createBankLinkModel({
  conversionId,
  returnToQuote,
  linkToken,
  loadingStart,
  loadingComplete,
  completed,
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

  if (completed) {
    banners.push({
      title: copy.successTitle,
      message: copy.successMessage,
      tone: "success",
    });
  }

  if (conversionId) {
    banners.push({
      title: "Payout paused",
      message:
        "Your conversion is ready to continue, but it needs a bank destination before we can send the payout.",
      tone: "warning",
    });
  }

  return {
    title: copy.title,
    subtitle: copy.subtitle,
    context,
    hero: createHeroCopy(context),
    provider: {
      title: "Secure bank provider",
      description:
        "This mock provider represents the hosted bank-link experience. In production, this will hand off to the selected bank-link partner.",
      linkTokenLabel: "Link token",
      linkTokenValue: linkToken ?? "(requesting token)",
      loadingLabel: "Requesting link token…",
      buttonLabel: loadingComplete ? "Linking bank…" : copy.buttonLabel,
      cancelLabel: "Cancel",
    },
    security: {
      title: "Security",
      rows: [
        {
          title: "Bank credentials stay with the provider",
          description:
            "Deem receives account metadata needed for payout, not online banking passwords.",
        },
        {
          title: "Used only for payout",
          description:
            "The linked account is used to resume or prepare the payout path for conversions.",
        },
        {
          title: "You stay in control",
          description: "You can cancel now and return to the previous step.",
        },
      ],
    },
    next: {
      title: "What happens next",
      description: copy.whatHappensNext,
    },
    banners,
    actions: {
      canComplete: !loadingStart && !loadingComplete && !completed && Boolean(linkToken),
      canCancel: !loadingComplete && !completed,
    },
    state: {
      loadingStart,
      loadingComplete,
      completed,
    },
  };
}
