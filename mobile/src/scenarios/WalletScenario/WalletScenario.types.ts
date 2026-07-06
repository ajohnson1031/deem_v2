import type { WalletModel } from "@/src/screens/wallet";

export type WalletScenarioProps = {
  model: WalletModel;

  onRefresh: () => void;
  onAddCard: () => void;
  onOpenActivity: () => void;
};
