import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";

import type { FeeBreakdownRow, FeeBreakdownTotal, GiftCardNetwork } from "@/src/design";

export type QuoteScenarioStatus = "ready" | "loading" | "error" | "expired" | "kycRequired";

export type QuoteScenarioGiftCard = {
  brand: string;
  last4?: string;
  balanceLabel?: string;
  network?: GiftCardNetwork;
  statusLabel?: string;
};

export type QuoteScenarioSummaryItem = {
  label: string;
  value: string;
  helperText?: string;
};

export type QuoteScenarioProps = {
  status?: QuoteScenarioStatus;

  title?: string;
  description?: string;
  eyebrow?: string;

  giftCard: QuoteScenarioGiftCard;
  feeRows: FeeBreakdownRow[];
  feeTotal: FeeBreakdownTotal;

  summaryItems?: QuoteScenarioSummaryItem[];

  confirmLabel?: string;
  refreshQuoteLabel?: string;
  cancelLabel?: string;
  startKycLabel?: string;

  loadingTitle?: string;
  loadingDescription?: string;

  errorTitle?: string;
  errorDescription?: string;

  expiredTitle?: string;
  expiredDescription?: string;

  kycTitle?: string;
  kycDescription?: string;
  kycHelperText?: string;

  footer?: ReactNode;

  onConfirm?: () => void;
  onRefreshQuote?: () => void;
  onCancel?: () => void;
  onStartKyc?: () => void;

  style?: StyleProp<ViewStyle>;
};
