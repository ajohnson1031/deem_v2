import { apiFetch } from "@/src/lib/api";
import type { WithdrawalListResponse, WithdrawalResponse } from "@/src/lib/contracts";

export type CreateWithdrawalInput = {
  token: string;
  body: {
    xrpAmount: number;
    bankAccountId: string;
  };
};

export type GetWithdrawalInput = {
  token: string;
  withdrawalId: string;
};

export type ListWithdrawalsInput = {
  token: string;
};

export async function createWithdrawal({ token, body }: CreateWithdrawalInput) {
  return apiFetch<WithdrawalResponse>("/withdrawals", {
    method: "POST",
    token,
    body,
  });
}

export async function getWithdrawal({ token, withdrawalId }: GetWithdrawalInput) {
  return apiFetch<WithdrawalResponse>(`/withdrawals/${withdrawalId}`, {
    method: "GET",
    token,
  });
}

export async function listWithdrawals({ token }: ListWithdrawalsInput) {
  return apiFetch<WithdrawalListResponse>("/withdrawals", {
    method: "GET",
    token,
  });
}
