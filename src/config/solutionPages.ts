import toursTopUrl from '@/assets/solution-pages/tours-top.webp?url';
import toursBottomUrl from '@/assets/solution-pages/tours-bottom.webp?url';
import eventsTopUrl from '@/assets/solution-pages/events-top.webp?url';
import eventsBottomUrl from '@/assets/solution-pages/events-bottom.webp?url';
import boatsTopUrl from '@/assets/solution-pages/boats-top.webp?url';
import boatsBottomUrl from '@/assets/solution-pages/boats-bottom.webp?url';
import equipmentTopUrl from '@/assets/solution-pages/equipment-top.webp?url';
import equipmentBottomUrl from '@/assets/solution-pages/equipment-bottom.webp?url';
import transfersTopUrl from '@/assets/solution-pages/transfers-top.webp?url';
import transfersBottomUrl from '@/assets/solution-pages/transfers-bottom.webp?url';
import restaurantsTopUrl from '@/assets/solution-pages/restaurants-top.webp?url';
import restaurantsBottomUrl from '@/assets/solution-pages/restaurants-bottom.webp?url';
import { solutionPageBands, solutionPagePaths, type SolutionPageId } from '@/config/site';

export interface SolutionPageAssets {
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

const bannerSize = {
  topWidth: 1440,
  topHeight: 720,
  bottomWidth: 1440,
  bottomHeight: 720,
} as const;

export const solutionPageAssets: Record<SolutionPageId, SolutionPageAssets> = {
  tours: {
    path: solutionPagePaths.tours,
    ...solutionPageBands.tours,
    topBanner: toursTopUrl,
    bottomBanner: toursBottomUrl,
    ...bannerSize,
  },
  events: {
    path: solutionPagePaths.events,
    ...solutionPageBands.events,
    topBanner: eventsTopUrl,
    bottomBanner: eventsBottomUrl,
    ...bannerSize,
  },
  boats: {
    path: solutionPagePaths.boats,
    ...solutionPageBands.boats,
    topBanner: boatsTopUrl,
    bottomBanner: boatsBottomUrl,
    ...bannerSize,
  },
  equipment: {
    path: solutionPagePaths.equipment,
    ...solutionPageBands.equipment,
    topBanner: equipmentTopUrl,
    bottomBanner: equipmentBottomUrl,
    ...bannerSize,
  },
  transfers: {
    path: solutionPagePaths.transfers,
    ...solutionPageBands.transfers,
    topBanner: transfersTopUrl,
    bottomBanner: transfersBottomUrl,
    ...bannerSize,
  },
  restaurants: {
    path: solutionPagePaths.restaurants,
    ...solutionPageBands.restaurants,
    topBanner: restaurantsTopUrl,
    bottomBanner: restaurantsBottomUrl,
    ...bannerSize,
  },
};
