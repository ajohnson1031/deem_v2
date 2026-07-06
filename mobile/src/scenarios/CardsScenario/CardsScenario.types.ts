import type { CardsActionKey, CardsModel } from "@/src/screens/cards";

export type CardsScenarioProps = {
  model: CardsModel;

  onAction: (action: CardsActionKey) => void;
  onRefresh: () => void;
};
