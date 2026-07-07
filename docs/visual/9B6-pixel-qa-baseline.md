# 9B6.8 Pixel QA Baseline

## Purpose

9B6.1 through 9B6.7 established the first-pass visual system:

- shared 9B6 visual tokens
- neutral app shell background
- bottom navigation contract
- Home pixel pass
- Cards pixel pass
- Wallet pixel pass
- Activity pixel pass
- Profile pixel pass

This document starts the second phase: measured visual QA.

From this point forward, pixel work should follow this loop:

```txt
SSOT mock → device screenshot → visual diff notes → focused patch → repeat
```

The goal is to stop broad visual guessing and move toward exact screen-by-screen corrections.

## Pixel QA standard

A screen is not considered visually matched until it passes all relevant checks:

- safe-area behavior
- app background
- header position
- top spacing
- horizontal padding
- section spacing
- primary card shape
- primary card color
- secondary card shape
- row height
- icon scale
- text hierarchy
- CTA position
- bottom navigation spacing
- scroll bounce background
- empty/loading/error state consistency
- SSOT copy preservation

## Global app shell checks

| Area            | Expected                                                           |
| --------------- | ------------------------------------------------------------------ |
| Background      | Pure white `#FFFFFF` across root, native/system, scroll, safe area |
| Pull-down       | No grey/blue background visible during bounce                      |
| Bottom filler   | No grey strip below short content                                  |
| Bottom tabs     | Exactly `Home`, `Cards`, `Wallet`, `Activity`, `Profile`           |
| Add Card        | Flow/CTA only, not bottom tab                                      |
| Withdraw        | Wallet stack flow only, not bottom tab                             |
| Admin Tools     | Visible under Profile → Developer only                             |
| Admin token     | Exact `Admin Tools` preserved                                      |
| Event Log token | Exact `Event Log` preserved                                        |

## Device QA process

For each screen:

1. Open the SSOT mock.
2. Take a fresh iPhone Expo Go screenshot.
3. Compare screenshot against the relevant checklist below.
4. Write a concise diff list.
5. Patch only the listed deltas.
6. Re-run:

```bash
npm run ssot:qa
```

7. Re-check on device.

## Screenshot naming convention

Use this naming pattern for manual screenshots:

```txt
docs/visual/screenshots/9B6/<screen>-device-pass-2.png
docs/visual/screenshots/9B6/<screen>-diff-notes-pass-2.md
```

Examples:

```txt
docs/visual/screenshots/9B6/home-device-pass-2.png
docs/visual/screenshots/9B6/wallet-diff-notes-pass-2.md
```

## Acceptance language

Use this status vocabulary:

| Status      | Meaning                                         |
| ----------- | ----------------------------------------------- |
| Pass        | Matches SSOT expectation                        |
| Minor       | Slight mismatch; acceptable unless repeated     |
| Needs patch | Visible mismatch requiring code change          |
| Blocked     | Cannot verify due to runtime/network/test issue |

## Home checklist

| Check             | Expected                                      | Status |
| ----------------- | --------------------------------------------- | ------ |
| Header            | Greeting/name + avatar aligned with SSOT      | TBD    |
| Top spacing       | Not cramped; not drifting down                | TBD    |
| Hero card         | Deep navy/gradient financial card             | TBD    |
| Balance amount    | `$382.44` dominant; `14.28 XRP` secondary     | TBD    |
| Chart             | Small rising chart, right-side visual balance | TBD    |
| Quick Actions     | Add card, Convert, Withdraw, Scan             | TBD    |
| Action cards      | Equal rhythm, tap targets, rounded surfaces   | TBD    |
| Recent Conversion | Visa row visible and not generic feed         | TBD    |
| In-progress card  | Amazon row with ETA/progress                  | TBD    |
| Scroll background | No grey/blue bounce                           | TBD    |
| Bottom tabs       | Five-tab shell only                           | TBD    |

## Cards checklist

| Check               | Expected                           | Status |
| ------------------- | ---------------------------------- | ------ |
| Header              | `My Cards` plus action upper-right | TBD    |
| No wrapper drift    | No large Saved Cards wrapper       | TBD    |
| No primary refresh  | Refresh is not primary UI          | TBD    |
| Card surfaces       | Dark brand-card style              | TBD    |
| Card radius         | Matches 9B6 hero/card radius       | TBD    |
| Brand hierarchy     | Brand primary, metadata secondary  | TBD    |
| Balance hierarchy   | Balance dominant and right-aligned | TBD    |
| Convert CTA         | Aligned and consistent             | TBD    |
| Expired state       | Best Buy subdued but readable      | TBD    |
| Empty/loading/error | Same radius/surface family         | TBD    |

## Wallet checklist

| Check             | Expected                                      | Status |
| ----------------- | --------------------------------------------- | ------ |
| Header            | `Wallet` with eye/visibility action           | TBD    |
| Hero card         | Deep navy total balance card                  | TBD    |
| XRP amount        | `145.28 XRP` dominant                         | TBD    |
| USD amount        | `$382.44 USD` secondary                       | TBD    |
| Chart             | Small visual chart mark present               | TBD    |
| Actions           | Deposit, Withdraw, Send                       | TBD    |
| Action sizing     | Consistent touch targets                      | TBD    |
| Linked accounts   | Chase Checking primary, Wells Fargo secondary | TBD    |
| XRP rows          | Available, In Conversions                     | TBD    |
| Scroll/background | No grey on bounce or bottom                   | TBD    |

## Activity checklist

