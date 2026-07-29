import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";

import { listGiftCards, removeGiftCard } from "@/src/api";
import { ScrollableScreen } from "@/src/layout";
import type { GiftCardDto } from "@/src/lib/contracts";
import { APP_ROUTES } from "@/src/navigation";
import { CardsScenario } from "@/src/scenarios";
import { createCardsModel, type CardInventoryItem, type CardsActionKey } from "@/src/screens/cards";
import { useAuth } from "@/src/state/auth";

export default function CardsScreen() {
  const router = useRouter();
  const { token } = useAuth();
  const params = useLocalSearchParams<{ openCardId?: string }>();

  const [giftCards, setGiftCards] = useState<GiftCardDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadCards = useCallback(async () => {
    if (!token) return;

    const response = await listGiftCards({ token });
    setGiftCards(response.giftCards ?? []);
    setLoadError(null);
  }, [token]);

  useEffect(() => {
    let mounted = true;

    async function run() {
      if (!token) return;

      setLoading(true);

      try {
        await loadCards();
      } catch (e: any) {
        if (!mounted) return;
        setGiftCards([]);
        setLoadError(e?.message ?? "Unable to load cards.");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    run();

    return () => {
      mounted = false;
    };
  }, [loadCards, token]);

  // Re-sync on focus so a card added/converted/removed elsewhere (Add Card,
  // Quote Confirm, a removal) shows up here without a manual pull-to-refresh.
  useFocusEffect(
    useCallback(() => {
      loadCards().catch(() => undefined);
    }, [loadCards]),
  );

  const model = useMemo(
    () =>
      createCardsModel({
        giftCards,
        loading,
        refreshing,
        error: loadError,
      }),
    [giftCards, loadError, loading, refreshing],
  );

  async function onRefresh() {
    setRefreshing(true);

    try {
      await loadCards();
    } catch (e: any) {
      setLoadError(e?.message ?? "Unable to refresh cards.");
    } finally {
      setRefreshing(false);
    }
  }

  async function onAction(action: CardsActionKey, card?: CardInventoryItem) {
    if (action === "addCard") {
      router.push(APP_ROUTES.addCard);
      return;
    }

    if (action === "convertCard" && card?.canConvert) {
      router.push({
        pathname: "/(app)/quote-confirm",
        params: {
          giftCardId: card.id,
          brand: card.brand,
          last4: card.last4,
          prefillCents: String(card.balanceCents),
          maxCents: String(card.balanceCents),
        },
      });
      return;
    }

    if (action === "removeCard" && card && token) {
      await removeGiftCard({ token, giftCardId: card.id });
      await loadCards();
    }
  }

  return (
    <ScrollableScreen>
      <CardsScenario
        model={model}
        initialOpenCardId={params.openCardId}
        onAction={onAction}
        onRefresh={onRefresh}
      />
    </ScrollableScreen>
  );
}
