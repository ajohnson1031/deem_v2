const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(process.cwd(), "mobile/src/scenarios/CardsScenario/CardsScenario.tsx");
let source = fs.readFileSync(filePath, "utf8");

const current = `function SavedCardFace({
  card,
  index,
  height,
  onPress,
}: {
  card: CardInventoryItem;
  index: number;
  height: number;
  onPress: () => void;
}) {
  const isDominantCard = index === 0;
  const exposedHitHeight = isDominantCard ? height : stackCardOverlap;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={\`\${card.networkLabel} ending in \${card.last4}\`}
      onPress={onPress}
      style={({ pressed }) => ({
        position: "absolute",
        left: 0,
        right: 0,
        top: index * stackCardOverlap,
        height: exposedHitHeight,
        borderRadius: visualTokens.cards.heroRadius,
        overflow: "visible",
        opacity: pressed ? 0.94 : 1,
        zIndex: 10 - index,
      })}
    >
      <View
        pointerEvents="none"
        style={{
          height,
          borderRadius: visualTokens.cards.heroRadius,
          overflow: "hidden",
          ...visualTokens.cards.subtleShadow,
        }}
      >
        <CardFaceArtwork card={card} />
      </View>
    </Pressable>
  );
}`;

const next = `function SavedCardFace({
  card,
  index,
  height,
  onPress,
}: {
  card: CardInventoryItem;
  index: number;
  height: number;
  onPress: () => void;
}) {
  const isDominantCard = index === 0;
  const cardTop = index * stackCardOverlap;
  const exposedStripTop = cardTop + height - stackCardOverlap;
  const hitTop = isDominantCard ? cardTop : exposedStripTop;
  const exposedHitHeight = isDominantCard ? height : stackCardOverlap;
  const artworkOffsetTop = isDominantCard ? 0 : -1 * (height - stackCardOverlap);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={\`\${card.networkLabel} ending in \${card.last4}\`}
      onPress={onPress}
      style={({ pressed }) => ({
        position: "absolute",
        left: 0,
        right: 0,
        top: hitTop,
        height: exposedHitHeight,
        borderRadius: visualTokens.cards.heroRadius,
        overflow: "visible",
        opacity: pressed ? 0.94 : 1,
        zIndex: 10 - index,
      })}
    >
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: artworkOffsetTop,
          height,
          borderRadius: visualTokens.cards.heroRadius,
          overflow: "hidden",
          ...visualTokens.cards.subtleShadow,
        }}
      >
        <CardFaceArtwork card={card} />
      </View>
    </Pressable>
  );
}`;

if (!source.includes(current)) {
  throw new Error("Expected SavedCardFace block not found. Apply this patch after 9B6.10.8.");
}

source = source.replace(current, next);

if (!source.includes("const exposedStripTop = cardTop + height - stackCardOverlap")) {
  throw new Error("Failed to add corrected exposed strip hit target math.");
}

fs.writeFileSync(filePath, source);
console.log("Patched Cards landing exposed-strip hit targets.");
