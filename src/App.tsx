import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { GlobalLayout } from '@/layouts/GlobalLayout';
import { AppLayout } from '@/layouts/AppLayout';
import { PageTransition } from '@/layouts/PageTransition';
import { PageLoader } from '@/components/ui/PageLoader';
import { ErrorBoundary } from '@/components/ErrorBoundary';

// Global Enhancements (Phase 16)
import { ToastProvider } from './components/Toast/ToastProvider';
import { CommandPalette } from './components/CommandPalette/CommandPalette';
import { CursorSpotlight } from './components/ui/CursorSpotlight';

// Lazy load pages for code splitting (Phase 15 Architecture)
const HomePage = React.lazy(() => import('@/pages/HomePage').then(m => ({ default: m.HomePage })));
const RestaurantListingPage = React.lazy(() => import('@/pages/RestaurantListingPage'));
const RestaurantDetailsPage = React.lazy(() => import('@/pages/RestaurantDetailsPage').then(m => ({ default: m.RestaurantDetailsPage })));
const FoodDetailsPage = React.lazy(() => import('@/pages/FoodDetailsPage').then(m => ({ default: m.FoodDetailsPage })));
const CartPage = React.lazy(() => import('@/pages/CartPage').then(m => ({ default: m.CartPage })));
const CheckoutPage = React.lazy(() => import('@/pages/CheckoutPage').then(m => ({ default: m.CheckoutPage })));
const OrderTrackingPage = React.lazy(() => import('@/pages/OrderTrackingPage').then(m => ({ default: m.OrderTrackingPage })));
const ProfilePage = React.lazy(() => import('@/pages/ProfilePage').then(m => ({ default: m.ProfilePage })));
const SearchPage = React.lazy(() => import('@/pages/SearchPage').then(m => ({ default: m.SearchPage })));
const WishlistPage = React.lazy(() => import('@/pages/WishlistPage').then(m => ({ default: m.WishlistPage })));
const NotificationsPage = React.lazy(() => import('@/pages/NotificationsPage').then(m => ({ default: m.NotificationsPage })));
const SettingsPage = React.lazy(() => import('@/pages/SettingsPage').then(m => ({ default: m.SettingsPage })));
const PortfolioDashboard = React.lazy(() => import('./pages/Portfolio/PortfolioDashboard'));
const FeaturePlaceholder = React.lazy(() => import('@/pages/FeaturePlaceholder').then(m => ({ default: m.FeaturePlaceholder })));
const NotFoundPage = React.lazy(() => import('@/pages/NotFoundPage'));
const SplashScreen = React.lazy(() => import('@/components/Splash/SplashScreen').then(m => ({ default: m.SplashScreen })));
const OnboardingFlow = React.lazy(() => import('@/components/Onboarding/OnboardingFlow').then(m => ({ default: m.OnboardingFlow })));

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<GlobalLayout />}>
          <Route path="/" element={<PageTransition><Suspense fallback={<PageLoader />}><SplashScreen /></Suspense></PageTransition>} />
          <Route path="/onboarding" element={<PageTransition><Suspense fallback={<PageLoader />}><OnboardingFlow /></Suspense></PageTransition>} />

          <Route element={<AppLayout />}>
            <Route path="/home" element={<PageTransition><Suspense fallback={<PageLoader />}><HomePage /></Suspense></PageTransition>} />
            <Route path="/restaurants" element={<PageTransition><Suspense fallback={<PageLoader />}><RestaurantListingPage /></Suspense></PageTransition>} />
            <Route path="/profile" element={<PageTransition><Suspense fallback={<PageLoader />}><ProfilePage /></Suspense></PageTransition>} />
            <Route path="/wishlist" element={<PageTransition><Suspense fallback={<PageLoader />}><WishlistPage /></Suspense></PageTransition>} />
            <Route path="/notifications" element={<PageTransition><Suspense fallback={<PageLoader />}><NotificationsPage /></Suspense></PageTransition>} />
            <Route path="/settings" element={<PageTransition><Suspense fallback={<PageLoader />}><SettingsPage /></Suspense></PageTransition>} />
            <Route path="/portfolio" element={<PageTransition><Suspense fallback={<PageLoader />}><PortfolioDashboard /></Suspense></PageTransition>} />
            
            <Route path="/orders" element={<PageTransition><Suspense fallback={<PageLoader />}><FeaturePlaceholder title="My Orders" /></Suspense></PageTransition>} />
            <Route path="/coupons" element={<PageTransition><Suspense fallback={<PageLoader />}><FeaturePlaceholder title="Coupons" /></Suspense></PageTransition>} />
            <Route path="/wallet" element={<PageTransition><Suspense fallback={<PageLoader />}><FeaturePlaceholder title="Wallet" /></Suspense></PageTransition>} />
            <Route path="/addresses" element={<PageTransition><Suspense fallback={<PageLoader />}><FeaturePlaceholder title="Addresses" /></Suspense></PageTransition>} />
            <Route path="/payment" element={<PageTransition><Suspense fallback={<PageLoader />}><FeaturePlaceholder title="Payment" /></Suspense></PageTransition>} />
            <Route path="/support" element={<PageTransition><Suspense fallback={<PageLoader />}><FeaturePlaceholder title="Support" /></Suspense></PageTransition>} />
            <Route path="/invite" element={<PageTransition><Suspense fallback={<PageLoader />}><FeaturePlaceholder title="Invite Friends" /></Suspense></PageTransition>} />
          </Route>

          <Route path="/restaurant/:id" element={<PageTransition><Suspense fallback={<PageLoader />}><RestaurantDetailsPage /></Suspense></PageTransition>} />
          <Route path="/food/:id" element={<PageTransition><Suspense fallback={<PageLoader />}><FoodDetailsPage /></Suspense></PageTransition>} />
          <Route path="/cart" element={<PageTransition><Suspense fallback={<PageLoader />}><CartPage /></Suspense></PageTransition>} />
          <Route path="/checkout" element={<PageTransition><Suspense fallback={<PageLoader />}><CheckoutPage /></Suspense></PageTransition>} />
          <Route path="/tracking/:id" element={<PageTransition><Suspense fallback={<PageLoader />}><OrderTrackingPage /></Suspense></PageTransition>} />
          <Route path="/search" element={<PageTransition><Suspense fallback={<PageLoader />}><SearchPage /></Suspense></PageTransition>} />
          
          <Route path="*" element={<PageTransition><Suspense fallback={<PageLoader />}><NotFoundPage /></Suspense></PageTransition>} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

function AppContent() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background font-sans text-foreground selection:bg-primary/20">
      <CursorSpotlight />
      <CommandPalette />
      <main className="flex-1 pb-20 md:pb-0">
        <AnimatedRoutes />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </Router>
    </ErrorBoundary>
  );
}
