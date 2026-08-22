export type Money = {
  cents: number;
  currency: string;
};

export type KycStatus = "NOT_STARTED" | "PENDING" | "VERIFIED" | "REJECTED";

export type VerifyAuthResponse = {
  token: string;
  user: {
    id: string;
    kycStatus?: KycStatus | null;
    firstName?: string | null;
    lastName?: string | null;
    isNewAccount: boolean;
  };
};

export type UpdateProfileResponse = {
  user: {
    id: string;
    firstName: string | null;
    lastName: string | null;
    email: string | null;
  };
};

export type KycStatusResponse = {
  status: KycStatus;
  rejectionReason?: string | null;
  displayStatus: string;
  isTerminal: boolean;
};

export type WalletDto = {
  id: string;
  xrpDrops?: number;
  xrp?: number | string;
};

export type BalanceResponse = {
  wallet?: WalletDto;
};

export type GiftCardDto = {
  id: string;
  type?: "OPEN_LOOP" | "STORE";
  brand?: string | null;
  last4?: string | null;
  status?: "ACTIVE" | "DISABLED";
  balanceUsd?: number;
  balanceCents?: number | null;
  createdAt?: string;
};

export type GiftCardCreateResponse = {
  giftCard: GiftCardDto;
};

export type GiftCardListResponse = {
  giftCards: GiftCardDto[];
};

export type GiftCardBalanceResponse = {
  giftCard?: GiftCardDto;
  balance?: {
    cents?: number;
    currency?: string;
  };
  balanceCents?: number;
  balanceUsd?: number;
  ui?: {
    subtitle?: string;
  };
};

export type QuoteDto = {
  id: string;
  inputCents?: number;
  outputXrp?: number;
};

export type QuoteUiDto = {
  subtitle?: string;
  feeLabel?: string;
  rateLabel?: string;
  totalLabel?: string;
};

export type QuoteResponse = {
  quote: QuoteDto;
  ui?: QuoteUiDto;
};

export type CreateConversionResponse = {
  conversion: {
    id: string;
  };
};

export type BankAccountDto = {
  id: string;
  provider?: string;
  displayLabel?: string;
  masked?: string;
  isPrimary?: boolean;
  status?: "ACTIVE" | "DISABLED";
  createdAt?: string;
};

export type BankAccountsResponse =
  | {
      accounts: BankAccountDto[];
    }
  | BankAccountDto[];

export type LinkStartResponse = {
  linkToken: string;
};

export type LinkCompleteResponse = {
  bankAccount: BankAccountDto;
  displayLabel?: string;
  masked?: string;
};

export type ActivityGiftCardDto = {
  id?: string;
  brand?: string | null;
  last4?: string | null;
  type?: string | null;
};

export type ActivityBankAccountDto = {
  id?: string;
  provider?: string | null;
  last4?: string | null;
};

export type ActivityItem = {
  id?: string;
  conversionId?: string;
  kind?: "conversion" | "withdrawal";
  type?: string;
  status?: string;
  displayStatus?: string;
  displaySubtitle?: string;
  processingPercent?: number | null;
  percentComplete?: number | null;
  currentStage?: string | null;
  nextAction?: "LINK_BANK" | null;
  estimatedCompletionMinutes?: number | null;
  requiresBank?: boolean;
  isTerminal?: boolean;
  failureReason?: string | null;

  createdAt?: string;
  updatedAt?: string;

  sourceAmount?: { cents?: number; currency?: string };
  netAmount?: { cents?: number; currency?: string };
  fees?: { cents?: number; currency?: string };

  amount?: { cents?: number; currency?: string };
  xrpAmount?: number | null;

  // Present on every /activity item today (backend/src/modules/activity/routes.ts
  // summarizeConversion) — not (yet) returned by /conversions/:id or
  // /conversions/:id/timeline, so the conversion detail screen can't rely on these.
  giftCard?: ActivityGiftCardDto | null;
  bankAccount?: ActivityBankAccountDto | null;

  title?: string;
  subtitle?: string;
};

export type ActivityResponse = {
  items?: ActivityItem[];
  nextCursor?: string | null;
};

export type ConversionTimelineItem = {
  id?: string;
  type?: string;
  at?: string;
  kind?: string;
  to?: string | null;
  step?: string | null;
  title?: string | null;
  message?: string | null;
  reason?: string | null;
  displayLabel?: string | null;
  bankLabel?: string | null;
  masked?: string | null;
  provider?: string | null;
  op?: string | null;
  result?: string | null;
  providerRef?: string | null;
  error?: string | null;
  action?: string | null;
  amountCents?: number | null;
  details?: any;
  payload?: any;
  [key: string]: any;
};

export type ConversionDto = {
  id: string;
  status: string;

  displayStatus: string;
  displaySubtitle?: string | null;
  processingPercent?: number | null;
  percentComplete?: number | null;
  currentStage?: string | null;
  nextAction?: "LINK_BANK" | null;
  estimatedCompletionMinutes?: number | null;
  requiresBank?: boolean;
  isTerminal?: boolean;

  createdAt?: string;
  updatedAt?: string;

  sourceAmount?: Money;
  fees?: Money;
  netAmount?: Money;

  xrpAmount?: number | null;
  failureReason?: string | null;

  // Not currently populated by /conversions/:id or /conversions/:id/timeline —
  // see the matching note on ActivityItem. Declared here so the detail screen
  // can consume it once the backend adds it, without assuming it's present now.
  giftCard?: ActivityGiftCardDto | null;
  bankAccount?: ActivityBankAccountDto | null;
};

export type WithdrawalDto = {
  id: string;
  status: string;

  displayStatus: string;
  displaySubtitle?: string | null;
  processingPercent?: number | null;
  percentComplete?: number | null;
  currentStage?: string | null;
  estimatedCompletionMinutes?: number | null;
  isTerminal?: boolean;

  createdAt?: string;
  updatedAt?: string;

  xrpAmount: number;
  fees?: Money;
  netAmount?: Money;

  // Withdrawals always resolve their own bank account server-side and
  // compute a displayLabel/masked pair for it (unlike ActivityItem's sparser
  // bankAccount, which doesn't carry those) — so this uses the richer
  // BankAccountDto shape instead.
  bankAccount?: BankAccountDto | null;
  failureReason?: string | null;
};

export type WithdrawalResponse = {
  withdrawal: WithdrawalDto;
  timeline: ConversionTimelineItem[];
};

export type WithdrawalListResponse = {
  items: WithdrawalDto[];
};

export type ConversionTimelineResponse = {
  conversion: ConversionDto;
  timeline: ConversionTimelineItem[];
};
