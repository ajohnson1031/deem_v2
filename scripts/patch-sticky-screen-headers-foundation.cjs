const fs = require("node:fs");
const path = require("node:path");

const repo = process.cwd();

function read(rel) {
  return fs.readFileSync(path.join(repo, rel), "utf8");
}

function write(rel, source) {
  fs.writeFileSync(path.join(repo, rel), source);
}

function replaceRequired(source, from, to, label) {
  if (!source.includes(from)) {
    throw new Error(`Missing required pattern for ${label}`);
  }

  return source.replace(from, to);
}

function ensureImport(source, importLine, afterImportLine) {
  if (source.includes(importLine)) return source;

  if (!source.includes(afterImportLine)) {
    throw new Error(`Unable to insert import after: ${afterImportLine}`);
  }

  return source.replace(afterImportLine, `${afterImportLine}\n${importLine}`);
}

write(
  "mobile/src/layout/ScrollableScreen.tsx",
  `import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type DependencyList,
  type ReactNode,
} from "react";
import {
  ScrollView,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { visualTokens } from "@/src/design/tokens/visual";

type ScreenStickyHeaderSetter = (header: ReactNode | null) => void;

const ScreenStickyHeaderContext = createContext<ScreenStickyHeaderSetter | null>(null);

export type ScrollableScreenProps = {
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export function useScreenStickyHeader(header: ReactNode | null, deps: DependencyList) {
  const setStickyHeader = useContext(ScreenStickyHeaderContext);

  useEffect(() => {
    if (!setStickyHeader) return undefined;

    setStickyHeader(header);

    return () => {
      setStickyHeader(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function ScrollableScreen({ children, contentContainerStyle }: ScrollableScreenProps) {
  const backgroundColor = visualTokens.screen.background;
  const [stickyHeader, setStickyHeader] = useState<ReactNode | null>(null);
  const [stickyHeaderHeight, setStickyHeaderHeight] = useState(0);

  const stickyHeaderSetter = useMemo<ScreenStickyHeaderSetter>(() => setStickyHeader, []);

  function onStickyHeaderLayout(event: LayoutChangeEvent) {
    const nextHeight = Math.ceil(event.nativeEvent.layout.height);

    setStickyHeaderHeight((currentHeight) =>
      Math.abs(currentHeight - nextHeight) > 1 ? nextHeight : currentHeight,
    );
  }

  const hasStickyHeader = Boolean(stickyHeader);
  const stickyOffset = hasStickyHeader ? stickyHeaderHeight + visualTokens.screen.sectionGap : 0;

  return (
    <ScreenStickyHeaderContext.Provider value={stickyHeaderSetter}>
      <View style={{ flex: 1, backgroundColor }}>
        {hasStickyHeader ? (
          <View
            onLayout={onStickyHeaderLayout}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              zIndex: 20,
              elevation: 20,
              backgroundColor,
              paddingTop: visualTokens.screen.paddingTop,
              paddingBottom: 12,
              borderBottomWidth: 1,
              borderBottomColor: "rgba(226,232,240,0.72)",
            }}
          >
            {stickyHeader}
          </View>
        ) : null}

        <ScrollView
          style={{ flex: 1, backgroundColor }}
          contentContainerStyle={[
            {
              flexGrow: 1,
              backgroundColor,
              paddingTop: stickyOffset,
              paddingBottom: 32,
            },
            contentContainerStyle,
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </View>
    </ScreenStickyHeaderContext.Provider>
  );
}
`,
);

