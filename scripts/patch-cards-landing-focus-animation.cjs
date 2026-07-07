const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(process.cwd(), "mobile/src/scenarios/CardsScenario/CardsScenario.tsx");
let source = fs.readFileSync(filePath, "utf8");

source = source.replace(
  'import { ActivityIndicator, Pressable, View } from "react-native";',
  'import { ActivityIndicator, LayoutAnimation, Platform, Pressable, UIManager, View } from "react-native";',
);

if (!source.includes("function configureCardsLandingTransition()")) {
  source = source.replace(
    'const cardsNegative = "#E11D48";\n',
    `const cardsNegative = "#E11D48";\n\nif (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {\n  UIManager.setLayoutAnimationEnabledExperimental(true);\n}\n\nfunction configureCardsLandingTransition() {\n  LayoutAnimation.configureNext({\n    duration: 240,\n    update: {\n      type: LayoutAnimation.Types.easeInEaseOut,\n      property: LayoutAnimation.Properties.opacity,\n    },\n    create: {\n      type: LayoutAnimation.Types.easeInEaseOut,\n      property: LayoutAnimation.Properties.opacity,\n    },\n  });\n}\n`,
  );
}

source = source.replace(
  `function SavedCardFace({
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
        height,
        borderRadius: visualTokens.cards.heroRadius,
        overflow: "hidden",
        opacity: pressed ? 0.94 : 1,
        zIndex: 10 - index,
        ...visualTokens.cards.subtleShadow,
      })}
    >
      <CardFaceArtwork card={card} />
    </Pressable>
  );
}`,
  `function SavedCardFace({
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
}`,
);

source = source.replace(
  `            onSelectCard={setSelectedCardId}`,
  `            onSelectCard={(card) => {
              configureCardsLandingTransition();
              setSelectedCardId(card.id);
            }}`,
);

source = source.replace(
  `  function openActiveView(card: CardInventoryItem) {
    setSelectedCardId(card.id);
    setViewMode("active");
  }

  function closeActiveView() {
    setViewMode("landing");
  }`,
  `  function openActiveView(card: CardInventoryItem) {
    configureCardsLandingTransition();
    setSelectedCardId(card.id);
    setViewMode("active");
  }

  function closeActiveView() {
    configureCardsLandingTransition();
    setViewMode("landing");
  }`,
);

if (!source.includes("LayoutAnimation.configureNext")) {
  throw new Error("Failed to add landing stack transition.");
}

if (!source.includes("const exposedHitHeight = isDominantCard ? height : stackCardOverlap")) {
  throw new Error("Failed to add exposed strip hit target.");
}

fs.writeFileSync(filePath, source);
console.log("Patched Cards landing focus animation and exposed-card hit targets.");
