import type { ReactNode } from "react";

import type { ActivityFilterKey, ActivityModel } from "@/src/screens/activity";

export type ActivityScenarioProps = {
  model: ActivityModel;
  activityList: ReactNode;

  onRefresh: () => void;
  onAddCard: () => void;
  onSelectFilter: (filter: ActivityFilterKey) => void;
};
