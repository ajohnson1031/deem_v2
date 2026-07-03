import {
  buildProgressSteps,
  getProgressEta,
  getProgressHeadline,
  getProgressPercent,
  getProgressTone,
  requiresUserAction,
  type ProgressStep,
  type ProgressTone,
} from "@/src/features/conversions";
import type { ConversionDto, ConversionTimelineItem } from "@/src/lib/contracts";

export type ConversionDetailBannerTone = "success" | "warning" | "error" | "info";

export type ConversionDetailBanner = {
  title: string;
  message: string;
  tone: ConversionDetailBannerTone;
};

export type ConversionDetailStateCard = {
  title: string;
  message: string;
  tone: "neutral" | "good" | "warn" | "bad" | "processing";
  primaryLabel?: string;
  secondaryLabel?: string;
};

export type ConversionDetailHero = {
  loading: boolean;
  conversion: ConversionDto | null | undefined;
  headline: string;
  percent: number;
  tone: ProgressTone;
  eta: string | null;
  requiresAction: boolean;
  error?: string | null;
};

export type ConversionDetailModelInput = {
  conversionId: string;
  conversion: ConversionDto | null | undefined;
  timeline: ConversionTimelineItem[];
  loading: boolean;
  error?: string | null;
  showStartedBanner: boolean;
  showBankLinkedBanner: boolean;
};

export type ConversionDetailModel = {
  title: string;
  banners: ConversionDetailBanner[];
  stateCard: ConversionDetailStateCard | null;
  hero: ConversionDetailHero | null;
  steps: ProgressStep[];
  mostRecentEvent: ConversionTimelineItem | null;
  timeline: ConversionTimelineItem[];
  sections: {
    stepsTitle: string;
    stepsDescription: string;
    updatesTitle: string;
    updatesDescription: string;
  };
  actions: {
    canShowDone: boolean;
  };
  flags: {
    hasRenderableConversion: boolean;
    isFailed: boolean;
    isTerminal: boolean;
  };
};

export function createConversionDetailModel({
  conversionId,
  conversion,
  timeline,
  loading,
  error,
  showStartedBanner,
  showBankLinkedBanner,
}: ConversionDetailModelInput): ConversionDetailModel {
  const steps = buildProgressSteps(conversion, timeline);
  const mostRecentEvent = timeline.length ? timeline[timeline.length - 1] : null;

  const isFailed = Boolean(conversion?.failureReason) || conversion?.status === "FAILED";
  const isTerminal = Boolean(conversion?.isTerminal);
  const hasRenderableConversion = Boolean(conversionId && conversion);

  const banners: ConversionDetailBanner[] = [];

  if (showStartedBanner) {
    banners.push({
      title: "Conversion started",
      message:
        "Your quote was accepted and processing has begun. You can follow each step below in real time.",
      tone: "success",
    });
  }

  if (showBankLinkedBanner) {
    banners.push({
      title: "Bank linked and payout resumed",
      message: "Your bank account is attached and the payout flow has continued automatically.",
      tone: "success",
    });
  }

  let stateCard: ConversionDetailStateCard | null = null;

  if (!conversionId) {
    stateCard = {
      title: "Missing conversion",
      message: "We couldn’t find a conversion ID for this screen.",
      tone: "warn",
      primaryLabel: "Go home",
    };
  } else if (!loading && error && !conversion) {
    stateCard = {
      title: "Unable to load conversion",
      message: error,
      tone: "bad",
      primaryLabel: "Try again",
      secondaryLabel: "Go home",
    };
  } else if (!loading && !conversion) {
    stateCard = {
      title: "Conversion unavailable",
      message: "This conversion could not be found or is no longer available.",
      tone: "warn",
      primaryLabel: "Go home",
    };
  }

  return {
    title: "Conversion",
    banners,
    stateCard,
    hero: stateCard
      ? null
      : {
          loading,
          conversion,
          headline: getProgressHeadline(conversion, timeline),
          percent: getProgressPercent(conversion),
          tone: getProgressTone(conversion, timeline),
          eta: getProgressEta(conversion, timeline),
          requiresAction: requiresUserAction(conversion, timeline),
          error,
        },
    steps,
    mostRecentEvent,
    timeline,
    sections: {
      stepsTitle: "Processing steps",
      stepsDescription: "These update automatically as your conversion moves through each stage.",
      updatesTitle: "Updates",
      updatesDescription:
        "Key milestones are grouped for quick review. Raw backend events are still available inside each update.",
    },
    actions: {
      canShowDone: !loading && isTerminal && !isFailed,
    },
    flags: {
      hasRenderableConversion,
      isFailed,
      isTerminal,
    },
  };
}
