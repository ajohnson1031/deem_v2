export type AdminToolKey = "search" | "events" | "reconciliation" | "health";

export type AdminTool = {
  key: AdminToolKey;
  title: string;
  description: string;
  value: string;
  disabled?: boolean;
};

export type AdminToolsScenarioProps = {
  tools: AdminTool[];

  onBack: () => void;
  onDone: () => void;
  onOpenTool: (tool: AdminTool) => void;
};
