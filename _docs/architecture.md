# Architecture Overview

Deem converts prepaid gift card value into XRP, then off-ramps the value to a linked bank account.

## Apps

### Backend

Location:

```txt
backend/
```

Core stack:

```txt
Fastify
TypeScript
Prisma 7
PostgreSQL
BullMQ
Redis
Zod
JWT
```

Primary responsibilities:

- authentication
- gift card registration
- quote creation
- conversion creation
- conversion processing
- timeline/event recording
- wallet/ledger bookkeeping
- bank linking
- payout resume
- admin tooling
- queue monitoring
- provider abstraction

### Mobile

Location:

```txt
mobile/
```

Core stack:

```txt
Expo
React Native
TypeScript
Expo Router
Vitest
```

Primary responsibilities:

- sign in
- gift card flow
- quote confirmation
- bank linking
- conversion status
- grouped timeline
- receipt summary
- activity feed
- admin lookup/search/detail/event log

## Core Flow

```txt
User signs in
↓
User registers gift card
↓
Backend checks/records balance
↓
Backend creates quote
↓
User accepts quote
↓
Backend creates conversion
↓
Worker processes conversion
↓
Conversion timeline updates
↓
If bank is missing, conversion pauses at PAYOUT_PENDING
↓
User links bank
↓
Payout resumes
↓
Conversion completes
```

## Conversion Statuses

```txt
CREATED
BALANCE_VERIFIED
QUOTED
USER_CONFIRMED
VALUE_CAPTURE_PENDING
VALUE_CAPTURED
XRP_PURCHASE_PENDING
XRP_PURCHASED
OFFRAMP_PENDING
PAYOUT_PENDING
COMPLETED
FAILED
CANCELED
```

## Event Timeline

Conversion events are stored in:

```txt
ConversionEvent
```

Common event types:

```txt
STATUS_CHANGED
PROVIDER_CALL
STEP_DONE_KYC
STEP_DONE_VALUE_CAPTURE
STEP_DONE_XRP_BUY
STEP_DONE_XRP_SELL
STEP_DONE_PAYOUT
LEDGER
WAITING_FOR_BANK
BANK_ATTACHED
FAILED
JOB_FAILED
JOB_COMPLETED
ADMIN_REQUEUE
```

Mobile groups these events into user-friendly milestones while admin tools expose raw/reconciliation views.
