# Queues and Workers

Deem uses BullMQ and Redis to process conversions asynchronously.

## Queue

Primary queue:

```txt
conversion
```

Watchdog queue:

```txt
watchdog
```

## Worker Entrypoint

```txt
backend/src/worker.ts
```

The worker starts:

- conversion worker
- watchdog worker

## Conversion Worker

Location:

```txt
backend/src/workers/conversionWorker.ts
```

Main responsibilities:

- ensure KYC
- capture gift card value
- buy XRP
- create wallet ledger credit
- sell/off-ramp XRP
- create wallet ledger debit
- send payout
- pause when bank is missing
- record conversion events
- fail conversion on provider errors

## Watchdog

The watchdog tracks stuck conversions and reliability timing.

Admin tooling can inspect queue stats and failed jobs.

## Useful Admin Endpoints

```txt
GET /admin/queues
GET /admin/queues/:name/jobs
POST /admin/queues/:name/retry-failed
GET /admin/conversions/stuck
POST /admin/conversions/:id/requeue
POST /admin/conversions/:id/fail
```
