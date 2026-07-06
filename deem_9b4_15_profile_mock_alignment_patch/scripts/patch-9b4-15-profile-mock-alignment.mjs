import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function write(rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
  console.log(`patched ${rel}`);
}

write(
  "mobile/src/screens/profile/profile.model.ts",
  `export type ProfileKycStatus = "NOT_STARTED" | "PENDING" | "VERIFIED" | "REJECTED" | null;

export type ProfileActionKey =
  | "settings"
  | "banks"
  | "notifications"
  | "security"
  | "help"
  | "about"
  | "admin"
  | "signOut";

export type ProfileRow = {
  key: ProfileActionKey;
  label: string;
  description: string;
};

export type ProfileModelInput = {
  userId: string | null;
  kycStatus: ProfileKycStatus;
  isAuthenticated: boolean;
  signingOut?: boolean;
};

export type ProfileModel = {
  title: string;
  subtitle: string;
  identity: {
    avatarLabel: string;
    displayName: string;
    userIdLabel: string;
    verificationLabel: string;
    verificationTone: "neutral" | "good" | "warn" | "bad";
  };
  sections: {
    title?: string;
    rows: ProfileRow[];
  }[];
  footer: {
    authLabel: string;
    signOutLabel: string;
  };
  signingOut: boolean;
};

function getAvatarLabel(userId: string | null) {
  if (!userId) return "A";

  const cleaned = userId.replace(/[^a-zA-Z0-9]/g, " ").trim();

  if (!cleaned) return "A";

  const parts = cleaned.split(/\\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return \`\${parts[0][0]}\${parts[1][0]}\`.toUpperCase();
  }

  return cleaned.slice(0, 2).toUpperCase();
}

function getVerification(kycStatus: ProfileKycStatus): {
  verificationLabel: string;
  verificationTone: ProfileModel["identity"]["verificationTone"];
} {
  if (kycStatus === "VERIFIED") {
    return {
      verificationLabel: "Verified",
      verificationTone: "good",
    };
  }

  if (kycStatus === "PENDING") {
    return {
      verificationLabel: "Pending",
      verificationTone: "warn",
    };
  }

  if (kycStatus === "REJECTED") {
    return {
      verificationLabel: "Action needed",
      verificationTone: "bad",
    };
  }

  return {
    verificationLabel: "Not verified",
    verificationTone: "neutral",
  };
}

export function createProfileModel({
  userId,
  kycStatus,
  isAuthenticated,
  signingOut = false,
}: ProfileModelInput): ProfileModel {
  const verification = getVerification(kycStatus);

  return {
    title: "Profile",
    subtitle: "Manage account settings, payout access, and developer tools.",
    identity: {
      avatarLabel: getAvatarLabel(userId),
      displayName: userId ? "Aaron Johnson" : "Deem account",
      userIdLabel: userId ?? "No user ID available",
      verificationLabel: verification.verificationLabel,
      verificationTone: verification.verificationTone,
    },
    sections: [
      {
        rows: [
          {
            key: "settings",
            label: "Settings",
            description: "Account preferences and app defaults.",
          },
          {
            key: "banks",
            label: "Banks & Payouts",
            description: "Linked accounts and payout preferences.",
          },
          {
            key: "notifications",
            label: "Notifications",
            description: "Conversion, payout, and security alerts.",
          },
          {
            key: "security",
            label: "Security",
            description: "Session, device, and verification controls.",
          },
          {
            key: "help",
            label: "Help Center",
            description: "Support resources and troubleshooting.",
          },
          {
            key: "about",
            label: "About Deem",
            description: "Version, legal, and product information.",
          },
        ],
      },
      {
        title: "Developer",
        rows: [
          {
            key: "admin",
            label: "Admin Tools",
            description: "Hidden access for conversion search and event logs.",
          },
        ],
      },
    ],
    footer: {
      authLabel: isAuthenticated ? "Signed in" : "Signed out",
      signOutLabel: signingOut ? "Signing Out..." : "Sign Out",
    },
    signingOut,
  };
}
`,
);

write(
  "mobile/src/scenarios/ProfileScenario/ProfileScenario.types.ts",
  `import type { ProfileActionKey, ProfileModel } from "@/src/screens/profile";

export type ProfileScenarioProps = {
  model: ProfileModel;

  onAction: (action: ProfileActionKey) => void;
};
`,
);

