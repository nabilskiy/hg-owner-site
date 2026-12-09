import { useState } from 'react';
import * as Accordion from '@radix-ui/react-accordion';

export interface FaqEntry {
  q: string;
  a?: string;
}

export default function FaqAccordion({
  items,
  openFirst = true,
}: {
  items: readonly FaqEntry[];
  openFirst?: boolean;
}) {
  const [armed, setArmed] = useState(false);

  if (items.length === 0) {
    return null;
  }

  return (
    <Accordion.Root
      type="single"
      collapsible
      defaultValue={openFirst ? 'faq-0' : undefined}
      className={armed ? 'is-armed' : undefined}
      onValueChange={() => setArmed(true)}
    >
      {items.map((item, index) => (
        <Accordion.Item
          key={item.q}
          value={`faq-${index}`}
          className="group border-b border-[#e6e4e1]"
        >
          <Accordion.Header>
            <Accordion.Trigger className="text-ink flex min-h-16 w-full cursor-pointer items-center justify-between gap-6 border-0 bg-transparent py-5 text-start text-lg font-semibold">
              <span>{item.q}</span>
              <span className="text-ink group-data-[state=open]:bg-ink grid size-8 shrink-0 place-items-center rounded-full bg-[#eef0ee] group-data-[state=open]:text-white">
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path
                    d="M2.2 7h9.6"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M7 2.2v9.6"
                    className="origin-center group-data-[state=open]:scale-y-0 motion-safe:transition-[scale] motion-safe:duration-300"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="faq-panel text-ink max-w-[68ch] pb-5 text-[0.9375rem] leading-relaxed">
            {item.a}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
