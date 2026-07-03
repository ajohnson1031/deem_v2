import type { ReactNode } from "react";

import type { HomeModel } from "@/src/screens/home";

export type HomeScenarioProps = {
  model: HomeModel;

  activityList: ReactNode;

  onAddCard: () => void;
  onRefresh: () => void;
  onOpenAdmin: () => void;
  onSignOut: () => void;
};
