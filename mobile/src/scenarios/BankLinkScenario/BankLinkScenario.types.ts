import type { BankLinkModel } from "@/src/screens/bankLink";

export type BankLinkScenarioProps = {
  model: BankLinkModel;

  onContinue: () => void;
  onSelectInstitution: (institutionKey: string) => void;
  onGoToWallet: () => void;
  onCancel: () => void;
};
