# 9B6.0 Pixel Perfection Foundation

## Goal

9B6 moves Deem from UX/copy-complete to visually polished.

The target is a consistent, mock-aligned mobile financial product with:

- clean light background
- soft section rhythm
- deep navy/teal/XRP hero cards
- consistent rounded cards
- disciplined spacing
- clear hierarchy
- tactile action cards
- calm status chips
- predictable bottom navigation
- visually coherent flow screens

## Source of truth

The visual SSOT remains the approved Deem mock.

Global visual direction:

- clean light financial app
- soft sky/white app background
- deep navy financial hero surfaces
- teal/XRP-blue accents
- rounded, elevated cards
- compact, readable financial rows
- friendly but serious fintech tone

Locked bottom tabs:

- Home
- Cards
- Wallet
- Activity
- Profile

Hard constraints:

- Add Card is a CTA/flow, not a bottom tab.
- Withdraw is a Wallet flow, not a bottom tab.
- Admin Tools are visible under Profile → Developer.
- Admin Tools must preserve `Event Log`.
- Pixel work must not rename locked SSOT labels without a deliberate copy patch.

## Pixel QA checklist

Use this checklist for every 9B6 screen patch.

### Global

- [ ] Screen uses correct light background.
- [ ] Safe area spacing feels consistent.
- [ ] Top header aligns with mock.
- [ ] Page padding is consistent.
- [ ] Section vertical rhythm is consistent.
- [ ] Card radius is consistent.
- [ ] Card padding is consistent.
- [ ] Shadows/borders are subtle and consistent.
- [ ] Text hierarchy is clear.
- [ ] Primary CTA is visually obvious.
- [ ] Secondary CTA does not overpower.
- [ ] Disabled state is visibly different.
- [ ] Badge/status chips are readable.
- [ ] No locked SSOT labels were renamed.

### Bottom navigation

- [ ] Exactly five tabs render.
- [ ] Tab order is Home, Cards, Wallet, Activity, Profile.
- [ ] Add Card is not present as a tab.
- [ ] Withdraw is not present as a tab.
- [ ] Admin is not present as a tab.
- [ ] Active tab state is clear.
- [ ] Bottom nav height and padding feel native.

### Financial cards

- [ ] Deep hero card background matches design direction.
- [ ] Main amount is dominant.
- [ ] Secondary amount is subordinate.
- [ ] Chart/sparkline treatment is subtle.
- [ ] Card title/label spacing is consistent.
- [ ] Accent colors are not overused.

### Lists and rows

- [ ] Row labels are readable.
- [ ] Row values align consistently.
- [ ] Helper copy wraps cleanly.
- [ ] Icons/glyphs do not feel noisy.
- [ ] Row separators or spacing are consistent.
- [ ] Touch targets feel large enough.

### Flow screens

- [ ] Step context is clear.
- [ ] Current task is visually dominant.
- [ ] Summary/estimate rows are easy to scan.
- [ ] Warning/trust copy is visible but calm.
- [ ] Primary next action is obvious.
- [ ] Back/cancel action is secondary.

## 9B6 patch plan

### 9B6.0 — Pixel Perfection Foundation

Current patch. Establishes the checklist and execution plan.

### 9B6.1 — Design Token Audit

Audit and centralize/confirm colors, gradients, spacing, radius, border, shadow/elevation, typography scale, and status tones.

### 9B6.2 — App Shell Pixel Pass

Polish app background, root screen padding, shared scaffold spacing, bottom nav sizing, tab icon/label rhythm, and safe area layout.

### 9B6.3 — Home Pixel Match

Polish greeting/header, avatar placement, total balance card, sparkline/chart treatment, quick actions, recent conversion, and conversion in progress.

### 9B6.4 — Cards Pixel Match

Polish My Cards header, plus icon placement, gift card surfaces, brand row hierarchy, balance/status treatment, Convert CTA, and expired card style.

### 9B6.5 — Wallet Pixel Match

Polish Wallet hero card, action cards, linked accounts, XRP holdings rows, and loading/error recovery surfaces.

### 9B6.6 — Activity Pixel Match

Polish filters, Today/Yesterday grouping, row icon/status/amount alignment, completed/processing/failed treatment, and chronological scanability.

### 9B6.7 — Profile Pixel Match

Polish profile header, avatar card, Verified badge, settings rows, Developer/Admin section, and session/footer.

### 9B6.8 — Flow Screens Pixel Match

Polish Add Card, Quote, Confirm Conversion, Processing, Complete, Receipt, and Withdraw.

### 9B6.9 — Final Visual QA + SSOT Lock

Run full QA and document remaining visual debt.

## Definition of done for 9B6

9B6 is complete when:

- all main tabs visually match the approved direction
- all conversion flow screens are visually coherent
- bottom nav is locked
- global spacing/radius/type rhythm is consistent
- SSOT QA passes
- no major visual regression exists between screens
- remaining work is documented as intentional visual debt

## Rules for 9B6 patching

- Patch one visual area at a time.
- Prefer shared tokens/components over one-off inline styling.
- Do not rename locked copy during pixel patches.
- If a visual issue exposes a copy issue, document it or make a small explicit copy patch.
- Keep patches reviewable.
- Run `npm run ssot:qa` after each patch.
