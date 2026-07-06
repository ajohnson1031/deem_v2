import type { CardsModel } from "@/src/screens/cards";

export type CardsScenarioProps = {
  model: CardsModel;

  onAddCard: () => void;
  onOpenActivity: () => void;
};
