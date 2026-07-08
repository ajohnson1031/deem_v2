# 9B6.10.14 Test Reporting and Cobertura Foundation

## Recommendation

Use Cobertura, but not by itself.

Best local + CI reporting split:

```txt
text         terminal summary
html         local drilldown
json-summary machine-readable summary
cobertura    CI/reporting integration
junit        failed-test report integration
```

## Commands

```bash
npm run test:report
```

Writes:

```txt
reports/vitest/junit.xml
```

```bash
npm run test:coverage
```

Writes:

```txt
reports/coverage/cobertura-coverage.xml
reports/coverage/index.html
reports/coverage/coverage-summary.json
```

## Why this helps

The recent sticky-header refactor caused old source-contract tests to fail. Reporting gives you a stable artifact to answer:

```txt
Which test files are failing?
Which source areas are under-covered?
Which regressions are clustered by feature?
What should CI annotate?
```

Cobertura is the CI-facing piece. HTML and JSON summary are the developer-facing pieces.
