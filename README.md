# معرض أيمن للأدوات المنزلية — AYMAN HOME MADABA

> Premium Arabic (RTL) website for a home & kitchenware retail store in Madaba, Jordan.
> Built with Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, and shadcn/ui.

---

## 1. Project overview

This repository contains the complete, production-minded marketing website for
**معرض أيمن للأدوات المنزلية — AYMAN HOME MADABA**, a retail store specializing
in household and kitchenware products in Madaba, Jordan.

The website is **Arabic-first and right-to-left (RTL)** throughout. It presents
the store's six confirmed product categories, an editorial showcase, a brand
story section, and a contact section with a clickable phone number and a Google
Maps search link based on the supplied address.

### What this project is — and is not

| ✅ This project IS                                       | ❌ This project is NOT                              |
|----------------------------------------------------------|-----------------------------------------------------|
| A polished, responsive marketing site                    | An e-commerce store with a shopping cart / checkout |
| A single-page Arabic RTL experience                      | A multi-page CMS or blog                            |
| A foundation you can extend with real products later     | A live inventory system                             |
| Built with maintainable, typed, linted components        | A back-office admin panel                           |

### Honest tradeoffs (no invented data)

- All imagery is **illustrative** (AI-generated still-life photography in the
  brand palette). It is not represented as photography of the actual store.
- No prices, ratings, reviews, stock levels, customer testimonials, opening
  hours, or verified map coordinates are invented.
- The WhatsApp link is included but labeled as conditional — it only works if
  the supplied phone number is registered with WhatsApp.
- The Google Maps link is **search-based** on the supplied Arabic address. It
  can be upgraded to a verified coordinates-based pin once the owner confirms
  the exact location.

---

## 2. Technology stack

