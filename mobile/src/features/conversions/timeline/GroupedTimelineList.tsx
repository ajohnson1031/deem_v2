import { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";

import type { ConversionTimelineItem } from "@/src/lib/contracts";

import { ConversionStateCard } from "../ConversionStateCard";
import { formatDateTime, safeJson } from "../formatters";
import { StatusVisual } from "../StatusVisual";
import { buildTimelinePresentation, type TimelinePresentationItem } from "./timelinePresentation";

function firstValue(events: ConversionTimelineItem[], key: string) {
  for (const event of events) {
    const value = event?.[key];

    if (value != null && value !== "") {
      return String(value);
    }
  }

  return null;
}

function firstFailureReason(events: ConversionTimelineItem[]) {
  return (
    firstValue(events, "reason") ??
    firstValue(events, "error") ??
    firstValue(events, "message") ??
    firstValue(events, "msg")
  );
}

function firstProviderRef(events: ConversionTimelineItem[]) {
  return firstValue(events, "providerRef");
}

function eventCountLabel(count: number) {
  return `${count} event${count === 1 ? "" : "s"}`;
}

function GroupMetadata({ item }: { item: TimelinePresentationItem }) {
  const providerRef = firstProviderRef(item.events);
  const failureReason = item.key === "FAILURE" ? firstFailureReason(item.events) : null;

  if (!providerRef && !failureReason) {
    return null;
  }

  return (
    <View
      style={{
        marginTop: 10,
        borderWidth: 1,
        borderColor: "#333",
        borderRadius: 12,
        padding: 10,
      }}
    >
      {failureReason ? (
        <>
          <Text style={{ fontWeight: "800" }}>Reason</Text>
          <Text style={{ marginTop: 4, opacity: 0.78, lineHeight: 20 }}>{failureReason}</Text>
        </>
      ) : null}

      {providerRef ? (
        <>
          {failureReason ? <View style={{ height: 10 }} /> : null}
          <Text style={{ fontWeight: "800" }}>Provider reference</Text>
          <Text style={{ marginTop: 4, opacity: 0.78, lineHeight: 20 }}>{providerRef}</Text>
        </>
      ) : null}
    </View>
  );
}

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

          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
            {item.at ? (
              <Text style={{ opacity: 0.62, fontSize: 12 }}>{formatDateTime(item.at)}</Text>
            ) : null}

            <Text style={{ opacity: 0.62, fontSize: 12 }}>
              {eventCountLabel(item.events.length)}
            </Text>
          </View>
        </View>
      </View>

      <Text style={{ marginTop: 8, opacity: 0.78, lineHeight: 20 }}>{item.subtitle}</Text>

      <GroupMetadata item={item} />

      <View style={{ marginTop: 10 }}>
        <Pressable
          onPress={() => setShowDetails((value) => !value)}
          style={{ alignSelf: "flex-start" }}
        >
          <Text style={{ opacity: 0.7, fontWeight: "700" }}>
            {showDetails ? "Hide developer details" : "Developer details"}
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
            <Text style={{ fontSize: 12, opacity: 0.7 }}>Underlying events</Text>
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
