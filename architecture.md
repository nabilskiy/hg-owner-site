# HolidayGet Landing — Architecture & Rules

Single source of truth for humans and AI agents working on this repo.
If code and this document disagree, fix one of them in the same PR.

## 1. Goal

A large informational marketing landing page for HolidayGet (ecosystem for experience businesses).

- No backend. Fully static output.
- Languages: EN and HR (more may be added).
- Priorities, in order: **speed → adaptivity → visual quality / animations → maintainability**.
- Design source: `design/slide_1` through `design/slide_13_footer`, plus the full-page export `design/Home — v7 (1440).png`. Mobile baseline width is 375px. Supporting frames: `design/Navigation — menu open (375).png`, `design/CTAs.png`, and Figma `Product 1440` / `Sell`.
- The homepage block order matches those slides. Further work is detail and animation inside the existing blocks. Do not invent assets, nav submenu items, collapsed FAQ answers, store URLs, or a video file.
- `design/scaffold-prompt.md` is the original scaffold brief, not the visual source.

### Targets

| Metric (mobile, Lighthouse, production) | Target |
|---|---|
| Performance | ≥ 95 |
| Accessibility / Best Practices / SEO | ≥ 95 / ≥ 95 / 100 |
| LCP | < 2.0 s |
| CLS | < 0.05 |
| INP | < 200 ms |
| JS shipped on first view (gzip) | < 80 KB |
| JS shipped for the whole page (gzip) | < 150 KB |

## 2. Stack

| Area | Choice |
|---|---|
| Framework | **Astro** (latest stable), static output (`output: 'static'`) |
| Interactive parts | **React** islands via `@astrojs/react` |
| Language | TypeScript, `strict: true` |
| Styling | **Tailwind CSS** (v4, via `@tailwindcss/vite`), design tokens in `@theme` |
| UI animation | CSS transitions/keyframes + native scripts in `.astro` sections. Shared helpers live in `src/lib/parallaxRise.ts` and `src/lib/reveal.ts` |
| Scroll animation | Sticky tracks, `transform`/`filter`, `ResizeObserver`, and `requestAnimationFrame` via `src/lib/parallaxRise.ts`. Do not add GSAP for this parallax |
| Carousel | Native pointer/scroll carousel in `SellCarousel.astro`. No external carousel library |
| Accordion / tabs | Radix UI primitives (or native `<details>` where no animation is needed) |
| Fonts | Self-hosted **Outfit** via **Fontsource**, `font-display: swap`, preloaded critical weights only |
| Images | `astro:assets` (AVIF/WebP, `srcset`, explicit width/height) |
| i18n | Astro built-in i18n routing + typed JSON dictionaries |
| SEO | `@astrojs/sitemap`, canonical + `hreflang`, Open Graph, JSON-LD (Organization, FAQPage) |
| Cookie consent | `vanilla-cookieconsent` (or equivalent); analytics load only after consent |
| Package manager | **pnpm**, Node LTS pinned in `.nvmrc` and `engines` |
| Lint / format | ESLint (typescript-eslint, astro, jsx-a11y), Prettier (`prettier-plugin-astro`, `prettier-plugin-tailwindcss`) |
| Tests | Playwright (smoke + a11y with `@axe-core/playwright`), Lighthouse CI |
| IaC | **AWS CDK (TypeScript)** in `infra/` |
| CI/CD | GitHub Actions → AWS via OIDC (no long-lived keys) |

## 3. Hosting on AWS

```
Browser → Route 53 → CloudFront ──► S3 (private bucket, Origin Access Control)
                        │
                        ├─ CloudFront Function (viewer-request): URL rewrite + locale redirect on "/"
                        ├─ Response Headers Policy: HSTS, CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
                        └─ ACM certificate (us-east-1)
```

