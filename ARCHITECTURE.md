# Savorly Architecture

## Core Philosophy

Savorly is a **Frontend-Only** application designed to showcase UI/UX capabilities. It relies heavily on complex local state and extensive mock data rather than backend APIs.

### 1. Performance & Code Splitting
To ensure the massive amount of components and animations don't negatively impact the initial load time, Savorly utilizes **Route-Level Code Splitting**.

In `App.tsx`, every page is wrapped in `React.lazy()` and `Suspense`. This ensures that a user hitting the `/home` route doesn't download the heavy logic for the `/checkout` or `/tracking` maps until they actually navigate there.

### 2. State Management
Given the prototype nature, state is managed locally within Pages and complex Layouts. 
- Context API is used sparingly (e.g., `FavoritesContext`, `ThemeContext`).
- For list manipulations (like deleting a notification or modifying the cart), state is lifted to the nearest common ancestor (usually the Page component).

### 3. Mock Data Layer
All data is stored in `src/data/*.ts`. These files are designed to mimic real API responses. 
By keeping them centralized, the UI components remain completely agnostic to where the data comes from, making it trivial for another engineer to rip out the mock imports and replace them with `fetch` or `react-query` calls.

### 4. Layouts & Routing
- `GlobalLayout.tsx`: Wraps the entire app. Handles the `AnimatePresence` for page transitions.
- `AppLayout.tsx`: A sub-layout that injects the sticky Bottom Navigation bar for main application routes (Home, Profile, Wishlist).
- `PageTransition.tsx`: A wrapper component that applies the standard fade-and-slide motion variants to every route change.

### 5. Error Boundaries
- **404 Handling**: A premium `NotFoundPage.tsx` catches invalid routes.
- **500 Handling**: A localized `Error500Page.tsx` acts as a beautiful fallback for chunk loading errors or runtime crashes.
