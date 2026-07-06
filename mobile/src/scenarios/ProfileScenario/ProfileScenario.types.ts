import type { ProfileActionKey, ProfileModel } from "@/src/screens/profile";

export type ProfileScenarioProps = {
  model: ProfileModel;

  onAction: (action: ProfileActionKey) => void;
};
