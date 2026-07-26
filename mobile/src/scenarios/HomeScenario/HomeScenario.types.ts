import type { ReactNode } from "react";

import type { HomeModel, HomeQuickActionKey } from "@/src/screens/home";

export type HomeScenarioProps = {
  model: HomeModel;

  activityList: ReactNode;

  onQuickAction: (action: HomeQuickActionKey) => void;
  onRefresh: () => void;
  onOpenAdmin: () => void;
  onSignOut: () => void;
  onSelectConversion: (conversionId: string) => void;
  onLinkBank: (conversionId?: string) => void;
  onOpenWallet: () => void;
};
