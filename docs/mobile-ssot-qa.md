# Mobile SSOT QA Runbook

The mobile app is locked to the approved SSOT mock board. The purpose of the SSOT gate is to prevent future feature work from drifting away from the intended product shape.

## One-command gate

Run this from the repo root:

```bash
npm run ssot:qa
```

The command delegates to the mobile workspace SSOT gate and runs, in order:

1. `npm run test`
2. `npm run lint`
3. `npm run flow:qa`
4. `npm run design:qa`
5. `npm run design:qa:strict`

The runner stops on the first failure so the first broken layer is easy to fix.

## CI

GitHub Actions runs the same command in:

```text
.github/workflows/mobile-ssot-qa.yml
```

The CI workflow runs for mobile-related PRs and pushes to `main` / `master`.

## Final hardening coverage

The last hardening bundle locks the remaining guardrails in tests:

```text
src/navigation/__tests__/navigation.ssot.test.ts
src/__tests__/scenarioCoverage.ssot.test.ts
```

These tests protect:

```text
bottom nav order
stack-flow exclusions from bottom nav
Admin Tools remaining secondary under Profile → Developer
dynamic route object builders
Storybook scenario coverage for core SSOT screens
forbidden stale Admin Tools hidden-access copy
```

## SSOT screen contract

### Bottom navigation

The bottom navigation order is fixed:

```text
Home · Cards · Wallet · Activity · Profile
```

Do not add stack-flow screens to the bottom nav.

Stack-flow screens include:

```text
Add Card
Quote
Confirm Conversion
Processing
Conversion Complete
Receipt
Link Bank
Withdraw
Admin Tools
Admin Search
Admin Detail
Admin Events
```

### Home

Home must preserve:

```text
Good morning,
Aaron
Total Balance
Quick Actions: Add Card, Convert, Withdraw, Scan
Recent Conversion
Conversion in Progress
```

Home should not become the full activity history screen. Activity owns full history.

### Cards

Cards must preserve:

```text
My Cards
upper-right add icon
Visa
Amazon
Target
Best Buy
Balance
Convert
Expired
```

Cards must not reintroduce a large primary Add Card wrapper or Saved Cards wrapper.

### Wallet

Wallet must preserve:

```text
Wallet
Total Balance
145.28 XRP
Deposit
Withdraw
Send
Linked Accounts
Chase
Wells Fargo
Available
In Conversions
```

### Activity

Activity must preserve:

```text
Activity
All
Completed
Pending
Failed
Today
Yesterday
```

### Profile

Profile must preserve:

```text
Aaron Johnson
Verified
Settings
Banks & Payouts
Notifications
Security
Help Center
About Deem
Developer
Admin Tools
```

Admin Tools is secondary under Profile → Developer. It is not a bottom nav tab.

### Add Card

Add Card must preserve:

```text
Add Card
Scan Card
Manual Entry
reticle / scan frame
Enter details manually
```

### Quote

Quote must preserve:

```text
Your Quote
You Receive (est.)
Exchange Rate
Processing Fee
Net Receive
Continue
```

### Confirm Conversion

Confirm Conversion must preserve:

```text
Confirm Conversion
Pay with
Receive
ETA 3–5 minutes
Confirm & Convert
```

### Processing / Conversion Complete

Processing must preserve:

```text
Processing
72%
Checklist
Back to Home
Start Another
```

Complete must preserve:

```text
Conversion Complete
Completed
XRP received
View Receipt
Back to Home
```

### Receipt

Receipt must preserve:

```text
Receipt
Completed
From
To
Date
Transaction ID
Share Receipt
```

### Link Bank

Link Bank must preserve:

```text
Link Bank
Connect securely
Read-only connection
Credentials stay private
Fast payout setup
What happens next
```

### Admin Tools

Admin Tools must preserve:

```text
Admin Tools
Search Conversions
Event Log
Reconciliation
System Health
Profile → Developer
```

It must not use hidden-access or long-press language.

## QA layers

### Unit tests

Unit tests lock model-level contracts and navigation helpers. Use these when a screen’s copy, sections, rows, or route semantics change intentionally.

Common fixes:

```text
Update the model test when the SSOT intentionally changes.
Update the model when the test reveals accidental drift.
Avoid importing React Native component barrels into pure model files.
```

### Flow QA

Flow QA checks route files and navigation contracts.

Common fixes:

```text
If a route was extracted into a scenario, make Flow QA check route + scenario source together.
If a screen moved tabs, update appShell active-tab metadata and tests.
If a stack screen appears in bottom nav, remove it.
```

### Design QA

Design QA checks source-level screen copy and forbidden drift tokens.

Common fixes:

```text
If the mock changed, update design QA contracts.
If a component extraction moved copy, update design QA to inspect the scenario file.
If a forbidden string is internal-only and not visual copy, relax the check narrowly.
```

### Design QA strict

Strict mode should pass before merging SSOT-related changes. Treat failures as either real visual drift or a contract that needs an explicit update.

## Import isolation rule

Pure model files should not import feature barrels that export React Native components.

Prefer direct imports from model-safe helpers:

```ts
// Prefer
import { getProgressEta } from "@/src/features/conversions/progressEta";

// Avoid in model files
import { getProgressEta } from "@/src/features/conversions";
```

This prevents Vitest/Rolldown from trying to parse React Native Flow source during pure model tests.

## Before merging a patch

Run:

```bash
npm run ssot:qa
```

Then commit only the files relevant to the patch.
