import { apiFetch } from "@/src/lib/api";
import type { KycStatusResponse } from "@/src/lib/contracts";

export type SubmitKycInput = {
  token: string;
  body: {
    legalName: string;
    dateOfBirth: string;
    addressLine: string;
    ssnLast4: string;
    idFrontRef?: string;
    idBackRef?: string;
  };
};

export type GetKycStatusInput = {
  token: string;
};

export async function submitKyc({ token, body }: SubmitKycInput) {
  return apiFetch<KycStatusResponse>("/kyc", {
    method: "POST",
    token,
    body,
  });
}

export async function getKycStatus({ token }: GetKycStatusInput) {
  return apiFetch<KycStatusResponse>("/kyc", {
    method: "GET",
    token,
  });
}
