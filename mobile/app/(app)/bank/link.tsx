import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Alert, View } from "react-native";

import { completeBankLink, createPayout, startBankLink } from "@/src/api";
import { ScrollableScreen } from "@/src/layout";
import { getAppErrorCopy } from "@/src/lib/errors";
import { BankLinkScenario } from "@/src/scenarios";
import {
  BANK_LINK_INSTITUTIONS,
  createBankLinkModel,
  type BankLinkFlowStep,
  type BankLinkLinkedAccount,
} from "@/src/screens/bankLink";
import { useAuth } from "@/src/state/auth";

export default function LinkBankScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    conversionId?: string;
    returnToQuote?: string;
    giftCardId?: string;
    amountCents?: string;
    returnToWithdraw?: string;
  }>();

  const { token } = useAuth();

  const [linkToken, setLinkToken] = useState<string | null>(null);
  const [loadingStart, setLoadingStart] = useState(false);
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [step, setStep] = useState<BankLinkFlowStep>("consent");
  const [linkedAccount, setLinkedAccount] = useState<BankLinkLinkedAccount | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      if (!token) return;

      setLoadingStart(true);

      try {
        const res = await startBankLink({ token });

        if (!cancelled) {
          setLinkToken(res.linkToken);
        }
      } catch (e: any) {
        if (!cancelled) {
          const copy = getAppErrorCopy(e, "Link start failed");
          Alert.alert(copy.title, copy.message);
        }
      } finally {
        if (!cancelled) {
          setLoadingStart(false);
        }
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [token]);

  const model = useMemo(
    () =>
      createBankLinkModel({
        conversionId: params.conversionId,
        returnToQuote: params.returnToQuote,
        linkToken,
        step,
        loadingStart,
        loadingComplete,
        linkedAccount,
      }),
    [
      linkToken,
      loadingComplete,
      loadingStart,
      linkedAccount,
      params.conversionId,
      params.returnToQuote,
      step,
    ],
  );

  function onContinue() {
    setStep("select");
  }

  async function onSelectInstitution(institutionKey: string) {
    if (!token) return;

    const institution = BANK_LINK_INSTITUTIONS.find((item) => item.key === institutionKey);

    setLoadingComplete(true);

    try {
      const res = await completeBankLink({
        token,
        body: institution ? { provider: institution.name, last4: institution.last4 } : undefined,
      });
      const bankAccount = res.bankAccount;

      if (params.conversionId) {
        await createPayout({
          token,
          body: {
            conversionId: params.conversionId,
            bankAccountId: bankAccount.id,
          },
        });
      }

      setLinkedAccount({
        provider: bankAccount.provider ?? institution?.name ?? "Linked account",
        masked: bankAccount.masked ?? null,
        isPrimary: Boolean(bankAccount.isPrimary),
      });
      setStep("success");
    } catch (e: any) {
      const copy = getAppErrorCopy(e, "Link failed");
      Alert.alert(copy.title, copy.message);
    } finally {
      setLoadingComplete(false);
    }
  }

  function onGoToWallet() {
    if (params.conversionId) {
      router.replace({
        pathname: "/(app)/conversions/[id]",
        params: {
          id: params.conversionId,
          bankLinked: "1",
        },
      });

      return;
    }

    if (params.returnToQuote === "1") {
      router.replace({
        pathname: "/(app)/quote-confirm",
        params: {
          giftCardId: params.giftCardId ?? "",
          prefillCents: params.amountCents ?? "",
          refreshBanks: "1",
          bankLinked: "1",
        },
      });

      return;
    }

    if (params.returnToWithdraw === "1") {
      router.replace({ pathname: "/(app)/withdraw", params: { bankLinked: "1" } });

      return;
    }

    router.back();
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollableScreen>
        <BankLinkScenario
          model={model}
          onContinue={onContinue}
          onSelectInstitution={onSelectInstitution}
          onGoToWallet={onGoToWallet}
          onCancel={() => router.back()}
        />
      </ScrollableScreen>
    </View>
  );
}