- **S3**: private, block all public access, versioning on. Access only through CloudFront OAC.
- **CloudFront**: HTTP/2 + HTTP/3, Brotli/gzip on, `redirect-to-https`, custom error response → `/404.html`.
- **URL rewrite function**: `/` serves English directly (no redirect); `/hr/` → `/hr/index.html`, `/product/sell` → `/product/sell/index.html`, `/hr/product/sell` → `/hr/product/sell/index.html` (Astro `build.format: 'directory'`). Legacy `/en/*` paths 301-redirect to unprefixed `/*`.
- **Static pages per locale**: Astro uses `i18n.routing: { prefixDefaultLocale: false }`. EN builds unprefixed (`/`, `/marketplace/`, `/pricing/`, `/for-travelers/`, `/product/sell/`, `/product/manage/`, `/product/customers/`, `/product/payments/`, `/product/insights/`, `/product/ai/`, `/product/features/`, `/solutions/tours/`, `/solutions/events/`, `/solutions/boats/`, `/solutions/equipment/`, `/solutions/transfers/`, `/solutions/restaurants/`), HR builds under `/hr/` with the same paths. Each HTML file contains one locale tree only.
- **Cache policy**:
  - `/_astro/*` (hashed assets): `Cache-Control: public, max-age=31536000, immutable`
  - `*.html`, `sitemap*.xml`, `robots.txt`: `Cache-Control: public, max-age=0, must-revalidate`
  - Other `public/` files (images, fonts not hashed): `max-age=86400`
- **Deploy**: build → `aws s3 sync` (two passes: assets with long cache, HTML with no-cache; `--delete`) → CloudFront invalidation of `/*.html`-type paths (or `/*`).
- **Environments**: `staging` and `production` — separate stacks, parameters via CDK context. Staging is protected (basic auth in the CloudFront Function or IP allowlist) and sends `X-Robots-Tag: noindex`.
- **Fallback option** if infra effort becomes a problem: AWS Amplify Hosting (same Astro build). Record such a decision in `docs/decisions.md`.

## 4. Repository structure

```
/
├─ architecture.md
├─ README.md
├─ design/                      # slide_1 … slide_13_footer + full-page v7 export, not shipped
├─ docs/
│  └─ decisions.md              # ADR-style log, one short entry per decision
├─ public/                      # favicon, robots.txt, og images, static files
├─ src/
│  ├─ assets/                   # images, svg (processed by astro:assets)
│  ├─ components/
│  │  ├─ hero/                  # HeroTop shared across hero sections
│  │  ├─ ui/                    # Button, Container, SectionHeading, Card… (.astro, no logic)
│  │  └─ layout/                # Header, HeaderLanguage, MobileMenu, Footer, ScrollCta
│  ├─ sections/                 # <Name>.astro + islands/*.tsx only if interactive
│  │  ├─ hero/                  # Scroll-triggered hero-channels video + poster
│  │  ├─ sound-familiar/        # HTML/CSS notification cards with inline icons
│  │  ├─ owner-intro/
│  │  ├─ owner-app/
│  │  ├─ create-once/
│  │  ├─ channels/              # Hub-and-spoke WebP collage
│  │  ├─ effect/
│  │  ├─ solutions/
│  │  ├─ getting-started/
│  │  ├─ ecosystem/             # Tabs + demoVideos.ts (1:1 MP4/WebM loops)
│  │  ├─ pricing/
│  │  ├─ faq/                   # Shared FAQ section (default + compact variants)
│  │  ├─ product-page/          # shared /product/* and /solutions/* page sections
│  │  ├─ inner-page/            # Marketplace, Pricing, For travelers sections
│  │  └─ product-features/      # /product/features sections
│  ├─ islands/                  # shared React islands (CookieSettings)
│  ├─ i18n/
│  │  ├─ config.ts              # locales, default locale
│  │  ├─ utils.ts               # getLangFromUrl, useTranslations, stripLocalePrefix, localizedPath
│  │  └─ dictionaries/en.json, hr.json
│  ├─ config/
│  │  ├─ site.ts                # nav, social links, APP_URL, legal links, product and solution page ids
│  │  ├─ productPages.ts        # banners and band colors for shared product pages
│  │  └─ solutionPages.ts       # banners and band colors for shared solution pages
│  ├─ lib/
│  │  ├─ parallaxRise.ts        # shared scroll-linked rise + blur (ResizeObserver + rAF)
│  │  ├─ reveal.ts              # shared [data-reveal] IntersectionObserver controller
│  │  ├─ consent.ts             # consent state + analytics loader
│  │  └─ seo.ts                 # canonical, per-route hreflang, JSON-LD builders
│  ├─ layouts/BaseLayout.astro  # <html lang>, head, SEO, preload, Header/Footer, CookieSettings
│  ├─ views/                    # HomePage, ProductPage, ProductSellPage, ProductFeaturesPage, SolutionPage, MarketplacePage, PricingPage, TravelersPage
│  ├─ pages/
│  │  ├─ index.astro, marketplace.astro, pricing.astro, for-travelers.astro, product/{sell,features,[page]}.astro, solutions/[page].astro
│  │  ├─ [lang]/index.astro, [lang]/marketplace.astro, [lang]/pricing.astro, [lang]/for-travelers.astro, [lang]/product/{sell,features,[page]}.astro, [lang]/solutions/[page].astro
│  │  └─ 404.astro
│  └─ styles/global.css         # @import "tailwindcss"; @theme tokens; base styles
├─ tests/e2e/                   # Playwright specs
├─ infra/                       # AWS CDK app (bin/, lib/, cdk.json)
├─ .github/workflows/           # ci.yml (lint, typecheck, build, e2e, lhci), deploy.yml
├─ astro.config.mjs
├─ tsconfig.json
└─ package.json
```

