/**
 * Application-wide constants — brand identity and global configuration.
 * Centralizing these keeps the brand consistent across every component.
 */

export const APP_NAME = 'Savorly';

export const APP_TAGLINE = 'Premium food delivery';

/** Default page title suffix, e.g. "Savorly — Menu" */
export const APP_TITLE_SUFFIX = 'Savorly';

/** App metadata used for SEO/meta tags (future-proofing). */
export const APP_DESCRIPTION =
  'Savorly — restaurant-quality meals delivered fast. Premium food delivery, your way.';

export const APP_URL = 'https://savorly.app';

/** Contact + social links shown in the footer. */
export const APP_CONTACT = {
  email: 'hello@savorly.app',
  phone: '+1 (555) 010-3456',
  address: '48 Culinary Ave, Flavor District, New York, NY',
} as const;

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'X (Twitter)', href: 'https://x.com' },
  { label: 'Facebook', href: 'https://facebook.com' },
] as const;
