import type { ConfirmConversionModel } from "@/src/screens/confirmConversion";

export type ConfirmConversionScenarioProps = {
  model: ConfirmConversionModel;

  onConfirm: () => void;
  onBack: () => void;
};
