# Deem Design Tokens — canonical reference

This is the actual source of truth, not the prose descriptions in any chat
handoff. Every hex value below is copy-pasted identically across every mock
file produced in this design pass (Home, Wallet, Cards, Add Card, Activity,
Withdraw, Profile) — confirmed by diffing the `:root` blocks against each
other, they never drifted between files. If live code doesn't match one of
these exactly, that's the bug, full stop — no judgment call needed about
"close enough."

**Read this file directly rather than re-deriving values from a chat
description.** The pattern that's caused repeat bugs so far: a color gets
described in prose ("solid brand teal"), gets re-implemented from memory or
approximation, and drifts slightly — close enough to look right in a
diff/description, wrong enough to visibly not match. Treat every value here
as exact, not approximate.

## Brand / primary

| Token                | Hex       | Usage                                                                                                                                                                                                                                       |
| -------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--teal`             | `#14B8A6` | Primary action color — filled buttons, active pill/tab state, primary icons. **This is the single most-used color in the whole app and the one that's drifted twice already — verify against this exact hex, not a lighter/muted variant.** |
| `--teal-strong`      | `#079A94` | Darker teal — text-on-light-background contexts (e.g. text sitting on `--teal-tint`), section-label accents                                                                                                                                 |
| `--teal-tint`        | `#E6FAF8` | Light teal background fill (badge backgrounds, subtle highlight panels)                                                                                                                                                                     |
| `--teal-tint-border` | `#B8F0EA` | Border color paired with `--teal-tint` backgrounds                                                                                                                                                                                          |

## Navy / ink

| Token              | Hex       | Usage                                                                                       |
| ------------------ | --------- | ------------------------------------------------------------------------------------------- |
| `--navy-deep`      | `#08132A` | Darkest navy — brand mark background, deepest text                                          |
| `--navy-mid`       | `#0F172A` | Primary text color, dark card/tile backgrounds (provider marks, avatar circles, icon tiles) |
| `--text-primary`   | `#0F172A` | Same value as navy-mid — body text                                                          |
| `--text-secondary` | `#64748B` | Secondary/label text (row labels, captions)                                                 |
| `--text-muted`     | `#94A3B8` | Muted/placeholder text, disabled states, masked-number dots                                 |

## Semantic

| Token            | Hex       | Usage                                                                        |
| ---------------- | --------- | ---------------------------------------------------------------------------- |
| `--success`      | `#22C55E` | General success (rarely used directly — see the darker `#16A34A` note below) |
| `--blue`         | `#2563EB` | Processing status, links, bank/institution icon default color                |
| `--blue-tint`    | `#EEF6FF` | Light blue background (processing pill, info panels)                         |
| `--error`        | `#EF4444` | Failure, destructive actions, withdrawal-direction amounts                   |
| `--error-tint`   | `#FEF2F2` | Light red background (error banners, danger button fills)                    |
| `--error-border` | `#FECACA` | Border for error-tint contexts                                               |
| `--amber`        | `#F59E0B` | Pending/action-needed accent                                                 |
| `--amber-tint`   | `#FFF7ED` | Light amber background                                                       |
| `--amber-border` | `#FDE68A` | Border for amber-tint contexts                                               |

**Note on green specifically:** the base `--success` (`#22C55E`) was flagged
as "too light" during the Activity screen review and deliberately swapped
for a darker, more saturated green (`#16A34A`) anywhere it's used as _text_
color (e.g. completed-conversion amounts, checkmark icons in success
states). `--success`/`#22C55E` is still fine for backgrounds/fills; `#16A34A`
is the correct value for green _text_ specifically. Don't conflate the two.

## Neutrals / surfaces

| Token       | Hex       | Usage                                                                                    |
| ----------- | --------- | ---------------------------------------------------------------------------------------- |
| `--screen`  | `#FFFFFF` | Card/panel background, screen background base                                            |
| `--surface` | `#F8FAFC` | Slightly-off-white surface (input backgrounds, skeleton placeholders, empty-state tiles) |
| `--border`  | `#E3E6EB` | Default border color on cards, inputs, dashed empty-state tiles                          |
| `--divider` | `#E2E8F0` | Row dividers within a panel (lighter than `--border`)                                    |

## Provider / brand mark backgrounds

Every provider mark is a squarish (~42px, 10–11px radius) dark tile with the
brand's logo centered (both axes — text-anchor:middle, not just a centered
bounding box). These are the exact gradients, not approximations:

| Brand                                        | Background                                                       |
| -------------------------------------------- | ---------------------------------------------------------------- |
| Visa                                         | `linear-gradient(135deg, #1E2A8A 0%, #2946C4 55%, #3A5CE0 100%)` |
| Amazon                                       | `linear-gradient(135deg, #0F172A 0%, #1F2937 100%)`              |
| Target                                       | `linear-gradient(135deg, #B00000 0%, #E0353F 100%)`              |
| Best Buy                                     | `linear-gradient(135deg, #050505 0%, #1C1C1C 100%)`              |
| Chase                                        | `linear-gradient(135deg, #0A3161 0%, #12539A 100%)`              |
| Starbucks                                    | `linear-gradient(135deg, #003B2B 0%, #00734A 100%)`              |
| Unrecognized/fallback                        | Solid `#0F172A` with a bold white initial-letter                 |
| Muted variant (in-progress/incomplete state) | Same gradient, `opacity: 0.6`                                    |

## Component patterns worth knowing exactly

- **Primary button**: `background: var(--teal)` (`#14B8A6` solid, not a
  gradient, not reduced opacity), white text, 12px radius, 14px vertical
  padding, 14px font-size/800 weight.
- **Disabled button** (the actual disabled state — distinct from the teal
  drift bug): `background: var(--border)` (`#E3E6EB`), `color:
var(--text-muted)` (`#94A3B8`). If a button looks washed-out teal, that is
  **not** this disabled state — this disabled state is gray, not a lighter
  teal. A muted/lighter teal on a button that should be either fully teal
  (enabled) or fully gray (disabled) is always the color-drift bug, never a
  legitimate in-between state — there is no partial/hover teal design in
  any of these mocks.
- **Ghost/ambient button** (e.g. "Enter Manually"): `background:
transparent`, `color: var(--blue)`, no border.
- **Danger button**: `background: var(--error-tint)`, `color: var(--error)`,
  `border: 1px solid var(--error-border)`.
- **Status pill**: `border-radius: 999px`, ~10.5px font-size, 800 weight,
  4px/9px padding. Tinted background + matching darker text color per
  status (success/processing/pending/failed — see Semantic table above for
  the tint/border pairs).
- **Masked account/card number**: small muted `CreditCard`-style icon +
  four small filled dots (`~5px`, `--text-muted` color) + digits in
  `--text-muted`, all `white-space: nowrap`, never truncated with ellipsis
  under normal circumstances.
- **Card/panel radius**: 14px for cards, 10–11px for icon tiles/provider
  marks, 999px (full pill) for badges/buttons that are meant to read as
  pills.

## Why this file exists

Two real bugs so far trace back to the same failure mode: a value got
described in a chat message, then approximated during implementation
instead of read exactly. Use this file as the actual contract — if
something doesn't match a value here, fix it to match exactly rather than
re-deriving "close enough" from a description a second time.