// Home
{
  const rel = "mobile/src/scenarios/HomeScenario/HomeScenario.tsx";
  let source = read(rel);
  source = ensureImport(
    source,
    'import { useScreenStickyHeader } from "@/src/layout";',
    'import { visualTokens } from "@/src/design/tokens/visual";',
  );
  source = source.replace("const homeTopPadding = visualTokens.screen.paddingTop - 6;\n", "");
  source = replaceRequired(
    source,
    `export function HomeScenario({ model, onQuickAction, onRefresh }: HomeScenarioProps) {
  return (`,
    `export function HomeScenario({ model, onQuickAction, onRefresh }: HomeScenarioProps) {
  useScreenStickyHeader(
    <Inline align="center" justify="space-between" gap="md">
      <Stack gap="xs" style={{ flex: 1 }}>
        <Text
          variant="bodySmall"
          color="secondary"
          style={{ color: homeMuted, ...homeType.greetingEyebrow }}
        >
          {model.greeting.eyebrow}
        </Text>
        <Text variant="headingMedium" style={{ color: homeInk, ...homeType.greetingTitle }}>
          {model.greeting.title}
        </Text>
      </Stack>

      <Surface
        variant="elevated"
        padding="md"
        radius="round"
        border="default"
        style={{
          width: avatarSize,
          height: avatarSize,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: avatarSize / 2,
          ...visualTokens.cards.subtleShadow,
        }}
      >
        <Text variant="label" align="center">
          {model.greeting.avatarLabel}
        </Text>
      </Surface>
    </Inline>,
    [model.greeting.avatarLabel, model.greeting.eyebrow, model.greeting.title],
  );

  return (`,
    "Home useScreenStickyHeader",
  );
  source = source.replace("paddingTop: homeTopPadding,", "paddingTop: 0,");
  source = replaceRequired(
    source,
    `      <Inline align="center" justify="space-between" gap="md">
        <Stack gap="xs" style={{ flex: 1 }}>
          <Text
            variant="bodySmall"
            color="secondary"
            style={{ color: homeMuted, ...homeType.greetingEyebrow }}
          >
            {model.greeting.eyebrow}
          </Text>
          <Text variant="headingMedium" style={{ color: homeInk, ...homeType.greetingTitle }}>
            {model.greeting.title}
          </Text>
        </Stack>

        <Surface
          variant="elevated"
          padding="md"
          radius="round"
          border="default"
          style={{
            width: avatarSize,
            height: avatarSize,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: avatarSize / 2,
            ...visualTokens.cards.subtleShadow,
          }}
        >
          <Text variant="label" align="center">
            {model.greeting.avatarLabel}
          </Text>
        </Surface>
      </Inline>

`,
    "",
    "Home inline header removal",
  );
  write(rel, source);
}

// Cards
{
  const rel = "mobile/src/scenarios/CardsScenario/CardsScenario.tsx";
  let source = read(rel);
  source = ensureImport(
    source,
    'import { useScreenStickyHeader } from "@/src/layout";',
    'import { visualTokens } from "@/src/design/tokens/visual";',
  );
  source = source.replace("paddingTop: visualTokens.screen.paddingTop,", "paddingTop: 0,");
  source = replaceRequired(
    source,
    `  function closeActiveView() {
    configureCardsLandingTransition();
    setViewMode("landing");
  }

  return (`,
    `  function closeActiveView() {
    configureCardsLandingTransition();
    setViewMode("landing");
  }

  useScreenStickyHeader(
    viewMode === "active" && selectedCard ? (
      <Inline align="center" justify="space-between">
        <HeaderActionButton label="Close card details" onPress={closeActiveView}>
          <X size={22} strokeWidth={2.25} color={cardsMuted} />
        </HeaderActionButton>

        <HeaderActionButton
          label="More card actions"
          onPress={() => onAction("cardActions", selectedCard)}
        >
          <MoreHorizontal size={22} strokeWidth={2.25} color={cardsMuted} />
        </HeaderActionButton>
      </Inline>
    ) : (
      <Inline align="center" justify="space-between" gap="md">
        <Text variant="headingMedium" style={{ color: cardsInk, ...cardsType.title }}>
          {model.title}
        </Text>

        <AddIconButton label={model.headerActionLabel} onPress={() => onAction("addCard")} />
      </Inline>
    ),
    [model.headerActionLabel, model.title, selectedCard?.id, viewMode],
  );

  return (`,
    "Cards useScreenStickyHeader",
  );
  source = source.replace(
    `      {viewMode === "landing" ? (
        <Inline align="center" justify="space-between" gap="md">
          <Text variant="headingMedium" style={{ color: cardsInk, ...cardsType.title }}>
            {model.title}
          </Text>

          <AddIconButton label={model.headerActionLabel} onPress={() => onAction("addCard")} />
        </Inline>
      ) : null}

`,
    "",
  );
  source = source.replace(
    `      <Inline align="center" justify="space-between" style={{ marginBottom: 2 }}>
        <HeaderActionButton label="Close card details" onPress={onClose}>
          <X size={22} strokeWidth={2.25} color={cardsMuted} />
        </HeaderActionButton>

        <HeaderActionButton label="More card actions" onPress={onMore}>
          <MoreHorizontal size={22} strokeWidth={2.25} color={cardsMuted} />
        </HeaderActionButton>
      </Inline>

`,
    "",
  );
  write(rel, source);
}

