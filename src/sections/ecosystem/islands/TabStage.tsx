import sellUrl from '@/assets/product-features/sell.svg?url';
import manageUrl from '@/assets/product-features/manage.svg?url';
import customersUrl from '@/assets/product-features/customers.svg?url';
import paymentsUrl from '@/assets/product-features/payments.svg?url';
import insightsUrl from '@/assets/product-features/insights.svg?url';
import marketplaceUrl from '@/assets/product-features/marketplace.svg?url';

const visuals: Record<string, { src: string; width: number; height: number }> = {
  sell: { src: sellUrl, width: 700, height: 574 },
  manage: { src: manageUrl, width: 700, height: 599 },
  customers: { src: customersUrl, width: 700, height: 614 },
  payments: { src: paymentsUrl, width: 700, height: 619 },
  insights: { src: insightsUrl, width: 700, height: 601 },
  marketplace: { src: marketplaceUrl, width: 700, height: 560 },
};

export default function TabStage({ id }: { id: string }) {
  const visual = visuals[id];
  if (!visual) return null;

  return (
    <div className="relative aspect-[700/560] w-full">
      <img
        src={visual.src}
        alt=""
        width={visual.width}
        height={visual.height}
        className="absolute inset-0 h-full w-full object-contain"
      />
    </div>
  );
}
