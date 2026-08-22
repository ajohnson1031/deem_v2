import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { STORAGE_KEYS } from "@/src/lib/storageKeys";
import { APP_ROUTES } from "@/src/navigation";
import { WelcomeScenario } from "@/src/scenarios";
import { createWelcomeModel } from "@/src/screens/welcome";

export default function WelcomeGateScreen() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Gated on a local "has completed onboarding" flag tied to the install,
  // not account status — a returning user (or one who just signed out)
  // should never see this a second time on the same device.
  useEffect(() => {
    let mounted = true;

    AsyncStorage.getItem(STORAGE_KEYS.HAS_SEEN_WELCOME).then((value) => {
      if (!mounted) return;

      if (value === "1") {
        router.replace(APP_ROUTES.signIn);
        return;
      }

      setReady(true);
    });

    return () => {
      mounted = false;
    };
  }, [router]);

  async function finishWelcome() {
    await AsyncStorage.setItem(STORAGE_KEYS.HAS_SEEN_WELCOME, "1");
    router.replace(APP_ROUTES.signIn);
  }

  if (!ready) return null;

  const model = createWelcomeModel({ activeIndex });

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right", "bottom"]}>
      <WelcomeScenario
        model={model}
        onChangeIndex={setActiveIndex}
        onNext={() => {
          if (model.isLastPage) {
            finishWelcome();
          } else {
            setActiveIndex((index) => index + 1);
          }
        }}
        onSkip={finishWelcome}
      />
    </SafeAreaView>
  );
}
