import errorCopy from "./adminErrorStateCopy";

export type AdminErrorScope = "search" | "detail" | "events" | "auth";

export function adminErrorMessage(error: string | null | undefined, scope: AdminErrorScope) {
  if (error && error.trim().length > 0) return error;

  return errorCopy[scope].fallbackMessage;
}
