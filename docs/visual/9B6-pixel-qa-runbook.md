# 9B6 Pixel QA Runbook

## Principle

Every visual patch after 9B6.8 should be tied to a visible screenshot delta.

Avoid broad changes like:

```txt
make this feel more polished
```

Prefer concrete deltas like:

```txt
Wallet hero card starts 14px too low.
Cards list row height is too tall versus SSOT.
Profile rows are too card-heavy and need flatter grouping.
```

## Workflow

### 1. Capture

Take a screenshot on iPhone from Expo Go.

### 2. Compare

Compare to the SSOT mock and the checklist in:

```txt
docs/visual/9B6-pixel-qa-baseline.md
```

### 3. Write notes

Copy:

```txt
docs/visual/templates/visual-diff-notes-template.md
```

to:

```txt
docs/visual/screenshots/9B6/<screen>-diff-notes-pass-2.md
```

### 4. Patch

Patch only what the notes identify.

### 5. Verify

Run:

```bash
npm run ssot:qa
```

Then verify manually on device.

## Severity definitions

### Pass

No visible mismatch worth patching.

### Minor

Slight mismatch but not worth interrupting flow unless multiple minor issues accumulate.

### Needs patch

Visible mismatch that affects the mock match.

### Blocked

Cannot verify because app state, backend, auth, networking, or test failure blocks review.

## Guardrails

Do not break these:

- exactly five bottom tabs
- Add Card is not a bottom tab
- Withdraw is not a bottom tab
- Admin Tools visible under Profile → Developer
- exact `Event Log` token
- exact `Admin Tools` token
- Activity owns full history
- Home only shows recent/current conversion summaries

## Recommended second-pass order

Start with the tab screens:

1. Home
2. Cards
3. Wallet
4. Activity
5. Profile

Then flows:

1. Add Card
2. Quote
3. Confirm Conversion
4. Processing
5. Conversion Complete
6. Receipt
7. Withdraw
8. Admin Tools

## Patch naming

Use:

```txt
9B6.<number>-<screen>-visual-diff-pass-2
```

Examples:

```txt
9B6.9-home-visual-diff-pass-2
9B6.10-cards-visual-diff-pass-2
```

## Commit naming

Use:

```bash
git commit -m "fix: 9B6.9 align home visual diff pass 2"
```
