# Components

The design system is organized into:

1. Tokens
2. Themes
3. Layouts
4. Primitives
5. Financial components
6. Patterns
7. Screens

## Layout Primitives

Layout primitives are the first reusable UI building blocks.

Current layout primitives:

- `Screen`
- `ScrollPage`
- `Stack`
- `Inline`
- `Section`
- `CardList`

These components consume the active design theme and should be used by redesigned screens instead of ad hoc layout wrappers.

## Primitive Components

Planned:

- Button
- Text
- Surface
- Divider
- Badge
- Avatar
- Icon

## Primitive Components

Primitive components are reusable UI building blocks with no feature-specific business logic.

### Text

`Text` owns typography, semantic text color, alignment, and weight.

Use:

```tsx
<Text variant="headingMedium" color="primary">
  Wallet
</Text>

<Text variant="bodySmall" color="secondary">
  Updated 3 minutes ago
</Text>
```

Do not use raw React Native text styles in feature screens unless there is a specific exception.

### Surface

`Surface` owns reusable containers, cards, padding, radius, borders, and elevation.

Use:

```tsx
<Surface variant="elevated" padding="lg" radius="xl" border="default">
  <Text variant="title">Wallet balance</Text>
</Surface>
```

Prefer `Surface` over raw `View` for visual containers.

`View` should generally be reserved for:

- flex-only layout wrappers
- absolute positioning
- animation wrappers
- third-party component requirements

## Financial Components

Planned:

- WalletCard
- GiftCard
- ConversionCard
- StatusChip
- Timeline
- BalanceHeader
- FeeBreakdown
- Receipt
