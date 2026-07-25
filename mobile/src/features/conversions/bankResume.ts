import bankResumeCopy from "./bankResumeCopy.json";

export type BankResumeContext = "conversion" | "quote" | "default";

export type BankResumeParams = {
  conversionId?: string | null;
  returnToQuote?: string | null;
};

export type BankResumeCopy = {
  title: string;
  subtitle: string;
  whatHappensNext: string;
  buttonLabel: string;
  successTitle: string;
  successMessage: string;
  continueLabel: string;
};

const COPY = bankResumeCopy as Record<BankResumeContext, BankResumeCopy>;

export function getBankResumeContext(params: BankResumeParams): BankResumeContext {
  if (params.conversionId) return "conversion";
  if (params.returnToQuote === "1") return "quote";

  return "default";
}

export function getBankResumeCopy(params: BankResumeParams): BankResumeCopy {
  return COPY[getBankResumeContext(params)];
}

export function isBankResumeFlow(params: BankResumeParams) {
  return getBankResumeContext(params) === "conversion";
}