Path aliases: `@/*` → `src/*`.

## 5. Page composition

`src/views/HomePage.astro` assembles the page. `src/pages/index.astro` and `src/pages/[lang]/index.astro` both render it. Order:

1. Header
2. **Hero** — "One phone. A whole lot of business." Store badges, static composite, "Watch how it works"
3. **Sound familiar** (`sound-familiar`) — "They're already here. Are you?" Four problem cards
4. **Owner intro** — parallax. Gray "I run a business. / Not a circus." Black "You run the business. / Don't let it run you." rises onto it
5. **Owner app** — four benefit cards
6. **Create once** — parallax. Gray "Why am I selling in five places…". Black "Create once. Sell everywhere."
7. **Channels** — device collage
8. **Effect** — parallax, then three stats: +25%, +40%, 3×
9. **Solutions** — "Built for every kind of experience" and the coverage figure. Six categories in a row: Tours & Activities, Events & Tickets, Boat rental, Equipment Rental, Transfers & Transport, Restaurants
10. **Getting started** — "Start selling in four steps". Registration, Create Experience, Publish, Get bookings. One-shot reveal
11. **Ecosystem** — tabs: Sell, Manage, Customers, Payments, Insights, Marketplace. Sell has the visible copy
12. **Pricing** — parallax. Gray "How much of my revenue will this cost me?". Black "We're in your business. Not in your pocket." Three columns below the text: Fixed, 0% on direct bookings, 15-day trial. No plan pills
13. **FAQ** — accordion. Emits FAQPage JSON-LD
14. **Scroll CTA** — "Start free" and "See how it works"
15. Footer

Parallax sections (owner intro, create once, effect, pricing) share one behavior: the gray line stays, the black line rises toward it, the gray blurs up to 6px, and `prefers-reduced-motion` leaves both lines in place. The script lives in the section. It is not a React island and not GSAP.

**Scroll CTA.** Fixed at the bottom-right after a short scroll. When the footer line "Follow product updates and Owner stories" enters the viewport, the same two buttons animate into the footer, centered under that line. Scrolling back plays the move in reverse. Instagram and Facebook stay on the follow row. The footer language and cookie row stays clear because the buttons have left the corner.

**Header.** Desktop: Product, Solutions, Marketplace, Pricing, Resources, "For travelers", language. No primary CTA in the bar. Mobile bar: logo, language, menu button. Open menu (`design/Navigation — menu open (375).png`): Product, Solutions, and Resources are disclosures; Marketplace and Pricing are plain links; "For travelers" and the language control sit at the bottom. Submenu items are not in the export — render the triggers only. Marketplace goes to `/marketplace`, Pricing to `/pricing`, For travelers to `/for-travelers`.

**Footer.** Follow row ("Follow product updates and Owner stories", Instagram, Facebook), then the docked CTA row, then Product, Solutions (the same six labels), Resources, Company and legal. Utility row: language, "Cookie settings".

**Hero media.** The hero renders an LCP WebP poster (`hero-channels-poster.webp`) preloaded in `<head>` with `fetchpriority="high"`, and plays `hero-channels.mp4` automatically on scroll (no React island). Store badges and "Start free" use URLs from `site.ts` (`PUBLIC_APP_URL` and store links). Do not invent those URLs.

**Ecosystem demo videos.** Shared `1080×1080` loops live in `src/assets/ecosystem/` and are mapped in `src/sections/ecosystem/demoVideos.ts` with smallest-codec-first `<source>` order and cue timestamps shared between `#ecosystem` (`TabStage.tsx`) and `/product/features` (`FeaturesZones.astro`).

**Copy.** Visible strings come from the dictionaries. Collapsed FAQ answers that are not in the export stay unwritten.

**Hydration.**

