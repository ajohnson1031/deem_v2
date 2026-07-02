# ADR-003 — Theme System

## Status

Accepted

## Decision

Deem will use semantic design tokens and light/dark theme mappings.

## Rationale

Semantic tokens make UI easier to maintain, theme, and refactor.

## Consequences

- Components consume semantic tokens.
- Raw colors should not be spread through feature screens.
- Design tokens live under `mobile/src/design/`.
