# Themes

Deem supports light and dark themes through a typed theme object.

## Theme Infrastructure

Theme files live in:

```txt
mobile/src/design/themes/
```

## Public API

```ts
import { DesignThemeProvider, useTheme } from "@/src/design";
```

## Theme Object

Every theme exposes the same shape:

```ts
theme.colors;
theme.spacing;
theme.typography;
theme.radius;
theme.elevation;
theme.motion;
theme.opacity;
```

## Modes

Supported modes:

- `light`
- `dark`

The provider also supports a `system` preference that resolves using React Native's `useColorScheme`.

## Principles

- Components should consume `useTheme()`.
- Components should not import light or dark colors directly.
- Raw colors should not be spread through feature screens.
- Dark mode should preserve hierarchy, not merely invert colors.
