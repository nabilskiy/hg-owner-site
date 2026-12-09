export interface MobileNavItem {
  href: string;
  label: string;
  external?: boolean;
  disclosure?: boolean;
  children?: { href: string; label: string }[];
}

interface Props {
  logoSrc: string;
  logoAlt: string;
  openLabel: string;
  closeLabel: string;
  menuLabel: string;
  items: MobileNavItem[];
  forTravelersLabel: string;
  forTravelersHref: string;
  languageLabel: string;
  languages: { code: string; label: string; current: boolean }[];
}

function externalProps(external: boolean | undefined) {
  return external ? { target: '_blank' as const, rel: 'noreferrer' } : {};
}

function Chevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4 6.5 8 10.5 12 6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Native disclosure so the links work before hydration.
 * client:load is used because the control sits in the header.
 * Submenu copy is not in the export, so disclosure rows are links with a chevron.
 */
export default function MobileMenu({
  logoSrc,
  logoAlt,
  openLabel,
  closeLabel,
  menuLabel,
  items,
  forTravelersLabel,
  forTravelersHref,
  languageLabel,
  languages,
}: Props) {
  const current = languages.find((language) => language.current) ?? languages[0];

  return (
    <details className="group ml-auto lg:ml-0 lg:hidden">
      <summary className="text-ink inline-flex size-11 shrink-0 cursor-pointer list-none items-center justify-center group-open:fixed group-open:top-0 group-open:right-3 group-open:z-[60] group-open:h-20 group-open:w-11 marker:content-none [&::-webkit-details-marker]:hidden">
        <svg
          width="18"
          height="14"
          viewBox="0 0 18 14"
          aria-hidden="true"
          className="group-open:hidden"
        >
          <path
            d="M1 1h16M1 7h16M1 13h16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="hidden group-open:block"
        >
          <path
            d="M10 3 5 8l5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="sr-only">
          <span className="group-open:hidden">{openLabel}</span>
          <span className="hidden group-open:inline">{closeLabel}</span>
        </span>
      </summary>
      <nav
        aria-label={menuLabel}
        className="fixed inset-0 z-50 flex flex-col bg-white px-[1.125rem] pb-8"
      >
        <div className="flex h-20 items-center">
          <img
            src={logoSrc}
            width="176"
            height="35"
            alt={logoAlt}
            className="h-[2.1875rem] w-auto"
          />
        </div>
        <ul className="mt-2">
          {items.map((item) =>
            item.children && item.children.length > 0 ? (
              <li key={item.label} className="border-b border-[#e7e5e2]">
                <details>
                  <summary className="text-ink flex min-h-14 cursor-pointer list-none items-center text-lg font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                    <span className="flex-1">{item.label}</span>
                    <Chevron />
                  </summary>
                  <ul className="pb-3">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <a
                          className="text-ink flex min-h-11 items-center pl-4 text-base font-medium"
                          href={child.href}
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ) : (
              <li key={item.label} className="border-b border-[#e7e5e2]">
                <a
                  className="text-ink flex min-h-14 items-center text-lg font-medium"
                  href={item.href}
                  {...externalProps(item.external)}
                >
                  <span className="flex-1">{item.label}</span>
                  {item.disclosure ? <Chevron /> : null}
                </a>
              </li>
            ),
          )}
        </ul>
        <div className="mt-auto flex flex-col gap-6">
          <a
            className="border-ink text-ink inline-flex h-12 items-center justify-center rounded-full border text-[0.9375rem] font-medium"
            href={forTravelersHref}
          >
            {forTravelersLabel}
          </a>
          <details className="relative">
            <summary className="text-ink flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 text-[0.9375rem] font-medium marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="sr-only">{languageLabel}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <circle
                  cx="8"
                  cy="8"
                  r="6.25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx="8"
                  cy="8"
                  rx="2.6"
                  ry="6.25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path d="M2 8h12" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              {current?.label}
              <Chevron />
            </summary>
            <ul className="mt-1">
              {languages.map((language) => (
                <li key={language.code}>
                  <button
                    type="button"
                    data-set-lang={language.code}
                    aria-current={language.current ? 'true' : undefined}
                    className="text-ink inline-flex min-h-11 cursor-pointer items-center border-0 bg-transparent p-0 text-left text-[0.9375rem] font-medium"
                  >
                    {language.label}
                  </button>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>
    </details>
  );
}
