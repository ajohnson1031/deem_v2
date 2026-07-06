import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert } from "react-native";

import { ScrollableScreen } from "@/src/layout";
import { APP_ROUTES } from "@/src/navigation";
import { CardsScenario } from "@/src/scenarios";
import { createCardsModel, type CardsActionKey } from "@/src/screens/cards";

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

  function onAction(action: CardsActionKey) {
    if (action === "addCard" || action === "scan") {
      router.push(APP_ROUTES.addCard);
      return;
    }

    if (action === "activity") {
      router.push(APP_ROUTES.activity);
      return;
    }

    Alert.alert("Coming soon", "This card action will be connected in a later PR.");
  }

  return (
    <ScrollableScreen>
      <CardsScenario model={model} onAction={onAction} onRefresh={onRefresh} />
    </ScrollableScreen>
  );
}
