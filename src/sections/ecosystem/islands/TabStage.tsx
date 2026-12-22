import { useEffect, useRef } from 'react';
import placeholderUrl from '@/assets/replace-placeholder.webp?url';
import { DEMO_VIDEOS, getCueIndex } from '@/sections/ecosystem/demoVideos';

const PLACEHOLDER_IDS = new Set(['payments', 'insights', 'marketplace']);

export default function TabStage({
  id,
  onCueChange,
}: {
  id: string;
  onCueChange?: (index: number | null) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const video = DEMO_VIDEOS[id];

  useEffect(() => {
    if (!video) {
      onCueChange?.(null);
      return;
    }

    const el = videoRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onCueChange?.(null);
      return;
    }

    let lastCue = -1;
    const syncCue = () => {
      const next = getCueIndex(el.currentTime, video.cues);
      if (next !== lastCue) {
        lastCue = next;
        onCueChange?.(next);
      }
    };

    const startPlayback = () => {
      if (el.readyState === 0) {
        el.load();
      }
      syncCue();
      void el.play().catch(() => {});
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startPlayback();
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    el.addEventListener('timeupdate', syncCue);

    const rect = el.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      startPlayback();
    }

    return () => {
      observer.disconnect();
      el.removeEventListener('timeupdate', syncCue);
      el.pause();
    };
  }, [video, onCueChange]);

  if (video) {
    return (
      <div className="relative mx-auto aspect-square w-full max-w-[min(100%,34rem)] lg:max-w-[min(100%,66svh)]">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster={video.poster}
          width={1080}
          height={1080}
          className="block h-full w-full object-contain"
        >
          <source src={video.webm} type="video/webm" />
          <source src={video.mp4} type="video/mp4" />
        </video>
      </div>
    );
  }

  if (!PLACEHOLDER_IDS.has(id)) return null;

  return (
    <div className="relative aspect-[700/560] w-full">
      <img
        src={placeholderUrl}
        alt=""
        width={554}
        height={554}
        className="absolute inset-0 h-full w-full object-contain"
      />
    </div>
  );
}
