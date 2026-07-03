# Deem Design QA

Design QA exists to keep the design system trustworthy as it grows.

Storybook is treated as:

- Documentation
- Visual QA
- Regression Lab

Design QA should confirm that components and scenarios communicate confidence, clarity, and control.

---

# QA Principles

## 1. Financial Confidence

The user should never wonder:

- What happened?
- What is happening now?
- What should I do next?
- Where is my money?
- Is something broken?

Every component and scenario should reduce uncertainty.

---

## 2. Edge Cases Are First-Class

Every exported component should intentionally support:

- Empty
- Loading
- Error
- Long text
- Large values
- Zero values
- Light theme
- Dark theme
- Accessibility

Edge cases are not afterthoughts.

They are part of the component contract.

---

## 3. Storybook Coverage Standard

Every exported design-system component should include:

- `Variants`
- `States`
- `VisualQA`

Scenarios should include:

- Primary ready state
- Loading state when applicable
- Error/recovery state when applicable
- Product-specific edge states
- `VisualQA`

---

# Manual Design QA Checklist

Use this checklist before merging design-system or scenario changes.

## Layout

- [ ] Content stays within container boundaries.
- [ ] Long labels wrap naturally.
- [ ] Large values do not overflow.
- [ ] Helper text remains readable.
- [ ] Cards maintain internal spacing.
- [ ] Nested surfaces preserve hierarchy.
- [ ] Controls do not visually disappear into parent surfaces.

## Typography

- [ ] Headings establish clear hierarchy.
- [ ] Financial values are easy to scan.
- [ ] Long text wraps without clipping.
- [ ] Labels and values remain associated.
- [ ] Text alignment reinforces meaning.

## Interaction

- [ ] Each scenario has one visually dominant action.
- [ ] Secondary actions are clearly secondary.
- [ ] Recovery actions are prominent.
- [ ] Disabled states are legible.
- [ ] Pressed states provide feedback.

## Accessibility

- [ ] Interactive elements expose accessible roles.
- [ ] Disabled/selected states are exposed when relevant.
- [ ] Touch targets are large enough.
- [ ] Text remains readable at larger sizes.
- [ ] Color is not the only indicator of meaning.

## Storybook

- [ ] Story title is clear and stable.
- [ ] Component stories include `Variants`.
- [ ] Component stories include `States`.
- [ ] Component stories include `VisualQA`.
- [ ] Scenario stories include realistic product states.
- [ ] VisualQA stories intentionally stress layout.

---

# Visual QA Expectations

VisualQA stories should intentionally include:

- Long titles
- Long descriptions
- Long financial labels
- Large currency values
- Tiny currency values
- Zero values
- Mixed positive and negative values
- Missing optional data
- Recovery actions

A VisualQA story should try to break the component.

If it breaks, improve the component instead of weakening the test data.

---

# Automated Design QA

Run:

```bash
npm run design:qa -w mobile
```

For strict mode:

```bash
npm run design:qa:strict -w mobile
```

The non-strict command reports issues without failing.

Strict mode exits with a failure code when coverage gaps are found.
