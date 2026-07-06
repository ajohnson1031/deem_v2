import type { ActivityItem } from "@/src/lib/contracts";
import type { ActivityFilterKey, ActivityModel } from "@/src/screens/activity";

export type ActivityScenarioProps = {
  model: ActivityModel;

  onRefresh: () => void;
  onAddCard: () => void;
  onSelectFilter: (filter: ActivityFilterKey) => void;
  onOpenActivity: (item: ActivityItem) => void;
};
