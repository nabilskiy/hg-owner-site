import sellMp4 from '@/assets/ecosystem/sell.mp4?url';
import sellWebm from '@/assets/ecosystem/sell.webm?url';
import sellPoster from '@/assets/ecosystem/sell-poster.webp?url';
import manageMp4 from '@/assets/ecosystem/manage.mp4?url';
import manageWebm from '@/assets/ecosystem/manage.webm?url';
import managePoster from '@/assets/ecosystem/manage-poster.webp?url';
import customersMp4 from '@/assets/ecosystem/customers.mp4?url';
import customersWebm from '@/assets/ecosystem/customers.webm?url';
import customersPoster from '@/assets/ecosystem/customers-poster.webp?url';

export interface DemoVideoAsset {
  mp4: string;
  webm: string;
  poster: string;
  cues: readonly number[];
}

export const DEMO_VIDEOS: Readonly<Record<string, DemoVideoAsset>> = {
  sell: {
    mp4: sellMp4,
    webm: sellWebm,
    poster: sellPoster,
    cues: [0, 1.65, 3.5, 5.1, 6.7, 8.1],
  },
  manage: {
    mp4: manageMp4,
    webm: manageWebm,
    poster: managePoster,
    cues: [0, 2.5, 5.1, 7.5],
  },
  customers: {
    mp4: customersMp4,
    webm: customersWebm,
    poster: customersPoster,
    cues: [0, 2.55, 5.1, 7.5],
  },
};

export function getCueIndex(time: number, cues: readonly number[]): number {
  let active = 0;
  for (let i = 0; i < cues.length; i += 1) {
    if (time >= cues[i]!) active = i;
  }
  return active;
}
