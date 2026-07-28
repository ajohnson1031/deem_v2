import type { AddCardModel, AddCardType } from "@/src/screens/addCard";

export type AddCardScenarioProps = {
  model: AddCardModel;

  onSelectType: (type: AddCardType) => void;
  onChangeBrand: (value: string) => void;
  onChangeLast4: (value: string) => void;

  onScanCard: () => void;
  onEnterManually: () => void;
  onCancelScan: () => void;
  onContinue: () => void;
  onRetry: () => void;
  onGoToQuote: () => void;
  onBack: () => void;
  onViewLinkedCard: () => void;
  onTryDifferentCard: () => void;
};
