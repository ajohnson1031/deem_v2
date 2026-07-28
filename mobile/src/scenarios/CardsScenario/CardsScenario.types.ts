import type { CardInventoryItem, CardsActionKey, CardsModel } from "@/src/screens/cards";

export type CardsScenarioProps = {
  model: CardsModel;

  // Auto-opens this card's detail view once it's present in model.inventory
  // — used for deep-linking here from elsewhere (e.g. Add Card's "already
  // linked" state) rather than landing on the plain list.
  initialOpenCardId?: string | null;

  onAction: (action: CardsActionKey, card?: CardInventoryItem) => void;
  onRefresh: () => void;
};
