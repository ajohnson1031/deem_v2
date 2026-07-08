# 9B6.10.14.1 Non-blocking Coverage Diagnostics

## Problem

`npm run test:coverage` is a strict test command. It exits non-zero when any test fails.

That is correct for CI, but during a refactor cleanup it prevents convenient report generation while stale tests are still being fixed.

## Commands

Strict commands:

```bash
npm run test:report
npm run test:coverage
```

Diagnostic commands:

```bash
npm run test:report:diagnostic
npm run test:coverage:diagnostic
```

## Expected behavior

The diagnostic commands still run Vitest and write reports, but they do not fail the npm lifecycle while the suite is red.

Use diagnostic commands during refactor cleanup. Use strict commands for CI and pre-merge gates.
