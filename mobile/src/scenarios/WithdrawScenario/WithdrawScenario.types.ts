import type { WithdrawModel, WithdrawShortcutKey } from "@/src/screens/withdraw";

export type WithdrawScenarioProps = {
  model: WithdrawModel;

  onChangeAmount: (value: string) => void;
  onSelectShortcut: (shortcut: WithdrawShortcutKey) => void;
  onReview: () => void;
  onBack: () => void;
};