| Piece | How |
|---|---|
| Header, Mobile menu, Footer, Hero, sound familiar, owner intro, owner app, create once, channels, effect, solutions, getting started, pricing, scroll CTA | Static `.astro` (zero React on first paint). Scroll and reveal scripts stay in the section or `src/lib/` |
| Ecosystem tabs | Radix tabs island. `client:visible` |
| FAQ | Radix accordion island. `client:visible`. One panel open |
| Cookie settings | `client:idle` |

**Routes.** `/` (`HomePage`), `/marketplace` (`MarketplacePage`), `/pricing` (`PricingPage`), `/for-travelers` (`TravelersPage`), `/product/features` (`ProductFeaturesPage`), the shared product pages `/product/sell`, `/product/manage`, `/product/customers`, `/product/payments`, `/product/insights`, `/product/ai` (`ProductPage`), and the shared solution pages `/solutions/tours`, `/solutions/events`, `/solutions/boats`, `/solutions/equipment`, `/solutions/transfers`, `/solutions/restaurants` (`SolutionPage`), plus `/hr/` equivalents for Croatian. Product and solution pages share one template: hero, coloured band, carousel, explore cards, steps, bottom banner and FAQ. The photo keeps the page slogan; the band pulls up a different subheading, plus a description where the dictionary has one. Page colour, banners and copy come from `productPages.ts` / `solutionPages.ts` and the matching dictionaries. Sell keeps its channel diagram. Insights uses a fan-in of booking sources into Owner App. Other product and solution bands use a labelled card chain with traveling dots. Linear band chains glow the first and last cards. Insights glows the first and last source pills and Owner App. Sell glows Tourist and Owner App. Legacy unused v3 sections (`what-changes`, `beyond-basics`, `testimonials`, `final-cta`) have been removed.

## 6. Rules

### 6.1 Astro vs React
1. Default to `.astro`. A React island is allowed **only** when the component needs client state or events. Scroll parallax and one-shot reveals stay in the section script.
2. Hydration directive is mandatory and deliberate: `client:visible` for below-the-fold interactive islands (`EcosystemTabs`, `FaqAccordion`), `client:idle` for `CookieSettings`. No `client:load` React islands on first paint; the mobile menu is static `.astro`. Never use `client:only` unless a library cannot SSR; justify in a comment.
3. Islands receive plain serializable props (strings, numbers, arrays). Pass translated strings from the `.astro` parent; do not import dictionaries inside islands.
4. Each island must render a meaningful static HTML shell (no empty placeholders, no layout shift on hydration).
5. No global state libraries. Local `useState` / `useReducer` only.

### 6.2 Content and i18n
1. **No user-facing string is hardcoded** in components. Everything comes from `src/i18n/dictionaries/*.json` via `useTranslations(lang)`.
2. Dictionary keys are namespaced by section: `hero.title`, `faq.items.0.q`. The `en.json` shape is the type; `hr.json` must satisfy it (typecheck fails otherwise).
3. Untranslated HR strings are copied from EN and marked in `docs/todo-translations.md`, never left empty.
4. Default locale (`en`) links stay unprefixed (`/`, `/marketplace`, `/pricing`, `/for-travelers`, `/product/sell`, `/product/manage`, `/product/features`); non-default locales (`hr`) are prefixed (`/hr/`, `/hr/marketplace`, `/hr/pricing`, `/hr/for-travelers`, `/hr/product/sell`, `/hr/product/manage`, `/hr/product/features`) via `localizedPath(lang, path)`. External URLs and the product app URL live in `src/config/site.ts` (`APP_URL` from `PUBLIC_APP_URL`).
5. Every page has `<html lang>`, canonical, and `hreflang` alternates including `x-default`.

### 6.3 Styling
1. Tailwind utilities only. No inline `style`, no CSS modules. Component-level CSS is allowed only in `global.css` under `@layer components` for things utilities cannot express.
2. **Design tokens first**: colors, radii, shadows, spacing scale, font families, and container widths are defined once in `@theme` in `global.css`. Do not use arbitrary values (`w-[413px]`) unless the design demands it; if you do, add a comment.
3. **Mobile-first**. Base styles target 375px; scale up with `sm/md/lg/xl`. Verify at 375, 768, 1024, 1440.
4. No horizontal page scroll at any width. Wide content scrolls inside its own container.
5. Support light theme only unless the design adds dark mode; use `color-scheme` accordingly.
6. Class order is enforced by `prettier-plugin-tailwindcss`.

