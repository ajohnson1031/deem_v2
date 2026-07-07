const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(process.cwd(), "mobile/src/scenarios/CardsScenario/CardsScenario.tsx");
let source = fs.readFileSync(filePath, "utf8");

const amazonOld = `function AmazonCardFace() {
  return (
    <>
      <View style={{ position: "absolute", inset: 0, backgroundColor: "#171C1D" }} />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: -14,
          bottom: -52,
          width: 290,
          height: 120,
          borderRadius: 70,
          backgroundColor: "rgba(255,255,255,0.04)",
        }}
      />
      <Text
        variant="headingMedium"
        style={{
          position: "absolute",
          left: 26,
          top: 18,
          color: "#FFFFFF",
          ...cardsType.stackBrand,
        }}
      >
        amazon
      </Text>
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: 68,
          top: 54,
          width: 68,
          height: 14,
          borderBottomWidth: 4,
          borderBottomColor: "#FF9900",
          borderRadius: 20,
          transform: [{ rotate: "-7deg" }],
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 68,
          top: 44,
          width: 190,
          height: 52,
          borderBottomWidth: 8,
          borderBottomColor: "#FF9900",
          borderRadius: 90,
          transform: [{ rotate: "-3deg" }],
        }}
      />
    </>
  );
}`;

const amazonNew = `function AmazonCardFace({ card }: { card: CardInventoryItem }) {
  return (
    <>
      <View style={{ position: "absolute", inset: 0, backgroundColor: "#171C1D" }} />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: -14,
          bottom: -52,
          width: 290,
          height: 120,
          borderRadius: 70,
          backgroundColor: "rgba(255,255,255,0.04)",
        }}
      />

      <Stack
        style={{
          position: "absolute",
          left: 26,
          top: 18,
        }}
        gap="xs"
      >
        <Text
          variant="headingMedium"
          style={{
            color: "#FFFFFF",
            ...cardsType.stackBrand,
          }}
        >
          amazon
        </Text>
        <Text variant="label" style={{ color: "rgba(255,255,255,0.74)", ...cardsType.cardKicker }}>
          GIFT CARD
        </Text>
      </Stack>

      <Stack
        style={{
          position: "absolute",
          right: 26,
          top: 24,
          alignItems: "flex-end",
        }}
        gap="xs"
      >
        <Text variant="title" align="right" style={{ color: "#FFFFFF", ...cardsType.cardBalance }}>
          {card.balanceLabel}
        </Text>
        <Text
          variant="bodySmall"
          align="right"
          style={{ color: "rgba(255,255,255,0.72)", ...cardsType.cardBalanceCaption }}
        >
          Balance
        </Text>
      </Stack>

      <Text
        variant="title"
        style={{
          position: "absolute",
          left: 26,
          bottom: 30,
          color: "#FFFFFF",
          ...cardsType.cardLast4,
        }}
      >
        •••• {card.last4}
      </Text>

      <Text
        variant="headingMedium"
        style={{
          position: "absolute",
          right: 34,
          bottom: 30,
          color: "#FF9900",
          ...cardsType.cardProcessor,
        }}
      >
        AMZN
      </Text>

      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: 68,
          top: 54,
          width: 68,
          height: 14,
          borderBottomWidth: 4,
          borderBottomColor: "#FF9900",
          borderRadius: 20,
          transform: [{ rotate: "-7deg" }],
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 68,
          top: 44,
          width: 190,
          height: 52,
          borderBottomWidth: 8,
          borderBottomColor: "#FF9900",
          borderRadius: 90,
          transform: [{ rotate: "-3deg" }],
        }}
      />
    </>
  );
}`;

const targetOld = `function TargetCardFace() {
  return (
    <>
      <View style={{ position: "absolute", inset: 0, backgroundColor: "#FFFFFF" }} />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: -62,
          bottom: -72,
          width: 238,
          height: 154,
          borderRadius: 90,
          backgroundColor: "#DC001B",
        }}
      />
      <View
        style={{
          position: "absolute",
          left: 26,
          top: 22,
          width: 46,
          height: 46,
          borderRadius: 23,
          backgroundColor: "#CC0000",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: "#FFFFFF" }} />
      </View>
    </>
  );
}`;

const targetNew = `function TargetCardFace({ card }: { card: CardInventoryItem }) {
  return (
    <>
      <View style={{ position: "absolute", inset: 0, backgroundColor: "#FFFFFF" }} />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: -62,
          bottom: -72,
          width: 238,
          height: 154,
          borderRadius: 90,
          backgroundColor: "#DC001B",
        }}
      />

      <Inline
        align="center"
        gap="md"
        style={{
          position: "absolute",
          left: 26,
          top: 22,
        }}
      >
        <View
          style={{
            width: 46,
            height: 46,
            borderRadius: 23,
            backgroundColor: "#CC0000",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: "#FFFFFF" }} />
        </View>
        <Stack gap="xs">
          <Text variant="headingMedium" style={{ color: cardsInk, ...cardsType.stackBrand }}>
            Target
          </Text>
          <Text variant="label" style={{ color: cardsMuted, ...cardsType.cardKicker }}>
            GIFT CARD
          </Text>
        </Stack>
      </Inline>

      <Stack
        style={{
          position: "absolute",
          right: 26,
          top: 24,
          alignItems: "flex-end",
        }}
        gap="xs"
      >
        <Text variant="title" align="right" style={{ color: cardsInk, ...cardsType.cardBalance }}>
          {card.balanceLabel}
        </Text>
        <Text variant="bodySmall" align="right" style={{ color: cardsMuted, ...cardsType.cardBalanceCaption }}>
          Balance
        </Text>
      </Stack>

      <Text
        variant="title"
        style={{
          position: "absolute",
          left: 26,
          bottom: 30,
          color: cardsInk,
          ...cardsType.cardLast4,
        }}
      >
        •••• {card.last4}
      </Text>

      <Text
        variant="headingMedium"
        style={{
          position: "absolute",
          right: 34,
          bottom: 30,
          color: "#CC0000",
          ...cardsType.cardProcessor,
        }}
      >
        TGT
      </Text>
    </>
  );
}`;

