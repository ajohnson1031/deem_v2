import type { QuoteConfirmModel } from "@/src/screens/quoteConfirm";

export type QuoteConfirmScenarioProps = {
  model: QuoteConfirmModel;

  onChangeAmount: (value: string) => void;
  onConfirm: () => void;
  onBack: () => void;
};
