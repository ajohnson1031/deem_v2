import type { BankAccountDto } from "@/src/lib/contracts";
import type { WithdrawModel, WithdrawShortcutKey } from "@/src/screens/withdraw";

export type WithdrawScenarioProps = {
  model: WithdrawModel;
  bankAccounts: BankAccountDto[];

  onChangeAmount: (value: string) => void;
  onSelectShortcut: (shortcut: WithdrawShortcutKey) => void;
  onSelectBankAccount: (id: string) => void;
  onReview: () => void;
  onBack: () => void;
};
