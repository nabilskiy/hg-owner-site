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
    let isVisible = false;

    const syncCue = () => {
      const next = getCueIndex(el.currentTime, video.cues);
      if (next !== lastCue) {
        lastCue = next;
        onCueChange?.(next);
      }
    };

    const syncPlayback = () => {
      if (isVisible && !document.hidden) {
        if (el.readyState === 0) el.load();
        syncCue();
        void el.play().catch(() => {});
      } else {
        el.pause();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          syncPlayback();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    el.addEventListener('timeupdate', syncCue);
    document.addEventListener('visibilitychange', syncPlayback);

    const rect = el.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      isVisible = true;
      syncPlayback();
    }

    return () => {
      observer.disconnect();
      el.removeEventListener('timeupdate', syncCue);
      document.removeEventListener('visibilitychange', syncPlayback);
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
          {video.sources.map((source) => (
            <source key={source.src} src={source.src} type={source.type} />
          ))}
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
