import type { WelcomeModel } from "@/src/screens/welcome";

export type WelcomeScenarioProps = {
  model: WelcomeModel;
  onChangeIndex: (index: number) => void;
  onNext: () => void;
  onSkip: () => void;
};
