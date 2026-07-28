import { apiFetch } from "@/src/lib/api";

export type GetRateInput = {
  token: string;
};

export type RateResponse = {
  xrpUsdRate: number;
};

export async function getRate({ token }: GetRateInput) {
  return apiFetch<RateResponse>("/rates", {
    method: "GET",
    token,
  });
}
