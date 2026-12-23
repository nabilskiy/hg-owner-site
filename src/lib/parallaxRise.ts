export interface ParallaxUpdateState {
  progress: number;
  pinned: boolean;
  rect: DOMRect;
  reduced: boolean;
}

export interface ParallaxRiseOptions {
  capDesktopRise?: boolean;
  onUpdate?: (state: ParallaxUpdateState) => void;
}

const desktopQuery = window.matchMedia('(min-width: 1024px)');
const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

export function initParallaxRise(root: HTMLElement, options: ParallaxRiseOptions = {}): void {
  const track = root.querySelector<HTMLElement>('[data-track]');
  const ghost = root.querySelector<HTMLElement>('[data-ghost]');
  const ink = root.querySelector<HTMLElement>('[data-ink]');
  if (!track || !ghost || !ink) return;

  let rise = 0;
  let unit = 1;
  let rafId = 0;

  const measure = () => {
    unit = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 || 1;
    rise = Math.max(ink.offsetTop - ghost.offsetTop - 12 * unit, 0);
  };

  const render = () => {
    rafId = 0;
    if (track.offsetHeight === 0) return;

    const pinned = desktopQuery.matches;
    const rect = track.getBoundingClientRect();
    ghost.style.clipPath = '';

    if (reduceMotionQuery.matches) {
      ink.style.transform = '';
      ghost.style.filter = '';
      options.onUpdate?.({ progress: 1, pinned, rect, reduced: true });
      return;
    }

    const travel = pinned
      ? Math.max(track.offsetHeight - window.innerHeight, 0)
      : window.innerHeight * 0.45;
    const passed = pinned
      ? Math.min(Math.max(-rect.top, 0), travel)
      : Math.min(Math.max(window.innerHeight * 0.62 - rect.top, 0), travel);
    const riseDistance =
      pinned && options.capDesktopRise ? Math.min(travel, window.innerHeight * 0.7) : travel;
    const progress =
      riseDistance === 0 ? (options.capDesktopRise ? 1 : 0) : Math.min(passed / riseDistance, 1);

    ink.style.transform = `translate3d(0, ${(-rise * progress).toFixed(2)}px, 0)`;
    ghost.style.filter = progress > 0.01 ? `blur(${(progress * 6 * unit).toFixed(2)}px)` : '';
    options.onUpdate?.({ progress, pinned, rect, reduced: false });
  };

  const schedule = () => {
    if (!rafId) rafId = window.requestAnimationFrame(render);
  };

  const handleResize = () => {
    measure();
    schedule();
  };

  measure();
  render();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', handleResize, { passive: true });
  reduceMotionQuery.addEventListener('change', schedule);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(handleResize);
    observer.observe(track);
    observer.observe(ghost);
    observer.observe(ink);
  }
  document.fonts?.ready.then(handleResize);
}
