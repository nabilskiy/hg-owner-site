import * as Tabs from '@radix-ui/react-tabs';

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

  return (
    <Tabs.Root defaultValue={first}>
      <Tabs.List aria-label={label} className="flex gap-x-8 gap-y-2 overflow-x-auto">
        {tabs.map((tab) => (
          <Tabs.Trigger
            key={tab.id}
            value={tab.id}
            className="text-ink inline-flex min-h-11 shrink-0 cursor-pointer items-center border-0 border-b-2 border-transparent bg-transparent px-0 text-[15px] font-medium data-[state=active]:border-[#dc5034]"
          >
            {tab.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <div className="mt-12 grid items-start gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-16">
        <div>
          {tabs.map((tab) => (
            <Tabs.Content key={tab.id} value={tab.id}>
              {tab.title ? (
                <h3 className="text-ink max-w-[16ch] text-[32px] leading-[1.05] font-semibold tracking-[-0.03em] whitespace-pre-line lg:text-[40px]">
                  {tab.title}
                </h3>
              ) : null}
              {tab.body ? (
                <p className="text-ink mt-6 max-w-[36ch] text-[15px] leading-relaxed">{tab.body}</p>
              ) : null}
              {tab.highlight ? (
                <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed text-[#dc5034]">
                  {tab.highlight}
                </p>
              ) : null}
              {tab.points.length > 0 ? (
                <ul className="mt-8 border-t border-[#e4e8e6]">
                  {tab.points.map((point) => (
                    <li
                      key={point}
                      className="text-ink flex items-center gap-3 border-b border-[#e4e8e6] py-4 text-[15px]"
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
            </Tabs.Content>
          ))}
        </div>
        <div
          className="min-h-[420px] rounded-[28px] bg-[#d5dedb] lg:min-h-[520px]"
          aria-hidden="true"
        />
      </div>
    </Tabs.Root>
  );
}
