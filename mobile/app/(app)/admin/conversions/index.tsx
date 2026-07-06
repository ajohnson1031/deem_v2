import { useRouter } from "expo-router";

import { ScrollableScreen } from "@/src/layout";
import { AdminToolsScenario, type AdminTool } from "@/src/scenarios/AdminToolsScenario";

export default function AdminConversionLookupScreen() {
  const router = useRouter();

  const tools: AdminTool[] = [
    {
      key: "search",
      title: "Search Conversions",
      description: "Find conversions by ID, user, status, card, or bank account.",
      value: "Open",
    },
    {
      key: "events",
      title: "Event Log",
      description: "Inspect conversion event trails from a selected conversion detail.",
      value: "Detail",
      disabled: true,
    },
    {
      key: "reconciliation",
      title: "Reconciliation",
      description: "Review payout, ledger, and provider matching states.",
      value: "Soon",
      disabled: true,
    },
    {
      key: "health",
      title: "System Health",
      description: "Check queues, providers, and operational status.",
      value: "Soon",
      disabled: true,
    },
  ];

  function onOpenTool(tool: AdminTool) {
    if (tool.key === "search") {
      router.push("/(app)/admin/conversions/search");
    }
  }

  return (
    <ScrollableScreen>
      <AdminToolsScenario
        tools={tools}
        onBack={() => router.back()}
        onDone={() => router.back()}
        onOpenTool={onOpenTool}
      />
    </ScrollableScreen>
  );
}
