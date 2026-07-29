import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { View } from "react-native";

import { submitKyc } from "@/src/api";
import { useKycStatus } from "@/src/hooks/useKycStatus";
import { ScrollableScreen } from "@/src/layout";
import { APP_ROUTES } from "@/src/navigation";
import { KycScenario } from "@/src/scenarios";
import { createKycModel, type KycFieldKey, type KycFlowStep } from "@/src/screens/kyc";
import { useAuth } from "@/src/state/auth";

export default function VerifyIdentityScreen() {
  const router = useRouter();
  const { token, setKycStatus } = useAuth();

  const [step, setStep] = useState<KycFlowStep | null>(null);
  const [legalName, setLegalName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [ssnLast4, setSsnLast4] = useState("");
  const [idFrontCaptured, setIdFrontCaptured] = useState(false);
  const [idBackCaptured, setIdBackCaptured] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const { data, stop } = useKycStatus({
    token: token ?? "",
    enabled: Boolean(token),
    intervalMs: 1500,
  });

  // On the first successful status fetch, resume wherever the user actually
  // is — a fresh NOT_STARTED user starts at the intro, but returning to a
  // still-PENDING submission or a previous REJECTED one shouldn't force
  // them to redo the whole flow.
  useEffect(() => {
    if (initialized || !data) return;

    if (data.status === "PENDING") setStep("pending");
    else if (data.status === "REJECTED") setStep("rejected");
    else if (data.status === "VERIFIED") setStep("approved");
    else setStep("intro");

    setInitialized(true);
  }, [data, initialized]);

  // Reflect a poll resolving to a terminal status while the pending step is
  // showing (the worker approves/rejects out from under the open screen).
  useEffect(() => {
    if (!initialized || step !== "pending" || !data) return;

    if (data.status === "VERIFIED") setStep("approved");
    else if (data.status === "REJECTED") setStep("rejected");
  }, [data, initialized, step]);

  const model = useMemo(
    () =>
      createKycModel({
        step: step ?? "intro",
        legalName,
        dateOfBirth,
        addressLine,
        ssnLast4,
        idFrontCaptured,
        idBackCaptured,
        loading: submitting,
        rejectionReason: data?.rejectionReason ?? null,
      }),
    [
      step,
      legalName,
      dateOfBirth,
      addressLine,
      ssnLast4,
      idFrontCaptured,
      idBackCaptured,
      submitting,
      data?.rejectionReason,
    ],
  );

  function onChangeField(key: KycFieldKey, value: string) {
    if (key === "legalName") setLegalName(value);
    else if (key === "dateOfBirth") setDateOfBirth(value);
    else if (key === "addressLine") setAddressLine(value);
    else if (key === "ssnLast4") setSsnLast4(value.replace(/[^0-9]/g, "").slice(0, 4));
  }

  async function onSubmit() {
    if (!token || submitting) return;

    setSubmitting(true);

    try {
      await submitKyc({
        token,
        body: { legalName, dateOfBirth, addressLine, ssnLast4 },
      });

      setStep("pending");
    } finally {
      setSubmitting(false);
    }
  }

  function onContinueApproved() {
    stop();
    setKycStatus("VERIFIED");
    router.replace(APP_ROUTES.withdraw);
  }

  function onBack() {
    if (step === "personalInfo") setStep("intro");
    else if (step === "idPhoto") setStep("personalInfo");
    else if (step === "review") setStep("idPhoto");
    else router.back();
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollableScreen>
        <KycScenario
          model={model}
          onGetStarted={() => setStep("personalInfo")}
          onChangeField={onChangeField}
          onContinuePersonalInfo={() => setStep("idPhoto")}
          onCaptureIdFront={() => setIdFrontCaptured(true)}
          onCaptureIdBack={() => setIdBackCaptured(true)}
          onContinueIdPhoto={() => setStep("review")}
          onSubmit={onSubmit}
          onRetakePhoto={() => setStep("idPhoto")}
          onContactSupport={() => undefined}
          onContinueApproved={onContinueApproved}
          onBack={onBack}
          onCancel={() => router.back()}
        />
      </ScrollableScreen>
    </View>
  );
}
