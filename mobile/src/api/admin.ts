import { apiFetch } from "@/src/lib/api";
import type { Money } from "@/src/lib/contracts";

export type AdminEventCategory =
  | "status"
  | "provider"
  | "ledger"
  | "action"
  | "admin"
  | "error"
  | "job"
  | "step"
  | "misc";

export type AdminConversionProviderFilter = "all" | "giftcard" | "crypto" | "payout";
export type AdminConversionFailureFilter = "all" | "failed_only" | "non_failed";
export type AdminConversionDateRangeFilter = "all" | "today" | "last_7_days" | "last_30_days";

export type AdminConversionEventDto = {
  id: string;
  type: string;
  category?: AdminEventCategory;
  payload?: unknown;
  createdAt?: string;
  provider?: string | null;
  op?: string | null;
  result?: string | null;
  reason?: string | null;
  providerRef?: string | null;
  amountCents?: number | null;
};

export type AdminConversionSearchItemDto = {
  id: string;
  userId: string;
  status: string;
  displayStatus?: string;
  currentStage?: string | null;
  nextAction?: string | null;
  failureReason?: string | null;
  createdAt?: string;
  updatedAt?: string;
  sourceAmount?: Money;
  fees?: Money;
  netAmount?: Money;
  xrpAmount?: number | string | null;
  user?: {
    id: string;
    email?: string | null;
    phone?: string | null;
    kycStatus?: string;
  } | null;
  giftCard?: {
    id: string;
    type?: string;
    brand?: string | null;
    last4?: string | null;
  } | null;
  bankAccount?: {
    id: string;
    provider?: string | null;
    last4?: string | null;
  } | null;
};

export type AdminConversionDetailDto = AdminConversionSearchItemDto & {
  giftCardId: string;
  bankAccountId?: string | null;
  quoteId?: string | null;
  ui?: {
    displayStatus?: string;
    displaySubtitle?: string;
    processingPercent?: number;
    percentComplete?: number;
    requiresBank?: boolean;
    isTerminal?: boolean;
    currentStage?: string;
    nextAction?: string | null;
    estimatedCompletionMinutes?: number | null;
  };
  quote?: {
    id: string;
    balanceUsd?: number;
    xrpEstimate?: number | string | null;
    expiresAt?: string;
  } | null;
  events: AdminConversionEventDto[];
};

export type AdminConversionDetailResponse = {
  conversion: AdminConversionDetailDto;
};

export type AdminConversionEventsResponse = {
  conversion: {
    id: string;
    status: string;
    failureReason?: string | null;
  };
  category: AdminEventCategory | "all";
  summary: Partial<Record<AdminEventCategory, number>>;
  items: AdminConversionEventDto[];
};

export type AdminConversionSearchResponse = {
  query: string;
  status: string;
  provider: AdminConversionProviderFilter;
  failure: AdminConversionFailureFilter;
  dateRange: AdminConversionDateRangeFilter;
  count: number;
  items: AdminConversionSearchItemDto[];
};

export async function getAdminConversionDetail({
  token,
  conversionId,
}: {
  token: string;
  conversionId: string;
}) {
  return apiFetch<AdminConversionDetailResponse>(`/admin/conversions/${conversionId}`, {
    method: "GET",
    token,
    headers: {
      "x-admin-key": process.env.EXPO_PUBLIC_ADMIN_API_KEY ?? "",
    },
  });
}

export async function getAdminConversionEvents({
  token,
  conversionId,
  category = "all",
}: {
  token: string;
  conversionId: string;
  category?: AdminEventCategory | "all";
}) {
  return apiFetch<AdminConversionEventsResponse>(
    `/admin/conversions/${conversionId}/events?category=${encodeURIComponent(category)}`,
    {
      method: "GET",
      token,
      headers: {
        "x-admin-key": process.env.EXPO_PUBLIC_ADMIN_API_KEY ?? "",
      },
    },
  );
}

export async function searchAdminConversions({
  token,
  query,
  status = "all",
  provider = "all",
  failure = "all",
  dateRange = "all",
}: {
  token: string;
  query: string;
  status?: string;
  provider?: AdminConversionProviderFilter;
  failure?: AdminConversionFailureFilter;
  dateRange?: AdminConversionDateRangeFilter;
}) {
  const params = new URLSearchParams({
    q: query,
    status,
    provider,
    failure,
    dateRange,
  });

  return apiFetch<AdminConversionSearchResponse>(`/admin/search/conversions?${params.toString()}`, {
    method: "GET",
    token,
    headers: {
      "x-admin-key": process.env.EXPO_PUBLIC_ADMIN_API_KEY ?? "",
    },
  });
}
