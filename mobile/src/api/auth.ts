import { apiFetch } from "@/src/lib/api";
import type { UpdateProfileResponse, VerifyAuthResponse } from "@/src/lib/contracts";

export type VerifyAuthInput = {
  phone: string;
  code: string;
};

export async function verifyAuth({ phone, code }: VerifyAuthInput) {
  return apiFetch<VerifyAuthResponse>("/auth/verify", {
    method: "POST",
    body: { phone, code },
  });
}

export type UpdateProfileInput = {
  token: string;
  body: {
    firstName: string;
    lastName: string;
    email?: string;
  };
};

export async function updateProfile({ token, body }: UpdateProfileInput) {
  return apiFetch<UpdateProfileResponse>("/users/me", {
    method: "PATCH",
    token,
    body,
  });
}
