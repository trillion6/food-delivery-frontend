import {
  Home,
  Utensils,
  ShoppingBag,
  Heart,
  UserCircle2,
  type LucideIcon,
} from 'lucide-react';

/**
 * Navigation constants — single source of truth for nav links.
 *
 * Centralizing links here (SOLID: single responsibility) means the header,
 * mobile menu, footer, and sitemaps all render from one data source.
 * Pages themselves live under `src/pages/` — these are placeholders until
 * the page layer is built.
 */

export interface NavItem {
  /** Route path (React Router) */
  to: string;
  /** Accessible label */
  label: string;
  /** Optional icon (rendered in menus) */
  icon?: LucideIcon;
}

/** Primary navigation — shown in the header and mobile menu. */
export const MAIN_NAV: NavItem[] = [
  { to: '/menu', label: 'Menu', icon: Utensils },
  { to: '/offers', label: 'Offers', icon: ShoppingBag },
  { to: '/favorites', label: 'Favorites', icon: Heart },
];

/** Quick links for the footer. */
export const FOOTER_NAV: NavItem[] = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/menu', label: 'Menu', icon: Utensils },
  { to: '/favorites', label: 'Favorites', icon: Heart },
  { to: '/account', label: 'Account', icon: UserCircle2 },
];

/** Company / legal links for the footer columns. */
export const COMPANY_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Careers', to: '/careers' },
  { label: 'Press', to: '/press' },
  { label: 'Blog', to: '/blog' },
] as const;

export const SUPPORT_LINKS = [
  { label: 'Help Center', to: '/help' },
  { label: 'Track Order', to: '/track' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Service', to: '/terms' },
] as const;

/** Routes hidden from navigation (e.g. detail pages) — lazy-load ready. */
export const ROUTES = {
  home: '/',
  menu: '/menu',
  offers: '/offers',
  favorites: '/favorites',
  account: '/account',
} as const;