const bestOld = `function BestBuyCardFace() {
  return (
    <>
      <View style={{ position: "absolute", inset: 0, backgroundColor: "#063B91" }} />
      <Text
        variant="headingMedium"
        style={{
          position: "absolute",
          left: 26,
          top: 20,
          color: "#FFFFFF",
          ...cardsType.stackBrand,
        }}
      >
        BEST{"\\n"}BUY
      </Text>
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 44,
          top: 28,
          width: 112,
          height: 64,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.72)",
          transform: [{ skewX: "-12deg" }],
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 144,
          top: 58,
          width: 7,
          height: 7,
          borderRadius: 4,
          backgroundColor: "#F7D047",
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: -34,
          bottom: -40,
          width: 240,
          height: 96,
          borderRadius: 80,
          backgroundColor: "rgba(59,130,246,0.12)",
        }}
      />
    </>
  );
}`;

const bestNew = `function BestBuyCardFace({ card }: { card: CardInventoryItem }) {
  return (
    <>
      <View style={{ position: "absolute", inset: 0, backgroundColor: "#063B91" }} />
      <Text
        variant="headingMedium"
        style={{
          position: "absolute",
          left: 26,
          top: 20,
          color: "#FFFFFF",
          ...cardsType.stackBrand,
        }}
      >
        BEST{"\\n"}BUY
      </Text>

      <Stack
        style={{
          position: "absolute",
          right: 26,
          top: 24,
          alignItems: "flex-end",
        }}
        gap="xs"
      >
        <Text variant="title" align="right" style={{ color: "#FFFFFF", ...cardsType.cardBalance }}>
          {card.balanceLabel}
        </Text>
        <Text
          variant="bodySmall"
          align="right"
          style={{ color: "rgba(255,255,255,0.72)", ...cardsType.cardBalanceCaption }}
        >
          Balance
        </Text>
      </Stack>

      <Text
        variant="title"
        style={{
          position: "absolute",
          left: 26,
          bottom: 30,
          color: "#FFFFFF",
          ...cardsType.cardLast4,
        }}
      >
        •••• {card.last4}
      </Text>

      <Text
        variant="headingMedium"
        style={{
          position: "absolute",
          right: 34,
          bottom: 30,
          color: "#F7D047",
          ...cardsType.cardProcessor,
        }}
      >
        BBY
      </Text>

      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 44,
          top: 72,
          width: 112,
          height: 64,
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.72)",
          transform: [{ skewX: "-12deg" }],
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 144,
          top: 102,
          width: 7,
          height: 7,
          borderRadius: 4,
          backgroundColor: "#F7D047",
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: -34,
          bottom: -40,
          width: 240,
          height: 96,
          borderRadius: 80,
          backgroundColor: "rgba(59,130,246,0.12)",
        }}
      />
    </>
  );
}`;

const replacements = [
  [amazonOld, amazonNew],
  [targetOld, targetNew],
  [bestOld, bestNew],
  [
    '{artKind === "amazon" ? <AmazonCardFace /> : null}',
    '{artKind === "amazon" ? <AmazonCardFace card={card} /> : null}',
  ],
  [
    '{artKind === "target" ? <TargetCardFace /> : null}',
    '{artKind === "target" ? <TargetCardFace card={card} /> : null}',
  ],
  [
    '{artKind === "best-buy" ? <BestBuyCardFace /> : null}',
    '{artKind === "best-buy" ? <BestBuyCardFace card={card} /> : null}',
  ],
];

for (const [from, to] of replacements) {
  if (!source.includes(from)) {
    throw new Error(`Expected pattern not found: ${from.slice(0, 80)}...`);
  }
  source = source.replace(from, to);
}

for (const required of [
  "function AmazonCardFace({ card }: { card: CardInventoryItem })",
  "function TargetCardFace({ card }: { card: CardInventoryItem })",
  "function BestBuyCardFace({ card }: { card: CardInventoryItem })",
  "<AmazonCardFace card={card} />",
  "<TargetCardFace card={card} />",
  "<BestBuyCardFace card={card} />",
]) {
  if (!source.includes(required)) {
    throw new Error(`Required output missing: ${required}`);
  }
}

fs.writeFileSync(filePath, source);
console.log("Patched all Cards landing card faces to render selected card data.");
