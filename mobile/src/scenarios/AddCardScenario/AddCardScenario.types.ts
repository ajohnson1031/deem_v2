import type { AddCardEntryMode, AddCardModel, AddCardType } from "@/src/screens/addCard";

export type AddCardScenarioProps = {
  model: AddCardModel;

  onSelectEntryMode: (mode: AddCardEntryMode) => void;
  onSelectType: (type: AddCardType) => void;
  onChangeBrand: (value: string) => void;
  onChangeLast4: (value: string) => void;
  onSubmit: () => void;
  onBack: () => void;
};
