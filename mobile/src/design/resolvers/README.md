# Resolvers

Resolvers own semantic presentation decisions.

Components should render.

Resolvers should decide appearance.

Tokens define raw values.

Themes expose tokenized values.

Resolvers translate component intent into concrete visual styles.

## Examples

A component may say:

- variant = primary
- tone = success
- selected = true
- border = default

A resolver decides:

- background color
- text color
- border color
- border width
- spacing
- typography variant
- state opacity

## Rules

Resolvers should:

- be pure functions
- accept a theme
- accept semantic inputs
- return concrete presentation values
- avoid React
- avoid rendering
- avoid side effects

Components should not contain semantic styling branches such as:

- getButtonStyle()
- getBadgeStyle()
- getChipStyle()
- getSurfaceStyle()

Those belong here.
