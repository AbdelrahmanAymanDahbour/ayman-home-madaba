# معرض أيمن للأدوات المنزلية — AYMAN HOME MADABA

> Arabic-first (RTL) digital showroom and smart WhatsApp commerce website for **معرض أيمن للأدوات المنزلية — AYMAN HOME MADABA** (Madaba, Jordan — established 2000).

Built with **Next.js 16.4.5** (App Router, `next build --webpack`, `output: "standalone"`), **React 19**, **TypeScript 5** (`strict: true`), **Tailwind CSS v4**, and **Radix UI / shadcn/ui** primitives.

---

## 1. Overview & Verified Features

- **100% Static / SSG Architecture (11 Prerendered Routes):**
  - Static routes (`○`): `/`, `/_not-found`, `/robots.txt`, `/sitemap.xml`
  - Statically generated category pages (`● SSG` via `generateStaticParams`):
    - `/categories/pots-pans` (الطناجر والمقالي)
    - `/categories/plates-glasses` (الصحون والكاسات)
    - `/categories/tableware` (أدوات المائدة)
    - `/categories/storage` (أدوات التخزين والتنظيم)
    - `/categories/appliances` (الأجهزة المنزلية)
    - `/categories/kitchen-tools` (مستلزمات وأدوات المطبخ)
- **Smart WhatsApp Commerce (`src/lib/whatsapp.ts`):**
  - Confirmed primary (`0776066531`) and secondary (`0785218113`) phone & WhatsApp numbers.
  - Pre-filled contextual Arabic messages for general inquiries, individual categories, and full saved inquiry lists.
- **Saved Inquiry List — «قائمة الاستفسار وتجهيز البيت / العرائس»:**
  - Hydration-safe React 19 store powered by `useSyncExternalStore` + `localStorage` (`ayman-home-inquiry-list-v1`) with cross-tab sync and private-browsing error guards.
  - RTL slide-over Radix `Sheet` with per-item notes, optional general note, Arabic `Toast` feedback, and one-tap WhatsApp submission to either store number.
- **Verified Store Trust Layer (`src/lib/brand.ts`):**
  - Heritage since **2000** (over 25 years in Madaba), owner **أيمن عبدالله دحبور**.
  - Verified hours (Sat–Thu `10:00`–`20:00`, Friday closed), payment methods (Cash, CliQ, Visa), and delivery rates (`1–3 JOD` inside Madaba, `5 JOD` other governorates).
  - Verified Google Maps pin link + keyless embed, official Facebook page, 1-tap copy phone/address actions, and a sticky mobile bottom CTA bar (`< lg`).
  - Three verified brand logos in the About strip (`SAMIX`, `Castro`, `Al-Aseel`) and a verified 6-question Arabic RTL FAQ Accordion with `FAQPage` JSON-LD.
- **Structured Data & SEO:**
  - `HomeGoodsStore` JSON-LD in `src/app/layout.tsx`, `BreadcrumbList` + `CollectionPage` JSON-LD in `src/app/categories/[slug]/page.tsx`, and `FAQPage` JSON-LD in `src/components/site/faq.tsx`.
  - Unified site origin helper (`src/lib/site-url.ts`) powering canonical URLs, Open Graph metadata, `src/app/robots.ts`, and `src/app/sitemap.ts`.

---

## 2. Technology Stack & Package Inventory

`package.json` contains **22 packages total** (`13` dependencies + `9` devDependencies) and **5 npm scripts** (`dev`, `build`, `start`, `lint`, `typecheck`).

| Layer | Technology | Notes |
| --- | --- | --- |
| Framework | Next.js `16.4.5` (`^16.1.1`) | App Router, `next build --webpack`, `output: "standalone"` |
| UI & Runtime | React `19` (`^19.0.0`) | Server Components by default; small client leaf components |
| Language | TypeScript `5` (`^5`) | Strict mode (`strict: true`, `tsc --noEmit`) |
| Styling | Tailwind CSS v4 (`^4`) | `@tailwindcss/postcss`, `@theme inline` tokens, `tw-animate-css` |
| Accessible Overlays | Radix UI + shadcn/ui | `11` kept primitives in `src/components/ui/` (`Accordion`, `Dialog`, `Sheet`, `Toast`, etc.) |
| Icons & Media | `lucide-react`, `sharp` | `next/image` optimization + local SVG serving (`unoptimized`) |
| Fonts | Cairo, Tajawal, Cormorant Garamond | Self-hosted at build time via `next/font/google` |
| Linting | ESLint `9` + `eslint-config-next` | Pure Core Web Vitals + TypeScript flat config |

