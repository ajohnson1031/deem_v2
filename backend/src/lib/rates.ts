// src/lib/rates.ts
//
// Shared exchange-rate placeholder. There's no real rate feed anywhere in
// this app yet — gift-card Quotes and Withdrawals both need a USD<->XRP
// rate, so this constant is centralized here rather than each module
// guessing its own number (which would show users two different rates for
// the same currency pair).
export const MOCK_XRP_USD_RATE = 1.5; // 1 USD -> 1.5 XRP
