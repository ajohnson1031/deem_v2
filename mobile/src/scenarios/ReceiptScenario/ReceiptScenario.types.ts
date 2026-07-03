import type { ReceiptModel } from "@/src/screens/receipt";

export type ReceiptScenarioProps = {
  model: ReceiptModel;

  onRefresh: () => void;
  onHome: () => void;
  onBackToStatus: () => void;
  onStartAnother: () => void;
  onShareReceipt: () => void;
};
