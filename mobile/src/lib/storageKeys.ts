export const STORAGE_KEYS = {
  TOKEN: "deem_token",
  USER_ID: "deem_user_id",
  KYC_STATUS: "deem_kyc_status",
  // Tied to the install, not the account — deliberately not cleared on sign
  // out, so a returning user on the same device never sees the welcome
  // carousel a second time.
  HAS_SEEN_WELCOME: "deem_has_seen_welcome",
  // Persisted (not just in-memory) so a reload or relaunch mid-onboarding
  // — e.g. the app gets backgrounded/killed between Sign In and finishing
  // Create Profile — resumes the right step instead of landing on Home
  // with onboarding silently skipped.
  PENDING_ONBOARDING_STEP: "deem_pending_onboarding_step",
} as const;
