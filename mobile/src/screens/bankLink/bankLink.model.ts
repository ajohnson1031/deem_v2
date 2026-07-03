import { getBankResumeContext, getBankResumeCopy } from "@/src/features/conversions";

export type BankLinkBannerTone = "success" | "warning" | "error" | "info";

export type BankLinkBanner = {
  title: string;
  message: string;
  tone: BankLinkBannerTone;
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
  linkTokenLabel: string;
  linkTokenValue: string;
  loadingLabel: string;
  buttonLabel: string;
  cancelLabel: string;
  whatHappensNextTitle: string;
  whatHappensNext: string;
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
    linkTokenLabel: "Link token",
    linkTokenValue: linkToken ?? "(none)",
    loadingLabel: "Requesting link token…",
    buttonLabel: loadingComplete ? "Linking bank…" : copy.buttonLabel,
    cancelLabel: "Cancel",
    whatHappensNextTitle: "What happens next",
    whatHappensNext: copy.whatHappensNext,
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
