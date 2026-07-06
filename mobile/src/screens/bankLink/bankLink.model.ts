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
  banners: BankLinkBanner[];
  actions: {
    canComplete: boolean;
    canCancel: boolean;
  };
  state: {
    loadingStart: boolean;
    loadingComplete: boolean;
    completed: boolean;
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
      message: "Link a bank account to resume the payout flow.",
      tone: "warning",
    });
  }

  return {
    title: "Link Bank",
    subtitle: copy.subtitle,
    context,
    hero: createHeroCopy(context),
    provider: {
      title: "Connect securely",
      description:
        "Deem uses a secure bank-link partner to connect payout accounts without storing your banking password.",
      loadingLabel: "Preparing secure link…",
      buttonLabel: loadingComplete ? "Linking bank…" : copy.buttonLabel,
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
    banners,
    actions: {
      canComplete: !loadingStart && !loadingComplete && !completed && Boolean(linkToken),
      canCancel: !loadingComplete && !completed,
    },
    state: {
      loadingStart,
      loadingComplete,
      completed,
      hasLinkToken: Boolean(linkToken),
    },
  };
}