### Runtime Requirements

- **Node.js:** `>= 18.18.0` (Node 22 LTS pinned in `.nvmrc`)
- **Package Manager:** `npm` (tracks `package-lock.json`)

---

## 3. Project Structure

```text
ayman-home-madaba/
├── .env.example                       # Environment template (copy to .env)
├── .gitignore                         # Ignores .env, .next/, .next-profiles/, node_modules/
├── .nvmrc                             # Node 22 LTS
├── .vscode/
│   ├── extensions.json
│   └── settings.json
├── README.md
├── components.json                    # shadcn/ui config (New York style, Lucide icons)
├── eslint.config.mjs                  # ESLint 9 flat config
├── next.config.ts                     # standalone output, reactStrictMode, security headers
├── package.json                       # 5 scripts, 22 packages (13 deps + 9 devDeps)
├── package-lock.json
├── postcss.config.mjs                 # @tailwindcss/postcss
├── tsconfig.json                      # strict TypeScript (@/* -> ./src/*)
├── public/
│   └── images/
│       ├── brands/
│       │   ├── al-aseel.svg           # Al-Aseel vector logo
│       │   ├── castro.jpg             # Castro trimmed logo (484x116)
│       │   └── samix.png              # SAMIX logo (1249x433)
│       ├── cat-appliances.jpg
│       ├── cat-cutlery.jpg
│       ├── cat-plates.jpg
│       ├── cat-pots.jpg
│       ├── cat-storage.jpg
│       ├── cat-tools.jpg
│       ├── hero.jpg
│       ├── logo.png                   # Optimized store emblem (256x256)
│       └── showcase-detail.jpg
└── src/
    ├── app/
    │   ├── categories/
    │   │   └── [slug]/
    │   │       └── page.tsx           # SSG category detail page + BreadcrumbList/CollectionPage JSON-LD
    │   ├── error.tsx                  # Arabic RTL error boundary
    │   ├── globals.css                # Tailwind v4 + @theme inline brand palette & reveal styles
    │   ├── layout.tsx                 # <html lang="ar" dir="rtl">, fonts, metadata, HomeGoodsStore JSON-LD
    │   ├── not-found.tsx              # Arabic RTL 404 page
    │   ├── page.tsx                   # Server Component homepage
    │   ├── robots.ts                  # Generated /robots.txt
    │   └── sitemap.ts                 # Generated /sitemap.xml (7 URLs)
    ├── components/
    │   ├── site/
    │   │   ├── about.tsx              # Server Component brand story, values & 3-brand logo strip
    │   │   ├── add-to-inquiry-button.tsx
    │   │   ├── categories.tsx         # Interactive category filter, search & Radix Dialog quick view
    │   │   ├── contact.tsx            # Server Component contact cards, 1-tap copy & Maps embed
    │   │   ├── copy-button.tsx        # Client leaf clipboard copy button with toast feedback
    │   │   ├── faq.tsx                # Server Component RTL FAQ Accordion + FAQPage JSON-LD
    │   │   ├── hero.tsx               # Hero section with priority next/image & WhatsApp CTA
    │   │   ├── inquiry-list-provider.tsx
    │   │   ├── inquiry-list-sheet.tsx # Radix Sheet drawer for saved inquiry list
    │   │   ├── mobile-action-bar.tsx  # Sticky < lg bottom quick-action bar
    │   │   ├── reveal-observer.tsx    # Client scroll-reveal observer mount
    │   │   ├── showcase.tsx           # Editorial showcase mosaic
    │   │   ├── site-footer.tsx        # Cross-route navigation, verified contact & scroll-to-top
    │   │   └── site-header.tsx        # Sticky header, Radix Sheet mobile nav & inquiry list trigger
    │   └── ui/                        # 11 kept shadcn/ui primitives
    │       ├── accordion.tsx
    │       ├── badge.tsx
    │       ├── button.tsx
    │       ├── card.tsx
    │       ├── dialog.tsx
    │       ├── input.tsx
    │       ├── sheet.tsx
    │       ├── skeleton.tsx
    │       ├── tabs.tsx
    │       ├── toast.tsx
    │       └── toaster.tsx
    ├── hooks/
    │   ├── use-reveal.ts              # IntersectionObserver + MutationObserver reveal hook
    │   └── use-toast.ts               # Toast state dispatcher
    └── lib/
        ├── brand.ts                   # Single source of truth: business facts, categories, brands, FAQs
        ├── site-url.ts                # Normalized NEXT_PUBLIC_SITE_URL resolver
        ├── utils.ts                   # cn() className utility
        └── whatsapp.ts                # Contextual WhatsApp URL builders
```

