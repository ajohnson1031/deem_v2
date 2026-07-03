# Scenarios

Scenarios are canonical user experiences composed from the design system.

They are not:

- primitives
- reusable visual components
- screens

A Scenario demonstrates how primitives, financial components, and UX patterns work together to express a product workflow.

Screens should orchestrate.

Scenarios should compose.

Components should render.

Resolvers should decide appearance.

Tokens should define design language.

## Scenario Rules

Every Scenario should:

- use existing design-system building blocks first
- avoid navigation concerns
- avoid API calls
- avoid business logic beyond presentation branching
- model real product states
- include Storybook coverage
- include Visual QA stress cases

## Storybook Standard

Each Scenario should include:

- Ready
- Loading
- Error
- Edge cases
- VisualQA

Scenarios are the bridge between design-system components and future screen migration.
