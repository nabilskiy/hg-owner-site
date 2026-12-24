export const siteName = 'HolidayGet';

export function appUrl(): string {
  return import.meta.env.PUBLIC_APP_URL || 'https://example.com/app';
}

/** Destinations that are not pages in this repo. Replace when real URLs exist. */
export const externalLinks = {
  pricing: 'https://example.com/pricing',
  helpCenter: 'https://example.com/help',
  guides: 'https://example.com/guides',
  blog: 'https://example.com/blog',
  contact: 'https://example.com/contact',
  terms: 'https://example.com/terms',
  privacy: 'https://example.com/privacy',
  cookies: 'https://example.com/cookies',
  accessibility: 'https://example.com/accessibility',
  legalNotice: 'https://example.com/legal',
  support: 'https://example.com/support',
  about: 'https://example.com/about',
  accountDeletion: 'https://example.com/account-deletion',
  instagram: 'https://example.com/instagram',
  facebook: 'https://example.com/facebook',
  googlePlay: 'https://example.com/google-play',
  appStore: 'https://example.com/app-store',
} as const;

export const productZoneIds = [
  'sell',
  'manage',
  'customers',
  'payments',
  'insights',
  'marketplace',
] as const;

export const resourceMenuIds = ['helpCenter', 'guides', 'faq', 'blog', 'contact'] as const;

export const productMenu = ['allFeatures', ...productZoneIds] as const;

export const navItems = [
  { key: 'product', href: '/product/features', disclosure: true },
  { key: 'solutions', href: '/#solutions', disclosure: true },
  { key: 'marketplace', href: '/product/features#marketplace', disclosure: false },
  { key: 'pricing', href: '/#pricing', disclosure: false },
  { key: 'resources', href: '/#faq', disclosure: true },
] as const;

export const footerHrefs: Record<string, string> = {
  allFeatures: '/product/features',
  sell: '/product/sell',
  manage: '/product/features#manage',
  customers: '/product/features#customers',
  payments: '/product/features#payments',
  insights: '/product/features#insights',
  marketplace: '/product/features#marketplace',
  aiAssistant: '/product/features#ai',
  tours: '/#solutions',
  events: '/#solutions',
  transport: '/#solutions',
  rentGear: '/#solutions',
  boatRental: '/#solutions',
  restaurant: '/#solutions',
  helpCenter: externalLinks.helpCenter,
  guides: externalLinks.guides,
  faq: '/#faq',
  blog: externalLinks.blog,
  pricing: externalLinks.pricing,
  support: externalLinks.support,
  about: externalLinks.about,
  accountDeletion: externalLinks.accountDeletion,
  contact: externalLinks.contact,
  terms: externalLinks.terms,
  privacy: externalLinks.privacy,
  cookies: externalLinks.cookies,
  accessibility: externalLinks.accessibility,
  legalNotice: externalLinks.legalNotice,
};

export const socialLinks = [
  { id: 'instagram', href: externalLinks.instagram },
  { id: 'facebook', href: externalLinks.facebook },
] as const;
