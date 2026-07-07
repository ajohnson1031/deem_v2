# Home Visual Diff Notes — Pass 2

## Screen

```txt
Home
```

## Overall status

```txt
Needs patch
```

## Deltas addressed in 9B6.9

| Area             | Expected                                                   | Actual from first pass                              | Severity    |
| ---------------- | ---------------------------------------------------------- | --------------------------------------------------- | ----------- |
| Top spacing      | Header should sit closer to SSOT top rhythm                | First pass could read slightly too low              | Needs patch |
| Avatar           | Round avatar should feel slightly more prominent           | First pass was compact and square-rounded           | Needs patch |
| Hero             | Balance card should read as primary financial object       | First pass wrapper did not enforce visual height    | Needs patch |
| Quick Actions    | Actions should be compact and uniform                      | First pass action cards were slightly tall/heavy    | Needs patch |
| Conversion cards | Secondary cards should feel lighter than hero/action cards | First pass added shadow to every conversion wrapper | Minor       |

## Patch scope

Only patch these:

```txt
HomeScenario layout constants
Home header/avatar sizing
Home hero wrapper sizing
Quick Actions density
Conversion wrapper visual weight
Home pixel test and docs
```

Do not patch these:

```txt
WalletCard implementation
ConversionCard implementation
Home model copy
Navigation
Bottom tabs
Activity history model
```

## SSOT tokens preserved

```txt
Quick Actions
Recent Conversion
Conversion in Progress
Unable to load some data
Loading account…
```

## QA after patch

```bash
npm run ssot:qa
```

Manual checks:

```txt
- Home screenshot refreshed on iPhone
- pull-down background remains white
- bottom safe area remains white
- bottom tabs remain exactly five
```
