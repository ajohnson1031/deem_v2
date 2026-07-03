# Navigation Architecture

Navigation owns app destinations, route contracts, and navigation metadata.

Screens should not invent routes.

Screens should consume route constants, destination metadata, and route builders from this package.

## Responsibilities

Navigation owns:

- route constants
- dynamic route builders
- app destination metadata
- bottom navigation destination selection
- navigation labels, descriptions, and icons
- future route guards and app-shell integration

Navigation does not own:

- screen UI
- data fetching
- API calls
- feature business logic
- design-system appearance

## Layering

```txt
routes
→ destinations
→ navigation groups
→ app shell
→ screens
```
