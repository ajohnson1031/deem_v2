# Demo Seed Data

The demo seed package creates deterministic records for MVP demos and QA.

## Run

Make sure Docker/Postgres is running, then:

```bash
yarn workspace backend seed:demo
```

## Demo User

```txt
demo_user_primary
demo@deem.local
+15555550100
```

## Demo Gift Card

```txt
demo_gc_visa_1234
Visa •••• 1234
```

## Demo Bank

```txt
demo_bank_checking_6789
mock_plaid •••• 6789
```

## Demo Conversions

```txt
demo_conv_completed
demo_conv_paused_for_bank
demo_conv_failed_payout
demo_conv_failed_crypto_buy
demo_conv_processing
```

## What They Exercise

### Completed

```txt
demo_conv_completed
```

Validates:

- completed conversion UI
- receipt summary
- admin detail
- event log

### Paused for Bank

```txt
demo_conv_paused_for_bank
```

Validates:

- PAYOUT_PENDING without bank
- bank-required UX
- resume payout flow

### Failed Payout

```txt
demo_conv_failed_payout
```

Validates:

- payout failure copy
- recovery UX
- admin reconciliation/provider event views

### Failed Crypto Buy

```txt
demo_conv_failed_crypto_buy
```

Validates:

- crypto provider failure copy
- recovery UX
- failed provider event grouping

### Processing

```txt
demo_conv_processing
```

Validates:

- in-progress status UI
- progress/timeline views