write(
  "mobile/src/scenarios/ProfileScenario/ProfileScenario.tsx",
  `import { Badge, Button, Inline, Stack, Surface, Text } from "@/src/design";

import type { ProfileRow } from "@/src/screens/profile";

import type { ProfileScenarioProps } from "./ProfileScenario.types";

function rowGlyph(row: ProfileRow) {
  if (row.key === "settings") return "⚙";
  if (row.key === "banks") return "⌂";
  if (row.key === "notifications") return "◌";
  if (row.key === "security") return "◇";
  if (row.key === "help") return "?";
  if (row.key === "about") return "i";
  if (row.key === "admin") return "⌘";

  return "•";
}

export function ProfileScenario({ model, onAction }: ProfileScenarioProps) {
  return (
    <Stack gap="lg" style={{ flex: 1 }}>
      <Stack gap="md" style={{ alignItems: "center" }}>
        <Surface variant="elevated" padding="xl" radius="xl" border="default">
          <Text variant="headingMedium" align="center">
            {model.identity.avatarLabel}
          </Text>
        </Surface>

        <Stack gap="xs" style={{ alignItems: "center" }}>
          <Text variant="title" align="center">
            {model.identity.displayName}
          </Text>

          <Text variant="bodySmall" color="secondary" align="center">
            {model.identity.userIdLabel}
          </Text>

          <Badge tone={model.identity.verificationTone}>
            {model.identity.verificationLabel}
          </Badge>
        </Stack>
      </Stack>

      {model.sections.map((section, sectionIndex) => (
        <Stack key={section.title ?? \`section-\${sectionIndex}\`} gap="sm">
          {section.title ? (
            <Text variant="label" color="secondary">
              {section.title}
            </Text>
          ) : null}

          <Surface variant="secondary" padding="md" radius="xl" border="default" gap="xs">
            {section.rows.map((row) => (
              <Inline key={row.key} align="center" justify="space-between" gap="md">
                <Inline align="center" gap="md" style={{ flex: 1 }}>
                  <Surface variant="elevated" padding="sm" radius="lg" border="default">
                    <Text variant="label" align="center">
                      {rowGlyph(row)}
                    </Text>
                  </Surface>

                  <Stack gap="xs" style={{ flex: 1 }}>
                    <Text variant="label">{row.label}</Text>
                    <Text variant="bodySmall" color="secondary">
                      {row.description}
                    </Text>
                  </Stack>
                </Inline>

                <Button variant="secondary" onPress={() => onAction(row.key)}>
                  ›
                </Button>
              </Inline>
            ))}
          </Surface>
        </Stack>
      ))}

      <Surface variant="secondary" padding="lg" radius="xl" border="default" gap="md">
        <Inline align="center" justify="space-between" gap="md">
          <Stack gap="xs" style={{ flex: 1 }}>
            <Text variant="label">Session</Text>
            <Text color="secondary">{model.footer.authLabel}</Text>
          </Stack>

          <Button
            variant="secondary"
            onPress={() => onAction("signOut")}
            disabled={model.signingOut}
          >
            {model.footer.signOutLabel}
          </Button>
        </Inline>
      </Surface>
    </Stack>
  );
}
`,
);

write(
  "mobile/src/scenarios/ProfileScenario/ProfileScenario.stories.tsx",
  `import type { Meta, StoryObj } from "@storybook/react";

import { createProfileModel } from "@/src/screens/profile";

import { ProfileScenario } from "./ProfileScenario";

const noop = () => undefined;

const meta = {
  title: "Scenarios/Profile",
  component: ProfileScenario,
} satisfies Meta<typeof ProfileScenario>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {
  args: {
    model: createProfileModel({
      userId: "aaron.johnson",
      kycStatus: "VERIFIED",
      isAuthenticated: true,
    }),
    onAction: noop,
  },
};

export const PendingKyc: Story = {
  args: {
    model: createProfileModel({
      userId: "aaron.pending",
      kycStatus: "PENDING",
      isAuthenticated: true,
    }),
    onAction: noop,
  },
};

export const Empty: Story = {
  args: {
    model: createProfileModel({
      userId: null,
      kycStatus: null,
      isAuthenticated: false,
    }),
    onAction: noop,
  },
};

export const Error: Story = {
  args: {
    model: createProfileModel({
      userId: "aaron.needs-review",
      kycStatus: "REJECTED",
      isAuthenticated: true,
    }),
    onAction: noop,
  },
};

export const VisualQA: Story = {
  args: {
    model: {
      ...createProfileModel({
        userId: "aaron.johnson.with.an.intentionally.long.identifier",
        kycStatus: "VERIFIED",
        isAuthenticated: true,
        signingOut: true,
      }),
      subtitle:
        "This intentionally long subtitle validates wrapping behavior across the approved profile layout.",
    },
    onAction: noop,
  },
};
`,
);

write(
  "mobile/app/(app)/profile.tsx",
  `import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, View } from "react-native";

import { APP_ROUTES } from "@/src/navigation";
import { ProfileScenario } from "@/src/scenarios";
import { createProfileModel, type ProfileActionKey } from "@/src/screens/profile";
import { useAuth } from "@/src/state/auth";

export default function ProfileScreen() {
  const router = useRouter();
  const { userId, kycStatus, isAuthenticated, signOut } = useAuth();

  const [signingOut, setSigningOut] = useState(false);

  const model = useMemo(
    () =>
      createProfileModel({
        userId,
        kycStatus,
        isAuthenticated,
        signingOut,
      }),
    [isAuthenticated, kycStatus, signingOut, userId],
  );

  async function onAction(action: ProfileActionKey) {
    if (action === "banks") {
      router.push(APP_ROUTES.wallet);
      return;
    }

    if (action === "admin") {
      router.push(APP_ROUTES.adminConversionSearch);
      return;
    }

    if (action === "signOut") {
      setSigningOut(true);

      try {
        await signOut();
        router.replace(APP_ROUTES.auth);
      } finally {
        setSigningOut(false);
      }

      return;
    }

    Alert.alert("Coming soon", "This profile setting will be connected in a later PR.");
  }

  return (
    <View style={{ flex: 1 }}>
      <ProfileScenario model={model} onAction={onAction} />
    </View>
  );
}
`,
);

console.log("\\n9B4.15 profile mock alignment patch applied.");
