import type { CardInventoryItem, CardsActionKey, CardsModel } from "@/src/screens/cards";

export type CardsScenarioProps = {
  model: CardsModel;

  onAction: (action: CardsActionKey, card?: CardInventoryItem) => void;
  onRefresh: () => void;
};
