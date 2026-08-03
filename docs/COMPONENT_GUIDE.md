# Component Guide

Savorly relies on a mix of generic UI primitives and highly specialized feature components.

## UI Primitives (`src/components/ui/`)

These are the building blocks of the application. They have zero business logic.

- `button.tsx`: The standard interactive element. Supports variants (default, outline, ghost) and sizes.
- `input.tsx`: Standard text fields with focus rings.
- `skeleton.tsx`: A generic pulse wrapper for loading states.
- `animated-counter.tsx`: A specialized component that rolls numbers up/down (used in Cart and Checkout).

## Feature Components (`src/components/[Feature]/`)

Components are strictly grouped by the Page or Feature they belong to.

### 1. Tracking (`src/components/Tracking/`)
Contains the most complex components in the app.
- `MockMap.tsx`: A massive SVG-based interactive map that animates route lines.
- `BottomSheet.tsx`: A draggable, physics-based drawer using Framer Motion.

### 2. Settings (`src/components/Settings/`)
Built for extreme reusability.
- `SettingsItem.tsx`: The standard row pattern.
- `SettingsToggle.tsx`: A custom animated switch that uses `layoutId` for its knob.

### 3. Home (`src/components/Home/`)
Focuses on horizontal scrolling and dense information architecture.
- `PremiumRestaurantCard.tsx`: Complex layout featuring overlaid ratings, delivery times, and image gradients.

## Best Practices for Extending
1. **Never mutate props**.
2. If a component grows beyond 300 lines, extract the smaller visual pieces.
3. Always use `design-tokens.ts` for spacing/colors rather than arbitrary Tailwind values (e.g., prefer semantic colors over `text-gray-500`).
