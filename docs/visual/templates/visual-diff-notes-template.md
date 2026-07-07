# Visual Diff Notes Template

## Screen

```txt
<screen name>
```

## Reference

```txt
SSOT mock / prior screenshot / current screenshot
```

## Device

```txt
iPhone model:
Expo Go:
iOS:
Backend/API state:
Date:
```

## Overall status

Choose one:

```txt
Pass
Minor
Needs patch
Blocked
```

## Deltas

Use concise, patchable observations.

| Area                 | Expected | Actual | Severity |
| -------------------- | -------- | ------ | -------- |
| Header               |          |        |          |
| Top spacing          |          |        |          |
| Main card            |          |        |          |
| Rows                 |          |        |          |
| Text hierarchy       |          |        |          |
| CTAs                 |          |        |          |
| Bottom nav           |          |        |          |
| Background/safe area |          |        |          |

## Patch scope

Only patch these:

```txt
1.
2.
3.
```

Do not patch these:

```txt
1.
2.
3.
```

## SSOT tokens to preserve

```txt
<list exact user-facing strings>
```

## QA after patch

```bash
npm run ssot:qa
```

Manual checks:

```txt
- iPhone screenshot refreshed
- pull-down background checked
- bottom safe area checked
- navigation still correct
```
