import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert } from "react-native";

import { checkGiftCardBalance, createGiftCard } from "@/src/api";
import { getBalanceCentsFromResponse, normalizeLast4 } from "@/src/features/giftCards/addCard";
import { ScrollableScreen } from "@/src/layout";
import { getAppErrorCopy } from "@/src/lib/errors";
import { AddCardScenario } from "@/src/scenarios";
import {
  createAddCardModel,
  type AddCardEntryMode,
  type AddCardStage,
  type AddCardType,
} from "@/src/screens/addCard";
import { useAuth } from "@/src/state/auth";

export default function AddCardScreen() {
  const router = useRouter();
  const { token } = useAuth();

  const [entryMode, setEntryMode] = useState<AddCardEntryMode>("scan");
  const [type, setType] = useState<AddCardType>("OPEN_LOOP");
  const [brand, setBrand] = useState("Visa");
  const [last4, setLast4] = useState("1234");

  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState<AddCardStage>("idle");

  const model = useMemo(
    () =>
      createAddCardModel({
        type,
        brand,
        last4,
        loading,
        stage,
        entryMode,
      }),
    [brand, entryMode, last4, loading, stage, type],
  );

  async function onCreateAndCheck() {
    if (!token) return;

    if (!model.validation.hasBrand) {
      Alert.alert("Missing brand", "Enter a gift card brand, for example Visa.");
      return;
    }

    if (!model.validation.hasValidLast4) {
      Alert.alert("Invalid last 4", "Please enter exactly 4 digits.");
      return;
    }

    try {
      setLoading(true);
      setStage("creating");

      const created = await createGiftCard({
        token,
        body: {
          type,
          brand: brand.trim(),
          last4: normalizeLast4(last4),
        },
      });

      const giftCardId = created?.giftCard?.id;

      if (!giftCardId) {
        Alert.alert("Error", "Gift card created but no id was returned.");
        return;
      }

      setStage("checking");

      const balance = await checkGiftCardBalance({
        token,
        giftCardId,
      });

      const balanceCents = getBalanceCentsFromResponse(balance);

      if (balanceCents == null) {
        Alert.alert("Balance unavailable", "We couldn’t read a balance amount from the response.");
        return;
      }

      router.replace({
        pathname: "/(app)/quote-confirm",
        params: {
          giftCardId,
          prefillCents: String(balanceCents),
        },
      });
    } catch (e: any) {
      const copy = getAppErrorCopy(e, "Unable to add card");
      Alert.alert(copy.title, copy.message);
    } finally {
      setStage("idle");
      setLoading(false);
    }
  }

  return (
    <ScrollableScreen>
      <AddCardScenario
        model={model}
        onSelectEntryMode={setEntryMode}
        onSelectType={setType}
        onChangeBrand={setBrand}
        onChangeLast4={setLast4}
        onSubmit={onCreateAndCheck}
        onBack={() => router.back()}
      />
    </ScrollableScreen>
  );
}
