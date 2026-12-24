import { useEffect, useRef, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { DEMO_VIDEOS } from '@/sections/ecosystem/demoVideos';
import TabStage from '@/sections/ecosystem/islands/TabStage';

export interface EcosystemFeature {
  title: string;
  body: string;
}

export interface EcosystemTab {
  id: string;
  label: string;
  title: string;
  body: string;
  highlight: string;
  points: readonly string[];
  features: readonly EcosystemFeature[];
  learnMore: string;
  learnMoreHref: string;
}

export default function EcosystemTabs({
  label,
  tabs,
}: {
  label: string;
  tabs: readonly EcosystemTab[];
}) {
  const first = tabs[0]?.id ?? 'sell';
  const [value, setValue] = useState(first);
  const [activeCue, setActiveCue] = useState<number | null>(DEMO_VIDEOS[first] ? 0 : null);
  const [isDesktop, setIsDesktop] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    setActiveCue(DEMO_VIDEOS[value] ? 0 : null);
  }, [value]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tick = () => {
      const root = rootRef.current;
      if (!root || root.offsetHeight === 0 || paused.current) return;
      const box = root.getBoundingClientRect();
      if (box.bottom <= 0 || box.top >= window.innerHeight) return;
      setValue((current) => {
        const index = tabs.findIndex((tab) => tab.id === current);
        return tabs[(index + 1) % tabs.length]?.id ?? current;
      });
    };
    const id = window.setInterval(tick, 10500);
    return () => window.clearInterval(id);
  }, [tabs]);

  return (
    <div
      ref={rootRef}
      className="flex min-h-0 flex-1 flex-col"
      onPointerEnter={() => {
        paused.current = true;
      }}
      onPointerLeave={() => {
        paused.current = false;
      }}
      onFocusCapture={() => {
        paused.current = true;
      }}
      onBlurCapture={() => {
        paused.current = false;
      }}
    >
      <Tabs.Root
        value={value}
        onValueChange={(next) => {
          paused.current = true;
          setValue(next);
        }}
        className="flex min-h-0 flex-1 flex-col"
      >
        <Tabs.List
          aria-label={label}
          className="flex shrink-0 [scrollbar-width:none] flex-nowrap gap-x-8 overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((tab) => (
            <Tabs.Trigger
              key={tab.id}
              value={tab.id}
              className="text-ink inline-flex min-h-11 shrink-0 cursor-pointer items-center border-0 border-b-2 border-transparent bg-transparent px-0 text-[0.9375rem] font-medium focus-visible:outline-none data-[state=active]:border-[#dc5034]"
            >
              {tab.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <div className="mt-8 flex min-h-0 flex-1 flex-col lg:mt-6">
          {tabs.map((tab) => (
            <Tabs.Content
              key={tab.id}
              value={tab.id}
              className="grid grid-cols-1 gap-6 outline-none motion-safe:data-[state=active]:animate-[ecosystem-in_480ms_cubic-bezier(0.22,1,0.36,1)_both] lg:grid-cols-2 lg:grid-rows-[auto_auto] lg:gap-x-16 lg:gap-y-0"
            >
              <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
                {tab.title ? (
                  <h3 className="text-ink text-[2rem] leading-[1.05] font-semibold tracking-[-0.03em] whitespace-pre-line lg:text-[3.125rem] lg:leading-[3.25rem] lg:tracking-[-0.0625rem]">
                    {tab.title}
                  </h3>
                ) : null}
              </div>

              <div
                className="min-h-[17.5rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:min-h-0 lg:self-center"
                aria-hidden="true"
              >
                <TabStage id={tab.id} onCueChange={tab.id === value ? setActiveCue : undefined} />
              </div>

              <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:self-start lg:pt-6">
                <ul className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 sm:gap-y-6">
                  {(tab.features.length > 0
                    ? tab.features
                    : tab.points.map((point) => ({ title: point, body: '' }))
                  ).map((feature, idx) => {
                    const hasSync = isDesktop && tab.id === value && activeCue !== null;
                    const isActive = hasSync && activeCue === idx;
                    return (
                      <li
                        key={feature.title}
                        className={`flex items-start gap-3 transition-opacity duration-300 ${
                          hasSync && !isActive ? 'opacity-65' : 'opacity-100'
                        }`}
                      >
                        <span
                          className={`grid size-[1.375rem] shrink-0 place-items-center rounded-full text-[0.6875rem] leading-none font-semibold transition-all duration-300 ${
                            isActive
                              ? 'scale-110 bg-[#1ab5c1] text-white shadow-[0_0_0_4px_rgba(26,181,193,0.18)]'
                              : 'bg-[#d9f3f5] text-[#0f5a63]'
                          }`}
                        >
                          ✓
                        </span>
                        <span className="min-w-0">
                          <span className="text-ink block text-[1.125rem] leading-snug font-semibold">
                            {feature.title}
                          </span>
                          {feature.body ? (
                            <span className="mt-1 block text-base leading-snug text-[#6a6158]">
                              {feature.body}
                            </span>
                          ) : null}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                {tab.learnMore ? (
                  <a
                    href={tab.learnMoreHref}
                    className="mt-6 inline-flex text-base font-medium text-[#dc5034]"
                  >
                    {tab.learnMore} <span aria-hidden="true">→</span>
                  </a>
                ) : null}
              </div>
            </Tabs.Content>
          ))}
        </div>
      </Tabs.Root>
    </div>
  );
}
