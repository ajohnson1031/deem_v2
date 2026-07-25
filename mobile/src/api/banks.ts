import { apiFetch } from "@/src/lib/api";
import type {
  BankAccountsResponse,
  LinkCompleteResponse,
  LinkStartResponse,
} from "@/src/lib/contracts";

export type GetBankAccountsInput = {
  token: string;
};

export type StartBankLinkInput = {
  token: string;
};

export type CompleteBankLinkInput = {
  token: string;
  body?: {
    provider?: string;
    providerRef?: string;
    last4?: string;
  };
};

export type CreatePayoutInput = {
  token: string;
  body: {
    conversionId: string;
    bankAccountId: string;
  };
};

export type UnlinkBankAccountInput = {
  token: string;
  id: string;
};

export async function getBankAccounts({ token }: GetBankAccountsInput) {
  return apiFetch<BankAccountsResponse>("/bank/accounts", {
    method: "GET",
    token,
  });
}

export async function unlinkBankAccount({ token, id }: UnlinkBankAccountInput) {
  return apiFetch<LinkCompleteResponse>(`/bank/accounts/${id}/unlink`, {
    method: "POST",
    token,
    body: {},
  });
}

export async function startBankLink({ token }: StartBankLinkInput) {
  return apiFetch<LinkStartResponse>("/bank/link/start", {
    method: "POST",
    token,
  });
}

export async function completeBankLink({ token, body }: CompleteBankLinkInput) {
  return apiFetch<LinkCompleteResponse>("/bank/link/complete", {
    method: "POST",
    token,
    // No hardcoded provider/last4 here — leaving the body empty lets the
    // backend rotate through distinct mock institutions per link, instead
    // of every mock link producing an identical "Mock Bank" record.
    body: { ...body },
  });
}

export async function setPrimaryBankAccount({ token, id }: UnlinkBankAccountInput) {
  return apiFetch<LinkCompleteResponse>(`/bank/accounts/${id}/primary`, {
    method: "POST",
    token,
    body: {},
  });
}

export async function createPayout({ token, body }: CreatePayoutInput) {
  return apiFetch("/payouts", {
    method: "POST",
    token,
    body,
  });
}
