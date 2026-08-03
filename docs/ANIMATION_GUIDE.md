# Animation & Motion Guide

Savorly is defined by its fluid, Apple-inspired motion design. All animations are powered by `framer-motion`.

## The Global Motion System

To prevent "animation soup" (where every component has slightly different easing curves), you MUST use the centralized presets found in `src/animations/motion-system.ts`.

### Easing Presets (`Transitions`)
- **`Transitions.spring`**: Use for interactive elements (drags, toggles, layout shifts). It adds a slight bounce and feels physically grounded.
- **`Transitions.smooth`**: A custom tween `[0.25, 0.1, 0.25, 1]`. Use for standard fades and opacity changes.
- **`Transitions.snappy`**: Faster and punchier. Good for tooltips or instant feedback.

### Common Variants (`MotionVariants`)
- **`fadeIn`**: Standard opacity reveal.
- **`slideUp`**: Used extensively on page loads to bring cards up from the bottom.
- **`scaleIn`**: Used for modal reveals and color swatch selections.

## Key Techniques Used in Savorly

### 1. Layout Animations (`layout` / `layoutId`)
We use Framer Motion's `layoutId` for "Shared Element Transitions". 
- Example: In `ThemeSelector.tsx`, the checkmark has `layoutId="themeCheck"`. When the state changes, the checkmark physically flies from one card to the next rather than just appearing.

### 2. Drag Physics (`drag`)
- Example: The Notification Cards use `drag="x"` with `dragConstraints` to allow users to swipe items away, simulating a native iOS experience.

### 3. Exit Animations (`AnimatePresence`)
Whenever removing an element from the DOM (like deleting an item from the Cart or changing a Route), we wrap it in `<AnimatePresence>` and supply an `exit` variant so it animates out gracefully.
