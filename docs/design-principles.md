# Deem Design Principles

This document defines the product philosophy behind Deem.

It is intentionally higher level than the design system documentation.

Whenever uncertainty exists, these principles should guide implementation decisions.

---

# 1. Financial Confidence

Every interaction should communicate safety, clarity and trust.

Users should never wonder:

• where their money is
• what is happening
• what happens next

The interface should explain these things before the user asks.

---

# 2. One Primary Action

Every screen has exactly one dominant action.

If multiple actions appear equally important, the design should be reconsidered.

Examples

✓ Convert

✓ Withdraw

✓ Add Card

Not

Convert

Withdraw

History

Settings

all emphasized equally.

---

# 3. Hierarchy Through Surfaces

Visual hierarchy comes from surfaces.

Background

↓

Cards

↓

Controls

↓

Content

Interactive controls should never visually disappear into their parent surface.

---

# 4. Calm Motion

Animation communicates state.

Never decoration.

Motion should answer:

What changed?

Why?

What should the user do next?

Loading spins.

Success gently settles.

Errors briefly attract attention.

Nothing should feel playful or distracting.

---

# 5. Information Before Decoration

Data is always more important than styling.

Whitespace should improve readability.

Icons should reinforce meaning.

Numbers should dominate visual hierarchy.

---

# 6. Progressive Disclosure

Only show what the user needs now.

Advanced information appears only when requested.

Examples

Default

Wallet Balance

↓

Expand

Ledger Details

↓

Expand

Provider Metadata

---

# 7. Explain Every Transaction

Every transaction should answer:

What happened?

How much?

Why?

When?

What's next?

---

# 8. Design for Edge Cases

Every component should gracefully handle:

• Empty

• Loading

• Error

• Long text

• Large values

• Zero values

These are first-class design states.

---

# 9. Accessibility is a Feature

Accessibility is part of quality.

Not an enhancement.

Touch targets

Readable typography

Screen readers

Contrast

Dynamic Type

should all work naturally.

---

# 10. Consistency Beats Creativity

If two components solve the same problem,

they should solve it the same way.

Predictability builds trust.

Especially in finance.

---

# 11. Every Component is Documented

Every exported component must include:

✓ Storybook

✓ Examples

✓ States

✓ Documentation

Design debt is technical debt.

---

# 12. Build Systems, Not Screens

Screens compose components.

Components compose primitives.

Primitives compose tokens.

Never duplicate UI that can be generalized.

The design system is the product's foundation.
