# MVP Demo Guide

This guide walks through a clean Deem MVP demo.

## 1. Start Services

Start Docker/Postgres/Redis.

Then run backend:

```bash
yarn workspace backend dev
```

Run mobile:

```bash
yarn workspace mobile start
```

## 2. Seed Demo Data

```bash
yarn workspace backend seed:demo
```

## 3. Demo User Flow

Show:

1. sign in
2. add gift card
3. quote confirmation
4. conversion status
5. grouped timeline
6. bank-required pause/resume
7. completed receipt/activity

## 4. Demo Admin Flow

Open:

```txt
/(app)/admin/conversions
```

Then show:

1. search conversions
2. filter by failed only
3. open a failed conversion
4. inspect linked records
5. open reconciliation event log
6. filter provider events
7. inspect provider failure payload

## 5. Demo Scenario IDs

Use these in admin lookup/search:

```txt
demo_conv_completed
demo_conv_paused_for_bank
demo_conv_failed_payout
demo_conv_failed_crypto_buy
demo_conv_processing
```

## 6. Useful Failure Demos

Mock deterministic failure:

```bash
MOCK_PROVIDER_SCENARIO=payout_fail yarn workspace backend dev
```

Sandbox preset:

```bash
SANDBOX_PRESET=provider_outage yarn workspace backend dev
```

## 7. MVP Talking Points

Deem currently demonstrates:

- quote-to-conversion flow
- async conversion processing
- provider abstraction
- mock/sandbox provider behavior
- conversion timeline
- bank pause/resume
- failed conversion recovery UX
- wallet/ledger foundation
- admin search/detail/event log
- queue/reliability tooling
- demo seed package
