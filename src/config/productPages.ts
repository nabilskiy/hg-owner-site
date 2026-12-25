import sellTopUrl from '@/assets/product-sell/banner-kayak.webp?url';
import sellBottomUrl from '@/assets/product-pages/sell-bottom.webp?url';
import manageTopUrl from '@/assets/product-pages/manage-top.webp?url';
import manageBottomUrl from '@/assets/product-pages/manage-bottom.webp?url';
import customersTopUrl from '@/assets/product-pages/customers-top.webp?url';
import customersBottomUrl from '@/assets/product-pages/customers-bottom.webp?url';
import paymentsTopUrl from '@/assets/product-pages/payments-top.webp?url';
import paymentsBottomUrl from '@/assets/product-pages/payments-bottom.webp?url';
import insightsUrl from '@/assets/product-pages/insights.webp?url';
import aiTopUrl from '@/assets/product-pages/ai-top.webp?url';
import aiBottomUrl from '@/assets/product-pages/ai-bottom.webp?url';
import { productPageBands, productPagePaths, type ProductPageId } from '@/config/site';

export interface ProductPageAssets {
  path: string;
  band: string;
  bandFill: string;
  topBanner: string;
  bottomBanner: string;
  topWidth: number;
  topHeight: number;
  bottomWidth: number;
  bottomHeight: number;
}

export const productPageAssets: Record<ProductPageId, ProductPageAssets> = {
  sell: {
    path: productPagePaths.sell,
    ...productPageBands.sell,
    topBanner: sellTopUrl,
    bottomBanner: sellBottomUrl,
    topWidth: 1600,
    topHeight: 1080,
    bottomWidth: 1440,
    bottomHeight: 720,
  },
  manage: {
    path: productPagePaths.manage,
    ...productPageBands.manage,
    topBanner: manageTopUrl,
    bottomBanner: manageBottomUrl,
    topWidth: 1440,
    topHeight: 720,
    bottomWidth: 1440,
    bottomHeight: 720,
  },
  customers: {
    path: productPagePaths.customers,
    ...productPageBands.customers,
    topBanner: customersTopUrl,
    bottomBanner: customersBottomUrl,
    topWidth: 1440,
    topHeight: 720,
    bottomWidth: 1440,
    bottomHeight: 720,
  },
  payments: {
    path: productPagePaths.payments,
    ...productPageBands.payments,
    topBanner: paymentsTopUrl,
    bottomBanner: paymentsBottomUrl,
    topWidth: 1440,
    topHeight: 720,
    bottomWidth: 1440,
    bottomHeight: 720,
  },
  insights: {
    path: productPagePaths.insights,
    ...productPageBands.insights,
    topBanner: insightsUrl,
    bottomBanner: insightsUrl,
    topWidth: 1440,
    topHeight: 720,
    bottomWidth: 1440,
    bottomHeight: 720,
  },
  ai: {
    path: productPagePaths.ai,
    ...productPageBands.ai,
    topBanner: aiTopUrl,
    bottomBanner: aiBottomUrl,
    topWidth: 1440,
    topHeight: 720,
    bottomWidth: 1440,
    bottomHeight: 720,
  },
};
