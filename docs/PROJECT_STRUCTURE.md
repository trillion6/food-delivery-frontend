# Project Structure

Savorly follows a feature-driven, highly modular architectural pattern to ensure scalability.

```text
src/
├── animations/        # Global framer-motion variants and transitions (motion-system.ts)
├── components/
│   ├── [Feature]/     # Feature-specific components (e.g., Home, Tracking, Settings)
│   ├── Toast/         # Global notification system
│   ├── CommandPalette/# Global Cmd+K overlay
│   └── ui/            # Reusable UI primitives (Buttons, Inputs, Skeletons)
├── constants/         # Global design tokens (design-tokens.ts)
├── data/              # Mock data mimicking API responses
├── hooks/             # Custom React hooks (e.g., useKeyPress, useReducedMotion)
├── layouts/           # Global wrappers (GlobalLayout, AppLayout, PageTransition)
├── pages/             # Route entry points (lazy-loaded in App.tsx)
├── types/             # Centralized TypeScript domain models (index.ts)
├── App.tsx            # Root component handling Routes and Suspense
└── main.tsx           # React DOM entry point
```

## Guiding Principles
1. **Locate Code by Feature**: If a component is only used on the Checkout page, it belongs in `components/Checkout/`, not `components/ui/`.
2. **UI Primitives are Dumb**: Components in `components/ui/` should have zero business logic. They accept props and emit events.
3. **Data Agnostic**: Pages should not care if data comes from `src/data` or a real `fetch` call.
