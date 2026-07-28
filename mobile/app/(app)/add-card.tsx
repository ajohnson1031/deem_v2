import { useRouter } from "expo-router";
import { useMemo, useState } from "react";

import { checkGiftCardBalance, createGiftCard } from "@/src/api";
import { getBalanceCentsFromResponse, normalizeLast4 } from "@/src/features/giftCards/addCard";
import { ScrollableScreen } from "@/src/layout";
import { getAppErrorCopy } from "@/src/lib/errors";
import { AddCardScenario } from "@/src/scenarios";
import {
  createAddCardModel,
  type AddCardDetectedCard,
  type AddCardScreenState,
  type AddCardType,
} from "@/src/screens/addCard";
import { useAuth } from "@/src/state/auth";

// There's no real camera/OCR in this app, so "scanning" simulates a scan by
// creating a gift card with a canned brand/last4 and treating a failure to
// create it as a scan failure — everything downstream (balance check) hits
// the real API.
const SCAN_BRAND = "Visa";
const SCAN_LAST4 = "4242";
const SCAN_TYPE: AddCardType = "OPEN_LOOP";

function duplicateGiftCardId(e: unknown): string | null {
  const err = e as { status?: number; payload?: { error?: string; giftCardId?: string } };

  if (err?.status === 409 && err.payload?.error === "GIFT_CARD_DUPLICATE") {
    return err.payload?.giftCardId ?? null;
  }

  return null;
}

export default function AddCardScreen() {
  const router = useRouter();
  const { token } = useAuth();

  const [screenState, setScreenState] = useState<AddCardScreenState>("scan");
  const [type, setType] = useState<AddCardType>("OPEN_LOOP");
  const [brand, setBrand] = useState("");
  const [last4, setLast4] = useState("");
  const [loading, setLoading] = useState(false);
  const [detectedCard, setDetectedCard] = useState<AddCardDetectedCard | null>(null);
  const [giftCardId, setGiftCardId] = useState<string | null>(null);
  const [balanceCents, setBalanceCents] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [linkedCardId, setLinkedCardId] = useState<string | null>(null);

  const model = useMemo(
    () =>
      createAddCardModel({
        screenState,
        type,
        brand,
        last4,
        loading,
        detectedCard,
        balanceCents,
        errorMessage,
      }),
    [balanceCents, brand, detectedCard, errorMessage, last4, loading, screenState, type],
  );

  async function checkBalance(id: string) {
    if (!token) return;

    try {
      setLoading(true);
      const balance = await checkGiftCardBalance({ token, giftCardId: id });
      const cents = getBalanceCentsFromResponse(balance);

      if (cents == null) {
        setErrorMessage("We couldn’t read a balance amount from the response.");
        setScreenState("balanceFailed");
        return;
      }

      setBalanceCents(cents);
      setScreenState("balanceReady");
    } catch (e: unknown) {
      const copy = getAppErrorCopy(e, "Unable to check balance");
      setErrorMessage(copy.message);
      setScreenState("balanceFailed");
    } finally {
      setLoading(false);
    }
  }

  async function onScanCard() {
    if (!token) return;

    setScreenState("scanning");
    setErrorMessage(null);

    try {
      setLoading(true);

      const created = await createGiftCard({
        token,
        body: { type: SCAN_TYPE, brand: SCAN_BRAND, last4: SCAN_LAST4 },
      });

      const id = created?.giftCard?.id;

      if (!id) {
        setErrorMessage("Gift card created but no id was returned.");
        setScreenState("scanFailed");
        return;
      }

      setGiftCardId(id);
      setType(SCAN_TYPE);
      setDetectedCard({ brand: SCAN_BRAND, last4: SCAN_LAST4 });
      setScreenState("detected");
    } catch (e: unknown) {
      const duplicateId = duplicateGiftCardId(e);

      if (duplicateId) {
        setDetectedCard({ brand: SCAN_BRAND, last4: SCAN_LAST4 });
        setLinkedCardId(duplicateId);
        setScreenState("alreadyLinked");
        return;
      }

      const copy = getAppErrorCopy(e, "Unable to scan card");
      setErrorMessage(copy.message);
      setScreenState("scanFailed");
    } finally {
      setLoading(false);
    }
  }

  function onCancelScan() {
    setLoading(false);
    setScreenState("scan");
  }

  async function onContinueFromDetected() {
    if (!giftCardId) return;
    await checkBalance(giftCardId);
  }

  async function onContinueFromManual() {
    if (!token || !model.validation.canSubmitManual) return;

    try {
      setLoading(true);

      const created = await createGiftCard({
        token,
        body: {
          type,
          brand: brand.trim(),
          last4: normalizeLast4(last4),
        },
      });

      const id = created?.giftCard?.id;

      if (!id) {
        setErrorMessage("Gift card created but no id was returned.");
        setScreenState("balanceFailed");
        return;
      }

      setGiftCardId(id);
      setDetectedCard({ brand: brand.trim(), last4: normalizeLast4(last4) });
      await checkBalance(id);
    } catch (e: unknown) {
      const duplicateId = duplicateGiftCardId(e);

      if (duplicateId) {
        setDetectedCard({ brand: brand.trim(), last4: normalizeLast4(last4) });
        setLinkedCardId(duplicateId);
        setScreenState("alreadyLinked");
        return;
      }

      const copy = getAppErrorCopy(e, "Unable to add card");
      setErrorMessage(copy.message);
      setScreenState("balanceFailed");
    } finally {
      setLoading(false);
    }
  }

  function onContinue() {
    if (screenState === "detected") {
      onContinueFromDetected();
      return;
    }

    if (screenState === "manual") {
      onContinueFromManual();
      return;
    }
  }

  function onRetry() {
    setErrorMessage(null);

    if (screenState === "scanFailed") {
      onScanCard();
      return;
    }

    if (screenState === "balanceFailed" && giftCardId) {
      checkBalance(giftCardId);
      return;
    }
  }

  function onEnterManually() {
    setErrorMessage(null);
    setScreenState("manual");
  }

  function onGoToQuote() {
    if (!giftCardId || balanceCents == null) return;

    router.replace({
      pathname: "/(app)/quote-confirm",
      params: {
        giftCardId,
        prefillCents: String(balanceCents),
      },
    });
  }

  function onViewLinkedCard() {
    if (!linkedCardId) return;

    router.replace({
      pathname: "/(app)/cards",
      params: { openCardId: linkedCardId },
    });
  }

  function onTryDifferentCard() {
    setErrorMessage(null);
    setLinkedCardId(null);
    setDetectedCard(null);
    setBrand("");
    setLast4("");
    setGiftCardId(null);
    setScreenState("scan");
  }

  return (
    <ScrollableScreen>
      <AddCardScenario
        model={model}
        onSelectType={setType}
        onChangeBrand={setBrand}
        onChangeLast4={setLast4}
        onScanCard={onScanCard}
        onEnterManually={onEnterManually}
        onCancelScan={onCancelScan}
        onContinue={onContinue}
        onRetry={onRetry}
        onGoToQuote={onGoToQuote}
        onBack={() => router.back()}
        onViewLinkedCard={onViewLinkedCard}
        onTryDifferentCard={onTryDifferentCard}
      />
    </ScrollableScreen>
  );
}
