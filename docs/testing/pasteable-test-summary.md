# 9B6.10.14.2 Pasteable Test Summary

## Purpose

JUnit and Cobertura are useful for tools, but not convenient to paste into chat.

This patch adds a local summary command that creates a compact Markdown report.

## Commands

Strict:

```bash
npm run test:summary
```

Diagnostic:

```bash
npm run test:summary:diagnostic
```

## Output

```txt
reports/vitest/summary.md
```

## Paste workflow

```bash
npm run test:summary:diagnostic
cat reports/vitest/summary.md
```

Then paste the output into ChatGPT.

## Example shape

```md
# Vitest Summary

Status: FAIL
Files: 7 failed / 48 passed
Tests: 10 failed / 212 passed / 0 skipped

## Failed files

- src/scenarios/CardsScenario/**tests**/CardsScenario.pixel.test.ts
  - uses 9B6 visual tokens for Cards shell and sticky header
```
