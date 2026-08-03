# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-08-04

### Added
- **Global Command Palette**: Press `Cmd+K` for instant navigation, search, and theme switching.
- **Premium Interactions**: Integrated `MagneticButton` and `CursorSpotlight` for an Awwwards-level desktop feel.
- **Toast System**: Built a custom, animated, stacked toast notification system.
- **Portfolio Mode**: Created the `/portfolio` route to interactively showcase the design system, theme tokens, and WCAG compliance.
- **PWA Support**: Added `manifest.json` and Open Graph meta tags.
- **Enterprise Architecture**: Implemented React `lazy` and `Suspense` for route-level code splitting across all 15+ pages.
- **Strict Typing**: Overhauled TypeScript config and centralized all domain models in `src/types/index.ts`.
- **Testing Infrastructure**: Configured Vitest and provided example tests for UI primitives and custom hooks.

### Changed
- Replaced generic generic alerts with the new custom Toast system.
- Refactored `App.tsx` to handle global state wrappers (`ToastProvider`, `CommandPalette`).
- Standardized all `framer-motion` variants into a global `motion-system.ts`.

### Fixed
- Fixed unmounted component memory leaks in physics-based map animations.
- Fixed keyboard accessibility inside the Settings modal.
