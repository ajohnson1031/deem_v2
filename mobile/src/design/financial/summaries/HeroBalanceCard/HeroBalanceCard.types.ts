import type { ViewStyle } from "react-native";

export type HeroBalanceCardTone = "up" | "down" | "flat";

export type HeroBalanceCardProps = {
  label: string;
  primaryValue: string;
  // Rendered inline at the primary value's baseline (e.g. "XRP") — used by
  // screens that lead with the crypto amount instead of the fiat amount.
  primaryUnitSuffix?: string;
  secondaryValue?: string;
  tone: HeroBalanceCardTone;
  loading?: boolean;
  minHeight?: number;
  labelFontSize?: number;
  primaryFontSize?: number;
  secondaryFontSize?: number;
  // Omit to render a static (non-tappable) card with no chevron — e.g. when
  // this card is already on the destination screen.
  onPress?: () => void;
  accessibilityLabel?: string;
  style?: ViewStyle;
};
