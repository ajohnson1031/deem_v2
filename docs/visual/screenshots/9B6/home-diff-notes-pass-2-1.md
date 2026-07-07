# Home Visual Diff Notes — Pass 2.1

## Screen

```txt
Home
```

## Screenshot source

```txt
/mnt/data/image(169).png
```

## Overall status

```txt
Needs patch
```

## Deltas addressed in 9B6.9.2

| Area              | Expected                                              | Actual                                           | Severity    |
| ----------------- | ----------------------------------------------------- | ------------------------------------------------ | ----------- |
| Hero card         | Financial dashboard card with charting/motion element | Static balance card with wallet icon only        | Needs patch |
| Right side        | Chart visual should carry the right side              | Wallet icon dominates and right side feels empty | Needs patch |
| Amount hierarchy  | Balance should feel like primary dashboard metric     | Amount is strong but card lacks chart context    | Needs patch |
| Mock faithfulness | Home hero should move toward SSOT mock                | First pass only matched color/radius broadly     | Needs patch |

## Patch scope

Only patch these:

```txt
Home hero composition
Home chart/sparkline visual
Home hero source test
Home visual diff notes
```

Do not patch these:

```txt
Home model copy
Quick Actions
Recent Conversion
Bottom tabs
Wallet screen
WalletCard primitive
```

## SSOT tokens preserved

```txt
Total Balance
$382.44
14.28 XRP
Estimated starting balance
Quick Actions
Recent Conversion
Conversion in Progress
```

## QA after patch

```bash
npm run ssot:qa
```

Manual checks:

```txt
- Home hero visibly includes chart/sparkline element
- Home hero still uses deep navy financial card
- bottom tabs remain exactly five
- pull-down/bottom safe-area remain white
```
