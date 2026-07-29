import type { KycFieldKey, KycModel } from "@/src/screens/kyc";

export type KycScenarioProps = {
  model: KycModel;

  onGetStarted: () => void;
  onChangeField: (key: KycFieldKey, value: string) => void;
  onContinuePersonalInfo: () => void;
  onCaptureIdFront: () => void;
  onCaptureIdBack: () => void;
  onContinueIdPhoto: () => void;
  onSubmit: () => void;
  onRetakePhoto: () => void;
  onContactSupport: () => void;
  onContinueApproved: () => void;
  onBack: () => void;
  onCancel: () => void;
};
