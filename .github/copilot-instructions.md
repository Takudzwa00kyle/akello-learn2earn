# Akello Learn2Earn — Copilot Development Rules

These instructions apply when contributing to the Akello Learn2Earn React application.

## Technology

- React, TypeScript, Vite, and Tailwind CSS.

## Project rules

1. Always use TypeScript; avoid the `any` type.
2. Use functional React components.
3. Separate business logic from UI components.
4. Reuse existing components before creating new ones.
5. Use React Context for shared application state.
6. Use services for wallet, task, and AI recommendation logic.
7. Persist demo state using LocalStorage.
8. Use Lucide React for icons.
9. Use Framer Motion for purposeful animations.
10. Follow the established Akello design system and ensure mobile responsiveness.
11. Avoid unnecessary dependencies and features outside the agreed project scope.
12. Do not hardcode financial calculations inside UI components.

## Business rules

- Students never pay to use Learn2Earn.
- The initial demo balance is **$2.50**.
- The Excel DO task rewards **$1.00**; completing it increases the balance to **$3.50**.
- A task can only be paid once.
- Payment processing is simulated.
- EcoCash and CAIMEX integrations are not real in this prototype.
- AI recommendations use simulated assessment data.

## Product priorities

1. Functionality first.
2. Visual consistency second.
3. Scalability third.

Never sacrifice working functionality for decorative UI elements. Before completing a development task, verify that imports, routes, and TypeScript types remain valid.