### 6.4 Performance
1. LCP element (hero visual) is preloaded, `fetchpriority="high"`, never lazy.
2. Every `<img>`/`<Image>` has `width`, `height`, and meaningful `alt` (empty `alt=""` for decorative). Below-the-fold images are `loading="lazy"` and `decoding="async"`.
3. Fonts: max 2 families and 3–4 weights total, subset to Latin + Latin-Extended (Croatian needs `č ć đ š ž`).
4. Third-party scripts are forbidden unless approved in `docs/decisions.md`; analytics loads post-consent, deferred.
5. Do not import entire libraries (`import * as`). Import named exports only. Check bundle impact after adding any dependency (`pnpm build` + inspect `dist/_astro`).
6. Prefer CSS (`:hover`, `@starting-style`, scroll-driven animations with fallback) over JS for simple effects.

### 6.5 Animation

Parallax and the getting-started reveal are CSS plus a script in the `.astro` file. Do not move them into a Motion island or GSAP.

1. Animate only `transform` and `opacity` (and `filter` sparingly). Never animate `width/height/top/left/margin`.
2. Keep shared scroll/reveal timing and easing constants centralized in `src/lib/parallaxRise.ts` and `src/lib/reveal.ts`. Avoid magic numbers duplicated across components.
3. Respect `prefers-reduced-motion`: disable parallax/float/looping motion, keep instant state changes.
4. Entry animations trigger on viewport entry (`whileInView`, `once: true`); nothing animates off-screen.
5. Looping animations (floating cards, planner demo) pause when out of view and when the tab is hidden.
6. Content must remain readable and in layout without JS (progressive enhancement). Initial hidden states (`opacity: 0`) are applied only after hydration, never in SSR markup, to avoid invisible content.
7. GSAP, if added: register plugins once in a shared module, kill `ScrollTrigger` instances on unmount, and load it with dynamic `import()` inside the island.

### 6.6 Accessibility
1. Semantic landmarks: one `<header>`, `<main>`, `<footer>`; one `<h1>`; heading levels never skip.
2. All interactive elements are reachable and operable by keyboard with visible `:focus-visible` styles.
3. Tabs and accordions follow WAI-ARIA patterns (Radix, or native `<details>` when there is no animation). FAQ keeps one panel open. Ecosystem tabs keep a visible selected tab.
4. Contrast ≥ WCAG AA. Check orange-on-white CTA and white-on-navy cards.
5. Touch targets ≥ 44×44 px on mobile.
6. "Skip to content" link; accessibility statement linked in the footer.

### 6.7 Privacy and compliance
1. No cookies or tracking before consent (EU/Croatia). Footer "Cookie settings" reopens the consent dialog.
2. Legal pages (Terms, Privacy, Cookies, Accessibility, Legal notice) are linked from `site.ts`; their URLs may be external.

### 6.8 Code quality
1. TypeScript strict, no `any` (use `unknown` + narrowing). No unused exports.
2. File naming: components `PascalCase.astro/.tsx`, utilities `camelCase.ts`, folders `kebab-case`.
3. One component per file; max ~200 lines. Split sections into subcomponents when larger.
4. Comments explain *why*, not *what*.
5. Conventional Commits (`feat:`, `fix:`, `chore:`…). PRs must pass CI: `lint`, `typecheck` (`astro check`), `build`, `e2e`, `lhci`.
6. Adding a dependency requires a one-line reason in the PR and a bundle-size check.

### 6.9 Infrastructure rules
1. All AWS resources are created by CDK. No manual console changes.
2. GitHub Actions assumes a deploy role via OIDC, scoped to the one bucket and distribution.
3. No secrets in the repo. Public build-time config uses `PUBLIC_*` env vars; there should be none that are actually secret.
4. Security headers (including CSP) are defined in the CloudFront Response Headers Policy and kept in sync with the scripts actually used.

## 7. Scripts (package.json)

```
pnpm dev          # astro dev
pnpm build        # astro build
pnpm preview      # astro preview
pnpm check        # astro check (types)
pnpm lint         # eslint .
pnpm format       # prettier --write .
pnpm test:e2e     # playwright test
pnpm lhci         # lighthouse ci against preview build
pnpm infra:diff   # cdk diff
pnpm infra:deploy # cdk deploy (staging by default)
```

## 8. Definition of done for a section

- Matches desktop and 375px mockups (checked at 375 / 768 / 1024 / 1440).
- All text from dictionaries (EN + HR).
- Works with JS disabled (content visible, links functional).
- Keyboard and screen-reader pass; no axe violations.
- Respects reduced motion.
- No CLS on hydration; JS budget not exceeded.
- Lighthouse mobile targets still met.
