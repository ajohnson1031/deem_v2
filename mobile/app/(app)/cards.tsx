import { useRouter } from "expo-router";
import { useMemo } from "react";
import { View } from "react-native";

import { APP_ROUTES } from "@/src/navigation";
import { CardsScenario } from "@/src/scenarios";
import { createCardsModel } from "@/src/screens/cards";

export default function CardsScreen() {
  const router = useRouter();

  const model = useMemo(() => createCardsModel(), []);

  return (
    <View style={{ flex: 1 }}>
      <CardsScenario
        model={model}
        onAddCard={() => router.push(APP_ROUTES.addCard)}
        onOpenActivity={() => router.push(APP_ROUTES.activity)}
      />
    </View>
  );
}
