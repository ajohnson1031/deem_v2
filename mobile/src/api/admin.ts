import { apiFetch } from "@/src/lib/api";
import type { Money } from "@/src/lib/contracts";

export type AdminConversionEventDto = {
  id: string;
  type: string;
  payload?: unknown;
  createdAt?: string;
};

export type AdminConversionDetailDto = {
  id: string;
  userId: string;
  giftCardId: string;
  bankAccountId?: string | null;
  quoteId?: string | null;
  status: string;
  failureReason?: string | null;
  createdAt?: string;
  updatedAt?: string;
  sourceAmount?: Money;
  fees?: Money;
  netAmount?: Money;
  xrpAmount?: number | string | null;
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
    status?: string;
  } | null;
  bankAccount?: {
    id: string;
    provider?: string | null;
    last4?: string | null;
  } | null;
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
  });
}
