import type { ConversionDetailModel } from "@/src/screens/conversionDetail";

export type ConversionDetailScenarioProps = {
  model: ConversionDetailModel;

  onRefresh: () => void;
  onGoHome: () => void;
  onStartAnother: () => void;
  onLinkBank: () => void;
  onViewReceipt: () => void;
  onContactSupport: () => void;
};
