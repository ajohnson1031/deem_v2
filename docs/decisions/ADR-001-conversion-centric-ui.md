# ADR-001 — Conversion-Centric UI

## Status

Accepted

## Decision

The Conversion is the central domain object of the Deem experience.

## Rationale

Cards create conversions. Quotes describe conversions. Wallet state reflects conversion results. Activity displays conversions. Receipts summarize conversions. Admin tools diagnose conversions.

## Consequences

- Conversion Detail becomes a central drill-down screen.
- Notifications should deep-link to Conversion Detail.
- Activity, Wallet, Cards, and Admin can all lead to a conversion.
