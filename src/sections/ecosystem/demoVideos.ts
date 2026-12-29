import sellMp4 from '@/assets/ecosystem/sell.mp4?url';
import sellWebm from '@/assets/ecosystem/sell.webm?url';
import sellPoster from '@/assets/ecosystem/sell-poster.webp?url';
import manageMp4 from '@/assets/ecosystem/manage.mp4?url';
import manageWebm from '@/assets/ecosystem/manage.webm?url';
import managePoster from '@/assets/ecosystem/manage-poster.webp?url';
import customersMp4 from '@/assets/ecosystem/customers.mp4?url';
import customersWebm from '@/assets/ecosystem/customers.webm?url';
import customersPoster from '@/assets/ecosystem/customers-poster.webp?url';

export interface VideoSource {
  src: string;
  type: 'video/webm' | 'video/mp4';
}

export interface DemoVideoAsset {
  sources: readonly VideoSource[];
  poster: string;
  cues: readonly number[];
}

export const DEMO_VIDEOS: Readonly<Record<string, DemoVideoAsset>> = {
  sell: {
    // WebM (2.6 MB) is smaller than MP4 (3.1 MB)
    sources: [
      { src: sellWebm, type: 'video/webm' },
      { src: sellMp4, type: 'video/mp4' },
    ],
    poster: sellPoster,
    cues: [0, 1.65, 3.5, 5.1, 6.7, 8.1],
  },
  manage: {
    // MP4 (1.1 MB) is smaller than WebM (1.4 MB)
    sources: [
      { src: manageMp4, type: 'video/mp4' },
      { src: manageWebm, type: 'video/webm' },
    ],
    poster: managePoster,
    cues: [0, 1.5, 3.0, 4.5, 6.0, 7.5],
  },
  customers: {
    // MP4 (824 KB) is smaller than WebM (1.0 MB)
    sources: [
      { src: customersMp4, type: 'video/mp4' },
      { src: customersWebm, type: 'video/webm' },
    ],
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
