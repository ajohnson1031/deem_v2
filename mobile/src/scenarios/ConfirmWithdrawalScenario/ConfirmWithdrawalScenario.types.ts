import type { ConfirmWithdrawalModel } from "@/src/screens/confirmWithdrawal";

export type ConfirmWithdrawalScenarioProps = {
  model: ConfirmWithdrawalModel;

  onConfirm: () => void;
  onBack: () => void;
};
