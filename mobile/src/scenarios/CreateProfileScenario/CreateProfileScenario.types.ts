import type { CreateProfileModel } from "@/src/screens/createProfile";

export type CreateProfileScenarioProps = {
  model: CreateProfileModel;
  onChangeFirstName: (value: string) => void;
  onChangeLastName: (value: string) => void;
  onChangeEmail: (value: string) => void;
  onContinue: () => void;
};
