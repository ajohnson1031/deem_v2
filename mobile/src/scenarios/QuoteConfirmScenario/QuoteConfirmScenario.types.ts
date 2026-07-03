import type { QuoteConfirmModel } from "@/src/screens/quoteConfirm";

export type QuoteConfirmScenarioProps = {
  model: QuoteConfirmModel;

  quoteSummary?: React.ReactNode;

  onChangeAmount: (value: string) => void;
  onGetQuote: () => void;
  onConfirm: () => void;
  onBack: () => void;
  onLinkBank: () => void;
  onSelectBank: (bankId: string) => void;
  onContinueWithoutBank: () => void;
};
