# Deem

Deem is a mobile-first conversion app for turning gift card value into XRP and preparing payout flows.

## Mobile SSOT QA

The mobile app is currently governed by a screen-level SSOT contract based on the approved mock board.

Run the full mobile QA gate from the repo root:

```bash
npm run ssot:qa -w mobile
```

That command runs:

1. Unit tests
2. Lint
3. Flow QA
4. Design QA
5. Design QA strict

See [`docs/mobile-ssot-qa.md`](docs/mobile-ssot-qa.md) for the runbook, screen contract, and common failure fixes.

## Development

Start the mobile app:

```bash
npm run dev:mobile
```

Start backend and mobile together:

```bash
npm run dev
```

Run mobile tests only:

```bash
npm run test -w mobile
```