| Layer            | Technology                                                        | Version (in `package.json`) |
|------------------|-------------------------------------------------------------------|------------------------------|
| Framework        | [Next.js](https://nextjs.org/) (App Router, Turbopack)            | `^16.1.1`                    |
| Language         | [TypeScript](https://www.typescriptlang.org/)                     | `^5`                         |
| UI library       | [React](https://react.dev/)                                       | `^19.0.0`                    |
| Styling          | [Tailwind CSS](https://tailwindcss.com/) 4                        | `^4`                         |
| Components       | [shadcn/ui](https://ui.shadcn.com/) (New York style)              | via `components.json`        |
| Icons            | [lucide-react](https://lucide.dev/)                               | `^0.525.0`                   |
| Animations       | [framer-motion](https://www.framer.com/motion/) + custom CSS      | `^12.23.2`                   |
| Forms            | [react-hook-form](https://react-hook-form.com/) + [zod](https://zod.dev) | `^7.60.0` / `^4.0.2` |
| State            | [zustand](https://zustand.docs.pmnd.rs/) + [@tanstack/react-query](https://tanstack.com/query/) | `^5.0.6` / `^5.82.0` |
| Database (ready, unused at runtime) | [Prisma](https://www.prisma.io/) + SQLite       | `^6.11.1`                    |
| Auth (ready, unused)               | [NextAuth.js](https://next-auth.js.org/) v4         | `^4.24.11`                   |
| Fonts             | Cairo + Tajawal + Cormorant Garamond via `next/font`             | (Google Fonts)               |
| Linter            | ESLint 9 (flat config) + `eslint-config-next`                    | `^9`                         |
| Image optimization| [sharp](https://sharp.pixelplumbing.com/)                        | `^0.34.3`                    |

### Recommended runtime

| Tool         | Version                       | Notes                                                  |
|--------------|-------------------------------|--------------------------------------------------------|
| Node.js      | **22.x LTS** (≥ 18.18.0)      | Pinned in `.nvmrc`. Use `nvm use` / `fnm use`.         |
| Bun          | **1.3+** (optional)           | Faster installs & dev server. Not required.            |
| npm / pnpm / yarn | latest                  | Any modern package manager works.                      |
| OS           | macOS, Linux, or Windows (WSL recommended on Windows) | The `dev`/`build` scripts use only cross-platform Node.js CLIs. |

---

## 3. Project structure

```
ayman-home-madaba/
├── .env.example                 ← copy to .env, adjust values
├── .gitignore
├── .nvmrc                       ← Node 22 LTS
├── .vscode/
│   ├── extensions.json          ← recommended VS Code extensions
│   └── settings.json            ← editor settings (ESLint, Tailwind, Prettier)
├── README.md                    ← you are here
├── bun.lock                     ← lockfile (use `bun install`) — or delete to regenerate with your PM of choice
├── components.json              ← shadcn/ui config (New York style, lucide icons)
├── eslint.config.mjs            ← ESLint flat config
├── next.config.ts               ← Next.js config (output: "standalone")
├── next-env.d.ts                ← Next.js TypeScript ambient types
├── package.json                 ← scripts and dependencies
├── postcss.config.mjs           ← Tailwind CSS 4 PostCSS plugin
├── tailwind.config.ts           ← legacy Tailwind config (colors map to CSS vars in globals.css)
├── tsconfig.json                ← TypeScript config (@/* → ./src/*)
├── prisma/
│   └── schema.prisma            ← Prisma schema (User, Post) — currently unused by the website
├── public/
│   ├── images/                  ← 9 AI-generated brand images + the original logo.png
│   │   ├── cat-appliances.jpg
│   │   ├── cat-cutlery.jpg
│   │   ├── cat-plates.jpg
│   │   ├── cat-pots.jpg
│   │   ├── cat-storage.jpg
│   │   ├── cat-tools.jpg
│   │   ├── hero.jpg
│   │   ├── showcase.jpg
│   │   ├── showcase-detail.jpg
│   │   └── logo.png             ← the supplied AYMAN HOME MADABA logo
│   ├── logo.svg                 ← generic placeholder (not used by the site)
│   └── robots.txt
└── src/
    ├── app/                     ← Next.js App Router
    │   ├── api/
    │   │   └── route.ts         ← placeholder /api health-check (returns { message: "Hello, world!" })
    │   ├── globals.css          ← Tailwind 4 import + brand tokens + custom animations
    │   ├── layout.tsx           ← <html lang="ar" dir="rtl"> + SEO metadata + JSON-LD schema
    │   └── page.tsx             ← composes the 6 site sections + useReveal hook
    ├── components/
    │   ├── site/                ← the website's own components
    │   │   ├── site-header.tsx  ← sticky header + mobile menu
    │   │   ├── hero.tsx         ← full-svh hero with Ken Burns background
    │   │   ├── categories.tsx   ← 6 categories + search + filter + detail dialog
    │   │   ├── showcase.tsx     ← editorial mosaic on dark forest background
    │   │   ├── about.tsx        ← brand story + values
    │   │   ├── contact.tsx      ← phone + WhatsApp + Google Maps embed
    │   │   └── site-footer.tsx  ← footer with quick nav + contact + scroll-to-top
    │   └── ui/                  ← 48 shadcn/ui primitive components (button, card, dialog, …)
    ├── hooks/
    │   ├── use-mobile.ts        ← viewport breakpoint hook
    │   ├── use-reveal.ts        ← IntersectionObserver fade-up animation hook
    │   └── use-toast.ts         ← toast notifications hook
    └── lib/
        ├── brand.ts             ← single source of truth for business data + categories
        ├── db.ts                ← Prisma client singleton
        └── utils.ts             ← cn() className helper
```

---

## 4. Quick start (local development)

### 4.1. Prerequisites

Install **one** of:

- [Node.js 22 LTS](https://nodejs.org/en/download) + npm (ships with Node)
- [Bun 1.3+](https://bun.sh/) (optional — faster installs and dev server)

If you use `nvm` or `fnm`:

```bash
nvm use        # reads .nvmrc → Node 22
# or
fnm use
```

### 4.2. Install dependencies

```bash
# Option A — npm (default with Node.js)
npm install

# Option B — Bun (faster; matches the included bun.lock)
bun install

# Option C — pnpm
pnpm install

# Option D — yarn
yarn install
```

> ℹ️ If you choose a package manager other than Bun, you may delete `bun.lock`
> to avoid confusion. Your package manager will create its own lockfile
> (`package-lock.json` / `pnpm-lock.yaml` / `yarn.lock`).

### 4.3. Configure environment

```bash
cp .env.example .env
```

The default `.env` points the Prisma SQLite database to a local file
(`./db/custom.db`). No external services are required.

### 4.4. Initialize the local database (optional — only if you'll use Prisma)

```bash
npm run db:generate    # generate the Prisma client
npm run db:push        # create the SQLite database file & tables
```

> ℹ️ The website itself does **not** read or write to the database at runtime.
> These commands are only needed if you start extending the project with
> server-side data via Prisma.

### 4.5. Start the dev server

```bash
npm run dev
# or: bun dev / pnpm dev / yarn dev
```

Open <http://localhost:3000> in your browser. The dev server supports
hot-module reload (HMR) — edits to any file under `src/` are reflected
instantly.

### 4.6. Open in VS Code

```bash
code .
```

VS Code will prompt you to install the recommended extensions (ESLint,
Prettier, Tailwind CSS IntelliSense, Prisma). The included
`.vscode/settings.json` configures format-on-save and ESLint auto-fix.

---

## 5. Available npm scripts

| Script                | What it does                                                          |
|-----------------------|------------------------------------------------------------------------|
| `npm run dev`         | Start the Next.js dev server with HMR on <http://localhost:3000>.     |
| `npm run build`       | Create an optimized production build in `.next/`.                     |
| `npm start`           | Serve the production build on <http://localhost:3000>.                 |
| `npm run lint`        | Run ESLint across the project.                                         |
| `npm run typecheck`   | Run `tsc --noEmit` for full TypeScript type checking.                  |
| `npm run db:push`     | Apply the Prisma schema to the SQLite database.                        |
| `npm run db:generate` | Regenerate the Prisma client after editing `schema.prisma`.            |
| `npm run db:migrate`  | Create and apply a new Prisma migration (dev mode).                    |
| `npm run db:reset`    | Drop and recreate the database (dev mode — **destroys data**).         |
| `npm run db:studio`   | Open Prisma Studio (a local GUI for inspecting the database).          |

### Cross-platform notes

- The `dev`, `build`, and `start` scripts use only the cross-platform
  `next` CLI — they work on macOS, Linux, and Windows without modification.
- The original sandbox-only `tee dev.log` redirection and `cp -r` shell
  commands have been removed for portability. The Next.js standalone output
  is still produced (see `next.config.ts` → `output: "standalone"`), but
  copying the standalone bundle to a deployable folder is now your deploy
  target's responsibility (Vercel, Docker, etc.).

---

## 6. Production build

```bash
# 1. Install dependencies (if not already done)
npm install

# 2. Build the optimized production bundle
npm run build

# 3. Start the production server
npm start
```

The build output goes to `.next/`. With `output: "standalone"` enabled in
`next.config.ts`, Next.js also produces a self-contained `.next/standalone/`
folder that can be deployed as a Docker image or copied to a server.

### Verifying the build locally

```bash
npm run build && npm start
# open http://localhost:3000 — should render the same as dev mode but faster
```

---

## 7. Platform-specific dependencies and external services

The website is **self-contained** — no external API calls are made from the
browser. The only third-party resource loaded at runtime is the Google Maps
`<iframe>` embed in the Contact section, which works without an API key.

| Dependency / Service            | Required? | Notes                                                                                |
|---------------------------------|-----------|--------------------------------------------------------------------------------------|
| Node.js ≥ 18.18.0               | ✅ Yes    | Use Node 22 LTS (see `.nvmrc`).                                                      |
| A package manager (npm/pnpm/yarn/bun) | ✅ Yes | npm ships with Node.                                                                 |
| SQLite                          | ⚠️ Optional | Only if you use Prisma. The DB is a local file — no server install needed.        |
| Google account / API key        | ❌ No      | The Maps embed uses the keyless `maps.google.com/maps?q=...` URL.                    |
| Any payment / shipping / SMS API | ❌ No     | None are integrated.                                                                  |
| Image generation SDK (`z-ai-web-dev-sdk`) | ❌ No | Listed under `optionalDependencies`. Was used to generate the brand imagery during the original build. The website does **not** import it at runtime. You can safely remove it with `npm uninstall z-ai-web-dev-sdk` if you don't need to regenerate images. |
| `sharp`                         | ✅ Yes    | Required by Next.js for next/image optimization. Auto-installs on most platforms; on Alpine Linux you may need `apk add build-base gcc musl-dev`. |
| Caddy / Nginx                   | ❌ No      | The original `Caddyfile` from the sandbox is **not** included. Use any reverse proxy you like in production (or deploy to Vercel / Netlify). |

### Fonts

The three font families (Cairo, Tajawal, Cormorant Garamond) are loaded via
`next/font/google` in `src/app/layout.tsx`. They are downloaded at build
time and self-hosted by Next.js — no runtime Google Fonts requests are made.

---

## 8. Security checklist

| Item                                                  | Status |
|------------------------------------------------------|--------|
| No API keys / secrets in source code                 | ✅ Verified — `grep -rn -E "(api[_-]?key\|secret\|password\|token\|sk-\|pk-)" src/` returns no matches. |
| No credentials in `public/`                          | ✅ Verified |
| Real `.env` ignored by Git                           | ✅ See `.gitignore` |
| `.env.example` contains no real values               | ✅ Contains only placeholder / safe defaults |
| No third-party trackers / analytics                  | ✅ None added |
| No `dangerouslySetInnerHTML` on user input           | ✅ Only used in `layout.tsx` for the trusted JSON-LD schema |
| `z-ai-web-dev-sdk` (was used in the sandbox to generate images) is not imported anywhere in `src/` | ✅ Verified — `grep -rn "z-ai-web-dev-sdk" src/` returns no matches. |

---

## 9. Customizing the website

### 9.1. Business information (single source of truth)

All business data — Arabic name, English name, phone number (display +
international format), address, Google Maps link, brand values, and the six
product categories — lives in **one file**:

```
src/lib/brand.ts
```

Edit this file to update any factual information across the entire site.

### 9.2. Brand colors and typography

- **Color tokens** are declared as CSS variables in `src/app/globals.css`
  under `:root`. The brand palette:
  - Deep forest green: `#20352A`
  - Darker green: `#17271F`
  - Elegant champagne gold: `#D3B77F`
  - Warm ivory: `#F4F0E7`
  - Soft sage: `#DCE0D4`
  - Charcoal text: `#292B27`
  - Warm white: `#FCFAF5`
- **Fonts** are configured in `src/app/layout.tsx` via `next/font/google`.

### 9.3. Adding real products later

The Categories component is intentionally structured so each category can
later be connected to a real data source:

1. Add a `Product` model to `prisma/schema.prisma`.
2. Run `npm run db:migrate` to apply it.
3. Replace the static `CATEGORIES` array in `src/lib/brand.ts` with a
   server fetch (e.g., in a Server Component parent) and pass real products
   down as props.

The visual layout, animations, and category card design do not need to
change.

### 9.4. Replacing the illustrative images

The 9 brand images live in `public/images/`. They are AI-generated still-life
photography used to illustrate each product category.

To replace them with real photography of the store's products:

1. Drop the new image files into `public/images/` (keep the same filenames,
   or update the paths in `src/lib/brand.ts`).
2. Recommended dimensions: 1344×768 for `hero.jpg`, 1024×1024 for category
   images, 768×1344 for `showcase-detail.jpg`, 1344×768 for `showcase.jpg`.

---

## 10. Deploying to production

### 10.1. Vercel (recommended — Next.js's official host)

1. Push the project to a GitHub/GitLab/Bitbucket repository (see §11).
2. Sign in to <https://vercel.com> and click **Add New → Project**.
3. Import the repository. Vercel auto-detects Next.js — no configuration
   needed.
4. Set the only required environment variable in the Vercel dashboard:
   - `DATABASE_URL` — if you intend to use Prisma; otherwise skip.
5. Deploy. Vercel builds and serves the site on a free `*.vercel.app`
   domain; you can attach a custom domain later.

### 10.2. Self-hosted (Docker)

A minimal `Dockerfile` for the standalone build:

```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

Build and run:

```bash
docker build -t ayman-home-madaba .
docker run -p 3000:3000 ayman-home-madaba
```

> The Dockerfile above is **not** included in this export — paste it into a
> new `Dockerfile` at the project root if you need it.

---

## 11. Downloading and exporting the project

This export was packaged as a single ZIP file. Two ways to obtain it:

### 11.1. Download the ZIP (already prepared)

A ready-to-use archive is provided alongside this README:

```
ayman-home-madaba.zip
```

**To use it locally:**

1. Download `ayman-home-madaba.zip` to your machine.
2. Unzip it:
   - **macOS**: double-click, or `unzip ayman-home-madaba.zip`
   - **Windows**: right-click → *Extract All…*, or use 7-Zip
   - **Linux**: `unzip ayman-home-madaba.zip`
3. `cd ayman-home-madaba`
4. Follow **§4. Quick start** above.

### 11.2. Push to a new GitHub repository

After unzipping locally:

```bash
cd ayman-home-madaba

# Initialize a fresh Git history (the export does NOT include .git)
git init
git add .
git commit -m "Initial commit: AYMAN HOME MADABA website"

# Create an empty repo on GitHub first (https://github.com/new),
# then connect and push:
git branch -M main
git remote add origin https://github.com/<your-username>/ayman-home-madaba.git
git push -u origin main
```

> ℹ️ The `.gitignore` already excludes `node_modules/`, `.next/`, `.env`,
> `*.log`, the local SQLite database, and other local-only files. Verify
> with `git status` before pushing.

### 11.3. Alternative: clone via GitHub CLI

If you have the [GitHub CLI](https://cli.github.com/) installed:

```bash
gh repo create ayman-home-madaba --public --source=. --remote=origin --push
```

---

## 12. Verifying everything works (smoke test)

After installation, run this checklist to confirm the project is healthy:

```bash
# 1. Dependencies installed cleanly
npm run lint           # → no errors, no warnings

# 2. Types are sound
npm run typecheck      # → no output (success)

# 3. Dev server runs
npm run dev            # → http://localhost:3000 loads the homepage

# 4. Production build succeeds
npm run build          # → "✓ Compiled successfully" + route table printed
npm start              # → http://localhost:3000 still loads the homepage
```

### Manual functional checks (in the browser)

- [ ] Header nav links scroll smoothly to each section.
- [ ] Mobile menu (hamburger) opens, locks body scroll, closes on Escape.
- [ ] Category search filters cards live (e.g., typing "مقالي" shows only
      the pots & pans card).
- [ ] Filter chips at the top isolate a single category.
- [ ] Clicking a category card opens a detail dialog; the dialog closes via
      the × button, the backdrop, or the Escape key.
- [ ] The phone number is a clickable `tel:+962776066531` link.
- [ ] The Google Maps link opens a Maps search for the supplied address.
- [ ] No horizontal scrollbar appears at 360 / 390 / 768 / 1024 / 1440 px
      viewport widths.
- [ ] Animations respect `prefers-reduced-motion` (set in OS settings to
      verify).

---

## 13. License & attribution

- **Source code**: proprietary — owned by the business owner.
- **Logo** (`public/images/logo.png`): supplied by the business owner; do
  not modify or redistribute without permission.
- **Photography** (`public/images/*.jpg`): AI-generated illustrative
  imagery in the brand palette. Not photographs of the actual store.
- **Fonts** (Cairo, Tajawal, Cormorant Garamond): licensed under the Open
  Font License via Google Fonts.
- **shadcn/ui components** (`src/components/ui/`): MIT-licensed — see
  <https://github.com/shadcn-ui/ui>.

---

## 14. Contact

| Field                | Value                                                                |
|----------------------|----------------------------------------------------------------------|
| Arabic business name | معرض أيمن للأدوات المنزلية                                            |
| English brand name   | AYMAN HOME MADABA                                                    |
| Owner                | أيمن عبدالله دحبور                                                   |
| Address              | مادبا، شارع العشاق سابقًا، مقابل مطعم الساعة.                          |
| Phone (display)      | `0776066531`                                                         |
| Phone (international)| `+962776066531` (clickable `tel:` link on the website)              |

---

*This README documents the exact state of the project as exported. The
website itself is **unchanged** from its original, verified-working state —
only infrastructure files (scripts, lockfile, README, env example) were
prepared for clean local development in VS Code.*
