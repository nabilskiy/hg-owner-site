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

export const productPageIds = [
  'sell',
  'manage',
  'customers',
  'payments',
  'insights',
  'ai',
] as const;

export type ProductPageId = (typeof productPageIds)[number];

export const extraProductPageIds = ['manage', 'customers', 'payments', 'insights', 'ai'] as const;

export type ExtraProductPageId = (typeof extraProductPageIds)[number];

export const productPagePaths: Record<ProductPageId, string> = {
  sell: '/product/sell',
  manage: '/product/manage',
  customers: '/product/customers',
  payments: '/product/payments',
  insights: '/product/insights',
  ai: '/product/ai',
};

export const productPageBands: Record<ProductPageId, { band: string; bandFill: string }> = {
  sell: { band: '#cae7c6', bandFill: '#efe6b8' },
  manage: { band: '#F8D9D3', bandFill: '#fbecea' },
  customers: { band: '#D4EDED', bandFill: '#eaf6f6' },
  payments: { band: '#EED3E7', bandFill: '#f7eaf3' },
  insights: { band: '#ECE2AC', bandFill: '#f6f1d6' },
  ai: { band: '#D3D7EE', bandFill: '#eceef7' },
};

export function isProductPageId(value: string | undefined): value is ProductPageId {
  return productPageIds.some((id) => id === value);
}

export function isExtraProductPageId(value: string | undefined): value is ExtraProductPageId {
  return extraProductPageIds.some((id) => id === value);
}

export const solutionPageIds = [
  'tours',
  'events',
  'boats',
  'equipment',
  'transfers',
  'restaurants',
] as const;

export type SolutionPageId = (typeof solutionPageIds)[number];

export const solutionPagePaths: Record<SolutionPageId, string> = {
  tours: '/solutions/tours',
  events: '/solutions/events',
  boats: '/solutions/boats',
  equipment: '/solutions/equipment',
  transfers: '/solutions/transfers',
  restaurants: '/solutions/restaurants',
};

export const solutionPageBands: Record<SolutionPageId, { band: string; bandFill: string }> = {
  tours: { band: '#F8D9D3', bandFill: '#fbecea' },
  events: { band: '#cae7c6', bandFill: '#efe6b8' },
  boats: { band: '#ECE2AC', bandFill: '#f6f1d6' },
  equipment: { band: '#D3D7EE', bandFill: '#eceef7' },
  transfers: { band: '#D4EDED', bandFill: '#eaf6f6' },
  restaurants: { band: '#EED3E7', bandFill: '#f7eaf3' },
};

export function isSolutionPageId(value: string | undefined): value is SolutionPageId {
  return solutionPageIds.some((id) => id === value);
}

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
  manage: '/product/manage',
  customers: '/product/customers',
  payments: '/product/payments',
  insights: '/product/insights',
  marketplace: '/product/features#marketplace',
  aiAssistant: '/product/ai',
  tours: '/solutions/tours',
  events: '/solutions/events',
  transport: '/solutions/transfers',
  rentGear: '/solutions/equipment',
  boatRental: '/solutions/boats',
  restaurant: '/solutions/restaurants',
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
