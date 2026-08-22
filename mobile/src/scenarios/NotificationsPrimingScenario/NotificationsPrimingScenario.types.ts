import type { NotificationsPrimingModel } from "@/src/screens/notificationsPriming";

export type NotificationsPrimingScenarioProps = {
  model: NotificationsPrimingModel;
  onEnable: () => void;
  onNotNow: () => void;
};
