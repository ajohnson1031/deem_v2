import { Pressable, View } from "react-native";
import {
  Bell,
  Check,
  ChevronRight,
  Clock,
  HelpCircle,
  Info,
  Landmark,
  Settings,
  Shield,
  Terminal,
} from "lucide-react-native";

import { Inline, Stack, Surface, Text, useTheme } from "@/src/design";
import { visualTokens } from "@/src/design/tokens/visual";

import type { ProfileActionKey, ProfileRow } from "@/src/screens/profile";
import type { ProfileScenarioProps } from "./ProfileScenario.types";

const ink = "#0F172A";
const muted = "#94A3B8";
const border = "#E3E6EB";
const divider = "#E2E8F0";
const surfaceTint = "#F8FAFC";
const tealStrong = "#079A94";
const success = "#16A34A";
const successTint = "#DCFCE7";
const amber = "#B45309";
const amberTint = "#FFF7ED";

const ROW_ICONS: Partial<Record<ProfileActionKey, typeof Settings>> = {
  settings: Settings,
  banks: Landmark,
  notifications: Bell,
  security: Shield,
  help: HelpCircle,
  about: Info,
  admin: Terminal,
};

function RowIcon({ action }: { action: ProfileActionKey }) {
  const Icon = ROW_ICONS[action] ?? Settings;

  return (
    <View
      style={{
        width: 30,
        height: 30,
        borderRadius: 8,
        backgroundColor: surfaceTint,
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <Icon size={16} strokeWidth={2} color={ink} />
    </View>
  );
}

function ProfileRowItem({
  row,
  isLast,
  onAction,
}: {
  row: ProfileRow;
  isLast: boolean;
  onAction: ProfileScenarioProps["onAction"];
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={row.label}
      onPress={() => onAction(row.key)}
      style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
    >
      <Inline
        align="center"
        gap="md"
        style={{
          paddingVertical: 12,
          borderBottomWidth: isLast ? 0 : 1,
          borderBottomColor: divider,
        }}
      >
        <RowIcon action={row.key} />
        <Text variant="label" style={{ flex: 1, color: ink }}>
          {row.label}
        </Text>
        <ChevronRight size={18} strokeWidth={2} color={muted} />
      </Inline>
    </Pressable>
  );
}

function VerifyPill({ label, tone }: { label: string; tone: "verified" | "pending" }) {
  const bg = tone === "verified" ? successTint : amberTint;
  const color = tone === "verified" ? success : amber;
  const Icon = tone === "verified" ? Check : Clock;

  return (
    <Inline
      align="center"
      gap="xs"
      style={{
        backgroundColor: bg,
        borderRadius: 999,
        paddingHorizontal: 11,
        paddingVertical: 5,
        marginTop: 8,
      }}
    >
      <Icon size={12} strokeWidth={3} color={color} />
      <Text variant="label" style={{ color, fontSize: 11, fontWeight: "800" }}>
        {label}
      </Text>
    </Inline>
  );
}

export function ProfileScenario({ model, onAction }: ProfileScenarioProps) {
  const theme = useTheme();

  return (
    <Stack
      gap="lg"
      style={{
        flex: 1,
        backgroundColor: visualTokens.screen.background,
        paddingTop: 0,
      }}
    >
      <Surface
        variant="elevated"
        padding="xl"
        radius="xl"
        border="default"
        style={{
          alignItems: "center",
          borderRadius: 14,
          ...visualTokens.cards.subtleShadow,
        }}
      >
        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            backgroundColor: ink,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 12,
          }}
        >
          <Text
            variant="headingMedium"
            style={{ color: "#FFFFFF", fontSize: 22, fontWeight: "800" }}
          >
            {model.identity.avatarLabel}
          </Text>
        </View>

        <Text variant="label" style={{ fontSize: 17, fontWeight: "800", color: ink }}>
          {model.identity.displayName}
        </Text>

        <VerifyPill
          label={model.identity.verificationLabel}
          tone={model.identity.verificationTone}
        />

        {model.identity.showFinishVerificationCta ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Finish Verification"
            onPress={() => onAction("finishVerification")}
            style={{ marginTop: 12 }}
          >
            <Text variant="label" style={{ color: tealStrong, fontSize: 12, fontWeight: "800" }}>
              Finish Verification →
            </Text>
          </Pressable>
        ) : null}
      </Surface>

      {model.sections.map((section) => (
        <Stack key={section.title} gap="sm">
          <Text
            variant="label"
            style={{
              fontSize: 12,
              fontWeight: "800",
              color: muted,
              textTransform: "uppercase",
              letterSpacing: visualTokens.typography.sectionLabelLetterSpacing,
            }}
          >
            {section.title}
          </Text>

          <Surface
            variant="elevated"
            padding="md"
            radius="xl"
            border="default"
            style={{ borderRadius: 14, ...visualTokens.cards.subtleShadow }}
          >
            {section.rows.map((row, index) => (
              <ProfileRowItem
                key={row.key}
                row={row}
                isLast={index === section.rows.length - 1}
                onAction={onAction}
              />
            ))}
          </Surface>
        </Stack>
      ))}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={model.footer.signOutLabel}
        disabled={model.signingOut}
        onPress={() => onAction("signOut")}
        style={({ pressed }) => ({
          borderWidth: 1,
          borderColor: border,
          borderRadius: 12,
          paddingVertical: 13,
          alignItems: "center",
          marginTop: 4,
          opacity: model.signingOut ? 0.6 : pressed ? 0.7 : 1,
        })}
      >
        <Text
          variant="label"
          style={{ color: theme.colors.status.error, fontSize: 13.5, fontWeight: "800" }}
        >
          {model.footer.signOutLabel}
        </Text>
      </Pressable>

      <Text variant="bodySmall" align="center" style={{ color: muted, fontSize: 10.5 }}>
        {model.footer.versionLabel}
      </Text>
    </Stack>
  );
}
