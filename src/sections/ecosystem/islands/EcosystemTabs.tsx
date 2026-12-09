import { useEffect, useRef, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import TabStage from '@/sections/ecosystem/islands/TabStage';

export interface EcosystemTab {
  id: string;
  label: string;
  title: string;
  body: string;
  highlight: string;
  points: readonly string[];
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
  const rootRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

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
    const id = window.setInterval(tick, 5000);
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
              className="grid items-stretch gap-8 outline-none motion-safe:data-[state=active]:animate-[ecosystem-in_480ms_cubic-bezier(0.22,1,0.36,1)_both] lg:grid-cols-2 lg:gap-16"
            >
              <div className="min-h-0">
                {tab.title ? (
                  <h3 className="text-ink text-[1.75rem] leading-[1.05] font-semibold tracking-[-0.03em] whitespace-pre-line lg:text-[2rem]">
                    {tab.title}
                  </h3>
                ) : null}
                {tab.body ? (
                  <p className="text-ink mt-3 text-sm leading-relaxed">{tab.body}</p>
                ) : null}
                {tab.highlight ? (
                  <p className="mt-2 text-sm leading-relaxed text-[#dc5034]">{tab.highlight}</p>
                ) : null}
                {tab.points.length > 0 ? (
                  <ul className="mt-4 border-t border-[#e4e8e6]">
                    {tab.points.map((point) => (
                      <li
                        key={point}
                        className="text-ink flex items-center gap-3 border-b border-[#e4e8e6] py-2.5 text-sm"
                      >
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#1fa39a] text-white">
                          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                            <path
                              d="M2.2 6.1 4.7 8.6 9.8 3.4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <div className="min-h-[17.5rem] lg:h-full lg:min-h-0" aria-hidden="true">
                <TabStage id={tab.id} />
              </div>
            </Tabs.Content>
          ))}
        </div>
      </Tabs.Root>
    </div>
  );
}