| Check            | Expected                                   | Status |
| ---------------- | ------------------------------------------ | ------ |
| Header           | `Activity` top aligned                     | TBD    |
| Filters          | All, Completed, Pending, Failed            | TBD    |
| Filter selection | Selected state clear but not heavy         | TBD    |
| Grouping         | Today and Yesterday sections               | TBD    |
| Row title        | Gift card/withdraw/received label readable | TBD    |
| Row time         | Time only; date belongs to section         | TBD    |
| Status           | Completed/Processing/Failed clear          | TBD    |
| Amount           | XRP amounts right-aligned                  | TBD    |
| Failed amount    | `0 XRP` and failed state clear             | TBD    |
| Row density      | Not too tall/heavy                         | TBD    |

## Profile checklist

| Check        | Expected                                                                    | Status |
| ------------ | --------------------------------------------------------------------------- | ------ |
| Header       | `Profile` top aligned                                                       | TBD    |
| Identity     | Avatar, Aaron Johnson, email                                                | TBD    |
| Verification | `Verified` visible and calm                                                 | TBD    |
| Rows         | Settings, Banks & Payouts, Notifications, Security, Help Center, About Deem | TBD    |
| Row rhythm   | Clear but not too card-heavy                                                | TBD    |
| Developer    | Visible section present                                                     | TBD    |
| Admin Tools  | Exact row visible                                                           | TBD    |
| Footer copy  | Profile → Developer copy preserved                                          | TBD    |
| Session      | Sign Out visible and usable                                                 | TBD    |

## Add Card checklist

| Check         | Expected                         | Status |
| ------------- | -------------------------------- | ------ |
| Tabs          | Scan/manual tabs                 | TBD    |
| Scan frame    | Reticle/card frame aligned       | TBD    |
| CTA           | `Scan Card` visible              | TBD    |
| Manual option | `Enter details manually` visible | TBD    |
| Flow status   | Add Card is not bottom tab       | TBD    |

## Quote checklist

| Check          | Expected                                 | Status |
| -------------- | ---------------------------------------- | ------ |
| Header         | `Your Quote`                             | TBD    |
| Receive amount | `You Receive (est.) 117.83 XRP` dominant | TBD    |
| Rate           | Exchange rate visible                    | TBD    |
| Fee            | Processing fee visible                   | TBD    |
| Net receive    | Net receive clear                        | TBD    |
| CTA            | Continue aligned                         | TBD    |

## Confirm Conversion checklist

| Check              | Expected                    | Status |
| ------------------ | --------------------------- | ------ |
| Source/destination | Pay card → receive bank     | TBD    |
| ETA                | `3–5 minutes` visible       | TBD    |
| CTA                | `Confirm & Convert`         | TBD    |
| Risk/copy          | Calm financial confirmation | TBD    |

## Processing checklist

| Check            | Expected                   | Status |
| ---------------- | -------------------------- | ------ |
| Progress         | 72% ring/progress state    | TBD    |
| Checklist        | Steps visible and readable | TBD    |
| Motion/readiness | No crowded state           | TBD    |

## Conversion Complete checklist

| Check       | Expected                               | Status |
| ----------- | -------------------------------------- | ------ |
| Success     | Checkmark success treatment            | TBD    |
| Amount      | `117.83 XRP` dominant                  | TBD    |
| CTAs        | View Receipt, Back to Home             | TBD    |
| Visual tone | Positive but financial, not cartoonish | TBD    |

## Receipt checklist

| Check   | Expected                                                | Status |
| ------- | ------------------------------------------------------- | ------ |
| Status  | `Completed`                                             | TBD    |
| Amount  | `117.83 XRP`                                            | TBD    |
| Details | From, To, Date, Transaction ID                          | TBD    |
| CTAs    | Share Receipt, Back to Home, View Status, Start Another | TBD    |

## Withdraw checklist

| Check     | Expected                       | Status |
| --------- | ------------------------------ | ------ |
| Balance   | Available balance `145.28 XRP` | TBD    |
| Amount    | USD `50.00`                    | TBD    |
| Shortcuts | Percentage shortcuts           | TBD    |
| Bank      | Bank destination clear         | TBD    |
| Estimate  | XRP estimate visible           | TBD    |
| CTA       | Review Withdrawal              | TBD    |

## Admin Tools checklist

| Check          | Expected                           | Status |
| -------------- | ---------------------------------- | ------ |
| Entry          | Available from Profile → Developer | TBD    |
| Search         | Search Conversions                 | TBD    |
| Events         | Exact `Event Log` token            | TBD    |
| Reconciliation | Reconciliation                     | TBD    |
| Health         | System Health                      | TBD    |
| Not a tab      | Admin Tools not in bottom nav      | TBD    |

## Second-pass patch queue

After this baseline, use focused visual diff patches:

```txt
9B6.9 Home Visual Diff Pass 2
9B6.10 Cards Visual Diff Pass 2
9B6.11 Wallet Visual Diff Pass 2
9B6.12 Activity Visual Diff Pass 2
9B6.13 Profile Visual Diff Pass 2
9B6.14 Add Card Visual Diff Pass 2
9B6.15 Quote / Confirm / Processing Visual Diff Pass 2
9B6.16 Complete / Receipt Visual Diff Pass 2
9B6.17 Withdraw Visual Diff Pass 2
9B6.18 Admin Tools Visual Diff Pass 2
9B6.19 Token Consolidation After Visual Diff
9B6.20 Final Pixel QA Signoff
```
