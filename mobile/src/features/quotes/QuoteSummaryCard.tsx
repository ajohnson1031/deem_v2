import { Text, View } from "react-native";

import { PrimaryButton, SectionCard } from "@/src/components/ui";
import type { QuoteResponse } from "@/src/lib/contracts";

import quoteCopy from "./quoteCopy.json";
import { formatUsdFromCents } from "./quoteConfirm";

type QuoteSummaryCopy = {
  summary: {
    title: string;
    fallbackSubtitle: string;
    confirmLabel: string;
  };
};

const copy = quoteCopy as QuoteSummaryCopy;

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 12,
        marginTop: 10,
      }}
    >
      <Text style={{ opacity: 0.68, flex: 1 }}>{label}</Text>
      <Text style={{ fontWeight: "800", flex: 1, textAlign: "right" }}>{value}</Text>
    </View>
  );
}

export function QuoteSummaryCard({
  quote,
  fallbackInputCents,
  loading,
  onConfirm,
}: {
  quote: QuoteResponse;
  fallbackInputCents: number;
  loading: boolean;
  onConfirm: () => void;
}) {
  return (
    <SectionCard style={{ marginTop: 16 }}>
      <Text style={{ fontSize: 17, fontWeight: "900" }}>{copy.summary.title}</Text>

      <Text style={{ marginTop: 8, opacity: 0.75, lineHeight: 20 }}>
        {quote.ui?.subtitle ?? copy.summary.fallbackSubtitle}
      </Text>

      <SectionCard style={{ marginTop: 14 }}>
        <SummaryRow label="Quote ID" value={quote.quote.id} />
        <SummaryRow
          label="Input"
          value={formatUsdFromCents(
            typeof quote.quote.inputCents === "number"
              ? quote.quote.inputCents
              : fallbackInputCents,
          )}
        />

        {typeof quote.quote.outputXrp === "number" ? (
          <SummaryRow label="Estimated XRP" value={String(quote.quote.outputXrp)} />
        ) : null}

        {quote.ui?.feeLabel ? <SummaryRow label="Fee" value={quote.ui.feeLabel} /> : null}
        {quote.ui?.rateLabel ? <SummaryRow label="Rate" value={quote.ui.rateLabel} /> : null}
        {quote.ui?.totalLabel ? <SummaryRow label="Total" value={quote.ui.totalLabel} /> : null}
      </SectionCard>

      <PrimaryButton
        label={copy.summary.confirmLabel}
        onPress={onConfirm}
        disabled={loading || !quote.quote.id}
        loading={loading}
        style={{ marginTop: 14 }}
      />
    </SectionCard>
  );
}
