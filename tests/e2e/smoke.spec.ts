import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = [
  { path: '/', expectedPath: '/', lang: 'en', base: '/' },
  { path: '/hr/', expectedPath: '/hr', lang: 'hr', base: '/' },
  { path: '/product/sell', expectedPath: '/product/sell', lang: 'en', base: '/product/sell' },
  {
    path: '/hr/product/sell',
    expectedPath: '/hr/product/sell',
    lang: 'hr',
    base: '/product/sell',
  },
  { path: '/product/manage', expectedPath: '/product/manage', lang: 'en', base: '/product/manage' },
  {
    path: '/hr/product/manage',
    expectedPath: '/hr/product/manage',
    lang: 'hr',
    base: '/product/manage',
  },
  {
    path: '/product/customers',
    expectedPath: '/product/customers',
    lang: 'en',
    base: '/product/customers',
  },
  {
    path: '/hr/product/customers',
    expectedPath: '/hr/product/customers',
    lang: 'hr',
    base: '/product/customers',
  },
  {
    path: '/product/payments',
    expectedPath: '/product/payments',
    lang: 'en',
    base: '/product/payments',
  },
  {
    path: '/hr/product/payments',
    expectedPath: '/hr/product/payments',
    lang: 'hr',
    base: '/product/payments',
  },
  {
    path: '/product/insights',
    expectedPath: '/product/insights',
    lang: 'en',
    base: '/product/insights',
  },
  {
    path: '/hr/product/insights',
    expectedPath: '/hr/product/insights',
    lang: 'hr',
    base: '/product/insights',
  },
  { path: '/product/ai', expectedPath: '/product/ai', lang: 'en', base: '/product/ai' },
  {
    path: '/hr/product/ai',
    expectedPath: '/hr/product/ai',
    lang: 'hr',
    base: '/product/ai',
  },
  {
    path: '/product/features',
    expectedPath: '/product/features',
    lang: 'en',
    base: '/product/features',
  },
  {
    path: '/hr/product/features',
    expectedPath: '/hr/product/features',
    lang: 'hr',
    base: '/product/features',
  },
  {
    path: '/solutions/tours',
    expectedPath: '/solutions/tours',
    lang: 'en',
    base: '/solutions/tours',
  },
  {
    path: '/hr/solutions/tours',
    expectedPath: '/hr/solutions/tours',
    lang: 'hr',
    base: '/solutions/tours',
  },
  {
    path: '/solutions/events',
    expectedPath: '/solutions/events',
    lang: 'en',
    base: '/solutions/events',
  },
  {
    path: '/hr/solutions/events',
    expectedPath: '/hr/solutions/events',
    lang: 'hr',
    base: '/solutions/events',
  },
  {
    path: '/solutions/boats',
    expectedPath: '/solutions/boats',
    lang: 'en',
    base: '/solutions/boats',
  },
  {
    path: '/hr/solutions/boats',
    expectedPath: '/hr/solutions/boats',
    lang: 'hr',
    base: '/solutions/boats',
  },
  {
    path: '/solutions/equipment',
    expectedPath: '/solutions/equipment',
    lang: 'en',
    base: '/solutions/equipment',
  },
  {
    path: '/hr/solutions/equipment',
    expectedPath: '/hr/solutions/equipment',
    lang: 'hr',
    base: '/solutions/equipment',
  },
  {
    path: '/solutions/transfers',
    expectedPath: '/solutions/transfers',
    lang: 'en',
    base: '/solutions/transfers',
  },
  {
    path: '/hr/solutions/transfers',
    expectedPath: '/hr/solutions/transfers',
    lang: 'hr',
    base: '/solutions/transfers',
  },
  {
    path: '/solutions/restaurants',
    expectedPath: '/solutions/restaurants',
    lang: 'en',
    base: '/solutions/restaurants',
  },
  {
    path: '/hr/solutions/restaurants',
    expectedPath: '/hr/solutions/restaurants',
    lang: 'hr',
    base: '/solutions/restaurants',
  },
] as const;

for (const route of routes) {
  test(`${route.path} loads with lang="${route.lang}", valid hreflang, one h1, and zero axe violations`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => {
      errors.push(error.message);
    });

    await page.goto(route.path);
    const normalizedPath = new URL(page.url()).pathname.replace(/\/$/, '') || '/';
    expect(normalizedPath).toBe(route.expectedPath);
    await expect(page.locator('html')).toHaveAttribute('lang', route.lang);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('meta[http-equiv="refresh"]')).toHaveCount(0);

    const expectedEn = route.base === '/' ? '/' : route.base;
    const expectedHr = route.base === '/' ? '/hr/' : `/hr${route.base}`;
    const enHref = await page.locator('link[rel="alternate"][hreflang="en"]').getAttribute('href');
    const hrHref = await page.locator('link[rel="alternate"][hreflang="hr"]').getAttribute('href');
    const defaultHref = await page
      .locator('link[rel="alternate"][hreflang="x-default"]')
      .getAttribute('href');
    expect(enHref ? new URL(enHref).pathname : '').toBe(expectedEn);
    expect(hrHref ? new URL(hrHref).pathname : '').toBe(expectedHr);
    expect(defaultHref ? new URL(defaultHref).pathname : '').toBe(expectedEn);

    expect(errors).toEqual([]);

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test('switching language navigates between static locale routes', async ({ page }) => {
  await page.goto('/');
  const header = page.getByRole('banner');
  await header.locator('details').last().locator('summary').click();
  await header.getByRole('link', { name: 'HR', exact: true }).click();
  await page.waitForURL('**/hr/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'hr');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);

  await page.goto('/product/sell');
  const sellHeader = page.getByRole('banner');
  await sellHeader.locator('details').last().locator('summary').click();
  await sellHeader.getByRole('link', { name: 'HR', exact: true }).click();
  await page.waitForURL('**/hr/product/sell');
  await expect(page.locator('html')).toHaveAttribute('lang', 'hr');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
});
