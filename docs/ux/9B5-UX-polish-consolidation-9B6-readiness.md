# 9B5.34 UX Polish Consolidation + 9B6 Readiness Checklist

## Status

9B5 UX/copy polish is now complete enough to move into pixel perfection.

This phase tightened the core product journey, reduced SSOT drift, preserved locked product tokens, and clarified the primary user-facing states across:

- Home
- Cards
- Add Card
- Quote
- Confirm Conversion
- Processing
- Conversion Complete
- Receipt
- Withdraw
- Wallet
- Activity
- Profile
- Admin Tools

## Locked UX structure

The app should continue to follow this structure:

- Bottom tabs are exactly:
  - Home
  - Cards
  - Wallet
  - Activity
  - Profile
- Add Card remains a CTA/flow, not a bottom tab.
- Withdraw remains a Wallet flow, not a bottom tab.
- Admin Tools remain visible under:
  - Profile → Developer
- Admin Tools must preserve the exact `Event Log` token.

## Main journey copy status

The main conversion journey is ready for visual polish:

1. Cards
   - Saved gift card cards are actionable.
   - Expired/empty states are clearer.
   - Convert CTAs are state-aware.

2. Add Card
   - Scan/manual entry copy is SSOT-restored.
   - `Manual Entry` and scan `reticle` tokens are preserved.

3. Quote
   - Quote summary is clearer.
   - `Your Quote`, `You Receive`, and `Continue` remain preserved.

4. Confirm Conversion
   - Pay/receive copy is clearer.
   - SSOT tokens are restored:
     - `Pay with`
     - `Receive`
     - `Card Value`
     - `You Receive`
     - `Starting Conversion…`

5. Processing
   - Progress copy is calmer.
   - Checklist and ETA remain visually ready.

6. Conversion Complete
   - Completed terminal state is clearer.
   - Receipt-ready copy is present.
   - `Conversion Complete`, `Completed`, `117.83 XRP`, `Share Receipt`, and `Back to Home` are preserved.

7. Receipt
   - Receipt details are cleaner.
   - Share/copy/native-share states are clearer.
   - Recovery states are clearer.
   - Locked tokens remain preserved:
     - `Receipt`
     - `Completed`
     - `From`
     - `To`
     - `Date`
     - `Transaction ID`
     - `Share Receipt`
     - `Back to Home`
     - `View Status`
     - `Start Another`

8. Withdraw
   - Amount validation is clearer.
   - Balance, bank, estimate, and review CTA are ready for visual polish.

9. Wallet
   - Action cards render descriptions and disabled states.
   - Linked account rows are clearer.
   - XRP holdings rows are clearer.
   - Loading/error states are calmer.

10. Profile

- Identity, verification, settings rows, Developer section, and Admin Tools are visually ready.

## Remaining copy debt

These items are intentionally deferred. They should not block pixel perfection.

### Empty states

Some secondary empty states may still benefit from final copy cleanup:

- no cards
- no activity
- no admin search results
- no admin events
- no reconciliation items
- no linked banks if future bank-management screens are expanded

### Error and retry copy

Wallet, receipt, and conversion failure recovery states are improved. Other less-traveled screens may still have generic error text.

### Form validation copy

Withdraw validation is improved. Add Card, Quote, Confirm Conversion, Link Bank, and Bank/Payout screens may need field-level validation copy when those flows are expanded.

### Trust and compliance copy

Future iterations should strengthen copy around:

- bank account access
- read-only permissions
- KYC thresholds
- card capture rules
- payout timing
- funds movement
- why information is required

### Admin operational copy

Admin Tools are visible and SSOT-safe, but each operational module can still be made sharper:

- Search Conversions
- Event Log
- Reconciliation
- System Health

### Terminology audit

Future copy passes should audit and normalize terms like:

- bank
- linked account
- payout account
- destination
- wallet
- XRP Wallet
- conversion
- transaction
- receipt

## 9B6 pixel perfection entry criteria

Move into 9B6 when the following are true:

- `npm run ssot:qa` passes.
- Bottom tab SSOT is preserved.
- Add Card is not a bottom tab.
- Withdraw is not a bottom tab.
- Admin Tools remain visible under Profile → Developer.
- `Event Log` remains present.
- The main user journey renders without broken copy or obvious missing states.
- The visual target remains the SSOT mock: clean light financial UI with deep navy/teal/XRP blue financial cards.

## 9B6 recommended sequence

### 9B6.0 — Pixel Perfection Foundation

- Add/confirm visual readiness notes.
- Identify reusable surfaces/components that need pixel alignment.
- Establish screenshot checklist.

### 9B6.1 — Design Token Audit

- Audit colors, radii, shadows, spacing, typography scale.
- Ensure primary gradients, deep cards, success/info/warning/error colors, and XRP accent are centralized or consistently applied.

### 9B6.2 — App Shell / Background / Spacing Pass

- Global screen padding.
- Light app background.
- Section rhythm.
- Bottom nav proportions.
- Safe area consistency.

### 9B6.3 — Home Pixel Match

- Greeting/header.
- Balance card.
- Quick actions.
- Recent conversion.
- Processing card.

### 9B6.4 — Cards Pixel Match

- Header.
- Plus icon.
- Brand cards.
- Convert CTA alignment.
- Expired card treatment.

### 9B6.5 — Wallet Pixel Match

- Wallet hero card.
- Action cards.
- Linked accounts.
- XRP rows.

### 9B6.6 — Activity Pixel Match

- Filters.
- Section headers.
- Timeline rows.
- Status chips.
- Amount alignment.

### 9B6.7 — Profile Pixel Match

- Avatar/identity block.
- Verified badge.
- Settings rows.
- Developer/Admin section.
- Session/footer.

### 9B6.8 — Flow Screens Pixel Match

- Add Card.
- Quote.
- Confirm Conversion.
- Processing.
- Complete.
- Receipt.
- Withdraw.

### 9B6.9 — Final Visual QA / SSOT Lock

- Run SSOT QA.
- Run visual checklist.
- Document remaining visual debt.
- Lock 9B6 as pixel-ready baseline.
