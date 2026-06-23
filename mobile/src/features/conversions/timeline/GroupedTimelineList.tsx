import { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";

import type { ConversionTimelineItem } from "@/src/lib/contracts";

import { ConversionStateCard } from "../ConversionStateCard";
import { formatDateTime, safeJson } from "../formatters";
import { StatusVisual } from "../StatusVisual";
import { buildTimelinePresentation, type TimelinePresentationItem } from "./timelinePresentation";

function GroupedTimelineCard({ item }: { item: TimelinePresentationItem }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: "#333",
        borderRadius: 14,
        padding: 12,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <StatusVisual tone={item.tone} size={24} />

        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: "900" }}>{item.title}</Text>
          {item.at ? (
            <Text style={{ marginTop: 4, opacity: 0.62, fontSize: 12 }}>
              {formatDateTime(item.at)}
            </Text>
          ) : null}
        </View>
      </View>

      <Text style={{ marginTop: 8, opacity: 0.78, lineHeight: 20 }}>{item.subtitle}</Text>

      <View style={{ marginTop: 10 }}>
        <Pressable
          onPress={() => setShowDetails((value) => !value)}
          style={{ alignSelf: "flex-start" }}
        >
          <Text style={{ opacity: 0.7, fontWeight: "700" }}>
            {showDetails
              ? "Hide raw events"
              : `Show ${item.events.length} raw event${item.events.length === 1 ? "" : "s"}`}
          </Text>
        </Pressable>

        {showDetails ? (
          <View
            style={{
              marginTop: 10,
              borderTopWidth: 1,
              borderTopColor: "#333",
              paddingTop: 10,
            }}
          >
            <Text style={{ fontSize: 12, opacity: 0.7 }}>Grouped raw events</Text>
            <Text style={{ marginTop: 6, opacity: 0.85 }}>{safeJson(item.events)}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

export function GroupedTimelineList({ timeline }: { timeline: ConversionTimelineItem[] }) {
  const items = useMemo(() => buildTimelinePresentation(timeline), [timeline]);

  if (!items.length) {
    return (
      <ConversionStateCard
        title="No updates yet"
        message="Processing updates will appear here as this conversion moves through each stage."
        tone="neutral"
      />
    );
  }

  return (
    <View style={{ marginTop: 14 }}>
      {items.map((item, index) => (
        <View key={item.key} style={{ marginTop: index === 0 ? 0 : 10 }}>
          <GroupedTimelineCard item={item} />
        </View>
      ))}
    </View>
  );
}
