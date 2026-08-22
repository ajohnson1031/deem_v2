export type NotificationsPrimingModel = {
  title: string;
  body: string;
  enableLabel: string;
  notNowLabel: string;
};

export function createNotificationsPrimingModel(): NotificationsPrimingModel {
  return {
    title: "Stay in the loop",
    body: "Get notified the moment a conversion completes or a withdrawal arrives — no need to keep checking.",
    enableLabel: "Enable Notifications",
    notNowLabel: "Not Now",
  };
}
