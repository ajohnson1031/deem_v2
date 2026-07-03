import type { BankLinkModel } from "@/src/screens/bankLink";

export type BankLinkScenarioProps = {
  model: BankLinkModel;

  onComplete: () => void;
  onCancel: () => void;
};