// Wallet
{
  const rel = "mobile/src/scenarios/WalletScenario/WalletScenario.tsx";
  let source = read(rel);
  source = ensureImport(
    source,
    'import { useScreenStickyHeader } from "@/src/layout";',
    'import { visualTokens } from "@/src/design/tokens/visual";',
  );
  source = replaceRequired(
    source,
    `export function WalletScenario({ model, onAction, onAddCard }: WalletScenarioProps) {
  return (`,
    `export function WalletScenario({ model, onAction, onAddCard }: WalletScenarioProps) {
  useScreenStickyHeader(
    <Inline align="center" justify="space-between" gap="md">
      <Text variant="headingMedium">{model.title}</Text>
      <VisibilityButton label={model.visibilityLabel} onPress={() => onAction("refresh")} />
    </Inline>,
    [model.title, model.visibilityLabel],
  );

  return (`,
    "Wallet useScreenStickyHeader",
  );
  source = source.replace("paddingTop: visualTokens.screen.paddingTop,", "paddingTop: 0,");
  source = replaceRequired(
    source,
    `      <Inline align="center" justify="space-between" gap="md">
        <Text variant="headingMedium">{model.title}</Text>
        <VisibilityButton label={model.visibilityLabel} onPress={() => onAction("refresh")} />
      </Inline>

`,
    "",
    "Wallet inline header removal",
  );
  write(rel, source);
}

// Activity
{
  const rel = "mobile/src/scenarios/ActivityScenario/ActivityScenario.tsx";
  let source = read(rel);
  source = ensureImport(
    source,
    'import { useScreenStickyHeader } from "@/src/layout";',
    'import { visualTokens } from "@/src/design/tokens/visual";',
  );
  source = replaceRequired(
    source,
    `}: ActivityScenarioProps) {
  return (`,
    `}: ActivityScenarioProps) {
  useScreenStickyHeader(
    <Stack gap="md">
      <Text variant="headingMedium">{model.title}</Text>
      <Inline gap="sm" wrap>
        {model.filters.map((filter) => (
          <FilterChip key={filter.key} filter={filter} onSelectFilter={onSelectFilter} />
        ))}
      </Inline>
    </Stack>,
    [model.filters, model.title, onSelectFilter],
  );

  return (`,
    "Activity useScreenStickyHeader",
  );
  source = source.replace("paddingTop: visualTokens.screen.paddingTop,", "paddingTop: 0,");
  source = replaceRequired(
    source,
    `      <Text variant="headingMedium">{model.title}</Text>

      <Inline gap="sm" wrap>
        {model.filters.map((filter) => (
          <FilterChip key={filter.key} filter={filter} onSelectFilter={onSelectFilter} />
        ))}
      </Inline>

`,
    "",
    "Activity inline header removal",
  );
  write(rel, source);
}

// Profile
{
  const rel = "mobile/src/scenarios/ProfileScenario/ProfileScenario.tsx";
  let source = read(rel);
  source = ensureImport(
    source,
    'import { useScreenStickyHeader } from "@/src/layout";',
    'import { visualTokens } from "@/src/design/tokens/visual";',
  );
  source = replaceRequired(
    source,
    `export function ProfileScenario({ model, onAction }: ProfileScenarioProps) {
  return (`,
    `export function ProfileScenario({ model, onAction }: ProfileScenarioProps) {
  useScreenStickyHeader(
    <Text variant="headingMedium">{model.title}</Text>,
    [model.title],
  );

  return (`,
    "Profile useScreenStickyHeader",
  );
  source = source.replace("paddingTop: visualTokens.screen.paddingTop,", "paddingTop: 0,");
  source = replaceRequired(
    source,
    `      <Text variant="headingMedium">{model.title}</Text>

`,
    "",
    "Profile inline header removal",
  );
  write(rel, source);
}

for (const rel of [
  "mobile/src/scenarios/HomeScenario/HomeScenario.tsx",
  "mobile/src/scenarios/CardsScenario/CardsScenario.tsx",
  "mobile/src/scenarios/WalletScenario/WalletScenario.tsx",
  "mobile/src/scenarios/ActivityScenario/ActivityScenario.tsx",
  "mobile/src/scenarios/ProfileScenario/ProfileScenario.tsx",
]) {
  const source = read(rel);
  if (!source.includes("useScreenStickyHeader(")) {
    throw new Error(`Sticky header hook missing from ${rel}`);
  }
}

console.log("Patched sticky screen header foundation across primary app screens.");
