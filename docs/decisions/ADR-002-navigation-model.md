# ADR-002 — Navigation Model

## Status

Accepted

## Decision

Deem uses five primary bottom tabs:

- Home
- Cards
- Wallet
- Activity
- Profile

Financial workflows use modal or full-screen modal flows and hide bottom navigation.

## Rationale

The app should keep users close to primary actions while protecting financial workflows from accidental navigation.

## Consequences

- Admin tools are hidden behind Profile → Developer.
- Bottom nav is not visible during conversion or withdrawal workflows.
- Processing replaces the previous step to avoid duplicate submission.
