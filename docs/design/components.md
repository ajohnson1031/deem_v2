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

### Badge

`Badge` communicates compact read-only metadata, especially status.

Use it for conversion states, admin metadata, and small labels that are not interactive.

```tsx
<Badge tone="success">Completed</Badge>

<Badge tone="warning">Paused</Badge>

<Badge tone="error">Failed</Badge>
```

### Chip

`Chip` communicates selectable filters or compact options.

Use it for filter bars, segmented choices, and lightweight selections.

```tsx
<Chip selected onPress={onPress}>
  Completed
</Chip>

<Chip tone="primary" onPress={onPress}>
  Processing
</Chip>

<Chip disabled>
  Unavailable
</Chip>
```

### Avatar

`Avatar` represents user identity, profile ownership, or account ownership.

```tsx
<Avatar initials="AJ" />

<Avatar initials="AJ" size="lg" />

<Avatar imageUrl={user.imageUrl} accessibilityLabel="Aaron Johnson profile photo" />
```

### Icon

`Icon` is Deem's icon adapter.

Feature screens should use Deem icon names, not icon-library component names.

Use:

```tsx
<Icon name="wallet" color="secondary" size="md" />

<Icon name="success" color="success" accessibilityLabel="Conversion completed" decorative={false} />
```

Do not import icon components directly from `lucide-react-native` in feature screens.

The icon registry lives at:

```txt
mobile/src/design/icons/Icon.registry.ts
```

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
