import type { WalletActionKey, WalletModel } from "@/src/screens/wallet";

export type WalletScenarioProps = {
  model: WalletModel;

  onAction: (action: WalletActionKey) => void;
  onAddCard: () => void;
  onSelectAccount: (accountId: string) => void;
};
