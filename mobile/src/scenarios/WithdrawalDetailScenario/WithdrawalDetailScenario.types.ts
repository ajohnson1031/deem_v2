import type { WithdrawalDetailModel } from "@/src/screens/withdrawalDetail";

export type WithdrawalDetailScenarioProps = {
  model: WithdrawalDetailModel;

  onGoToWallet: () => void;
  onTryAgain: () => void;
};