---

## 4. Local Development & Scripts

### Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Open <http://localhost:3000>.

### Available npm Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `npm run dev` | `next dev -p 3000` | Start local development server with HMR |
| `npm run build` | `next build --webpack` | Produce optimized production + standalone build |
| `npm run start` | `next start -p 3000` | Serve the compiled production build |
| `npm run lint` | `eslint .` | Run ESLint 9 checks (`0` errors / `0` warnings) |
| `npm run typecheck` | `tsc --noEmit` | Run strict TypeScript type checking |

---

## 5. Environment Variables & Production Deployment

Copy `.env.example` to `.env` for local development. Only two environment variables exist:

| Variable | Required in Production? | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Yes** | Public canonical site origin (e.g. `https://aymanhome.jo`), without a trailing slash. Defaults to `http://localhost:3000` when unset. |
| `NEXT_TELEMETRY_DISABLED` | Optional | Set to `1` to disable anonymous Next.js telemetry locally. |

> **Important before deploying (Vercel or self-hosted):** Set `NEXT_PUBLIC_SITE_URL` to your live production HTTPS domain **before running `npm run build`** so `/sitemap.xml`, `/robots.txt`, canonical links, JSON-LD URLs, and Open Graph metadata point to your live domain instead of `http://localhost:3000`.

### Deploying to Vercel

1. Push this repository to GitHub and import it in [Vercel](https://vercel.com).
2. Add `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** (Production).
3. Deploy — Vercel automatically builds and serves all static and SSG routes.

### Self-Hosted Standalone Build

`next.config.ts` sets `output: "standalone"`. After `npm run build`, serve `.next/standalone/server.js` alongside `.next/static` and `public/`.

---

## 6. Security & Production Smoke-Test Checklist

### Active Security Measures

- **HTTP Security Headers (`next.config.ts` on `/(.*)`):**
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Frame-Options: SAMEORIGIN`
- **Zero client-side secrets:** `.env` is ignored by Git (`.gitignore`); only safe public config exists in `.env.example`.
- **Trusted static JSON-LD only:** `dangerouslySetInnerHTML` is used exclusively with `JSON.stringify(...)` over trusted static business/FAQ/category metadata in `src/app/layout.tsx`, `src/app/categories/[slug]/page.tsx`, and `src/components/site/faq.tsx`.
- **Safe local SVGs:** Local SVG brand logos are served via `next/image` with `unoptimized` without enabling `dangerouslyAllowSVG`.

### Pre-Release Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

Verify on the running server:
- HTTP `200` on `/`, all 6 `/categories/[slug]` routes, `/robots.txt`, `/sitemap.xml`, and `/images/brands/{samix.png,castro.jpg,al-aseel.svg}`.
- HTTP `404` on `/categories/non-existent-slug`.
- All 3 security headers returned on `/`.
- Adding/removing categories updates the Inquiry List drawer, persists across reload, fires Arabic toast notifications, and generates a formatted WhatsApp message.

---

## 7. Business Data Reference

All factual store data lives in `src/lib/brand.ts`:

| Field | Verified Value |
| --- | --- |
| Arabic Name | معرض أيمن للأدوات المنزلية |
| English Name | AYMAN HOME MADABA |
| Owner | أيمن عبدالله دحبور |
| Established | 2000 (`منذ عام 2000`) |
| Address | مادبا، شارع العشاق سابقًا، مقابل مطعم الساعة. |
| Primary Phone / WhatsApp | `0776066531` (`+962776066531`) |
| Secondary Phone / WhatsApp | `0785218113` (`+962785218113`) |
| Working Hours | Sat–Thu `10:00` – `20:00` \| Friday: Closed |
| Payment Methods | Cash (كاش), CliQ (كليك), Visa (فيزا) |
| Delivery | Madaba: `1–3 JOD` \| Other Governorates: `5 JOD` |
| Featured Brands | SAMIX (ساميكس), Castro (كاسترو), Al-Aseel (الأصيل) |
