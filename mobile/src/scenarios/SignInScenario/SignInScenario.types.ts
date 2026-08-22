import type { SignInModel } from "@/src/screens/signIn";

export type SignInScenarioProps = {
  model: SignInModel;
  onChangePhone: (value: string) => void;
  onChangeCode: (value: string) => void;
  onSubmit: () => void;
};
