import { useRouter } from "expo-router";
import { useMemo, useState } from "react";

import { ScrollableScreen } from "@/src/layout";
import { APP_ROUTES } from "@/src/navigation";
import { CardsScenario } from "@/src/scenarios";
import { createCardsModel, type CardInventoryItem, type CardsActionKey } from "@/src/screens/cards";

export default function CardsScreen() {
  const router = useRouter();

  const [refreshing, setRefreshing] = useState(false);

  const model = useMemo(
    () =>
      createCardsModel({
        refreshing,
      }),
    [refreshing],
  );

  async function onRefresh() {
    setRefreshing(true);

    try {
      await Promise.resolve();
    } finally {
      setRefreshing(false);
    }
  }

  function onAction(action: CardsActionKey, card?: CardInventoryItem) {
    if (action === "addCard") {
      router.push(APP_ROUTES.addCard);
      return;
    }

    if (action === "convertCard" && card?.canConvert) {
      router.push(APP_ROUTES.addCard);
    }
  }

  return (
    <ScrollableScreen>
      <CardsScenario model={model} onAction={onAction} onRefresh={onRefresh} />
    </ScrollableScreen>
  );
}
