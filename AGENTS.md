# AGENTS.md — Qalb Riyadh Curtains (`qalb-riyadh`)

Cross-agent project context and handoff guide. Keep updates brief and factual so any agent can resume quickly with minimal token overhead.

## 1. Project Overview
- **Business:** مؤسسة قلب الرياض للستائر (`BUSINESS.name` in `lib/site-data.ts`)
- **Location / Coverage:** الرياض – أسواق العويس; serves all Riyadh districts
- **Contact:** Phone / WhatsApp `0506449226` (`966506449226`), TikTok `@qalbalriyadh`
- **Language & Direction:** Arabic (`lang="ar"`, `dir="rtl"` in `app/layout.tsx`)
- **Stack:** Next.js `16.4.6` (App Router), React `19`, TypeScript `5.7.3`, Tailwind CSS `4.3.3` (`@tailwindcss/postcss`), `shadcn` (`base-nova`), `lucide-react`, `pnpm@12.3.4`

## 2. Commands
- `pnpm dev` — start Next.js dev server
- `pnpm build` — production build (`next build`)
- `pnpm start` — serve production build (`next start`)
- Note: Project root is not initialized as a git repo (`.git` absent).

## 3. Directory Map
- `app/` — App Router pages (`layout.tsx`, `globals.css`, `page.tsx`, `calculator/page.tsx`, `products/page.tsx`, `products/[slug]/page.tsx`, `blog/page.tsx`, `blog/[slug]/page.tsx`, `gallery/page.tsx`, `faq/page.tsx`, `contact/page.tsx`)
- `components/` — UI & interactive client components:
  - `site-header.tsx`, `site-footer.tsx`, `floating-whatsapp.tsx`
  - `curtain-calculator.tsx` (pricing calculator + WhatsApp order builder)
  - `booking-form.tsx`, `gallery-grid.tsx`, `product-gallery.tsx`, `faq-accordion.tsx`, `ui/button.tsx`
- `lib/site-data.ts` — **single source of truth** for business info (`BUSINESS`), `FREE_SERVICES`, `CURTAIN_PRODUCTS`, `SOFA_SHOWCASE`, `GALLERY_ITEMS`, `FAQ_ITEMS`, `BLOG_ARTICLES`, `buildWhatsAppUrl()`
- `lib/utils.ts` — shared class/utility helpers
- `public/images/curtains/` & `public/images/sofas/` — active web image assets (`next.config.mjs` sets `images: { unoptimized: true }`)
- `next.config.mjs` — disables Next image optimization and adds `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin` to all routes
- `@vercel/analytics` — declared in `package.json`; no analytics component is currently mounted in `app/layout.tsx`
- `.client_content/` — raw client brief (`المحتويات.txt`) and source photos (`ستائر/`, `كنب/`)
- `.template_reference/` — reference HTML/CSS/design system (`DESIGN.md`, `SKILL.md`) from the Mille furniture template used as visual inspiration; **do not confuse `.template_reference/` or `scripts/` (`crawl.py`, `process.py`) with active runtime app code**

## 4. Design System & Styling (`app/globals.css`, `app/layout.tsx`)
- **Fonts:** Google Fonts `Cairo` (`--font-cairo`, headings) & `Tajawal` (`--font-tajawal`, body)
- **Theme:** Dark luxury palette (`colorScheme: 'dark'`, background `#160f0a` / `--qr-ink`, surface `#20160e` / `--qr-card`, `#221710` / `--qr-ink-2`, cream text `#f3ecdd`, muted `#cabfa6` / `#a99c84`, accent `#d29a8c` / `#e6b6a8`, gold `#dcc7a0`, primary CTA `#703428`)
- **Utility classes:** `.qr-container`, `.qr-eyebrow`, `.qr-card-surface`, `.qr-btn-primary`, `.qr-btn-outline`, `.qr-animate-in`

## 5. Business Rules & Pricing (Source: `.client_content/المحتويات.txt` & `lib/site-data.ts`)
- **Free services:** Free measurements & home samples, free installation, free steam ironing & pinning, 5-year warranty (installation, tracks, accessories), cash on delivery (COD), 3–5 business days lead time
- **Standard height:** `3` m (`BUSINESS.standardHeight`)
- **Pricing (includes fabric, tailoring, accessories, installation):**
  - Single layer (`wave` 70% linen/chiffon, `blackout`, `chiffon`): **55 SAR/m²** (`165 SAR/linear m` at 3 m height)
  - Double layer (`wave` / `blackout` 100% + chiffon): **75 SAR/m²** (`225 SAR/linear m` at 3 m height)
  - Roller & Zebra blinds: **65 SAR/m²** (m² mode only; Zebra does not support smart motor)
  - Smart motor add-on (Wave & Roller): **800 SAR** per motor device + **150 SAR/m** track hardware (starts at **950 SAR** for 1 m)
- **Product slugs (`CURTAIN_PRODUCTS`):** `wave-curtains`, `blackout-curtains`, `chiffon-sheer-curtains`, `roller-blinds`, `zebra-blinds`, `smart-motorized-curtains`

## 6. Agent Working Conventions
- Keep all user-facing copy in natural, accurate Arabic (`dir="rtl"`) matching `BUSINESS` constants and `.client_content/المحتويات.txt`.
- Update shared copy, prices, and catalog items in `lib/site-data.ts` (and keep `CALCULATOR_OPTIONS` in `components/curtain-calculator.tsx` aligned with any price changes).
- Reuse existing `.qr-*` classes and CSS variables in `app/globals.css` rather than introducing off-palette colors.
- Run `pnpm build` after code changes to verify TypeScript and static routes (`generateStaticParams` on `/products/[slug]`).

## 7. Handoff / Current State Log
> Update this section at the end of a session so the next agent/conversation can continue immediately.
- **Last verified state (2026-12-08):** Production build completed successfully with `cmd.exe /d /c "pnpm build"`; Next.js 16.4.6 compiled, ran TypeScript, and generated 27 static/SSG routes including `/about`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, 6 curtain routes, 6 sofa routes (`SOFA_PRODUCTS`), and 3 blog articles.
- **Runtime verification (2026-12-08):** `pnpm exec next start -p 3003` returned HTTP 200 on `/`, `/about`, `/contact`, `/sitemap.xml`, `/robots.txt`, and `/manifest.webmanifest` with `application/ld+json` verified in HTML.
- **SEO, About & Apify Google Profile Integration (2026-12-08):** Added `/about` (`app/about/page.tsx`), `lib/seo.ts` (`FurnitureStore`, `WebSite`, `BreadcrumbList`, `FAQPage`, `Product`, `Article` JSON-LD), canonical/OG/geo metadata, `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, and integrated verified Google Business Profile data (`4.2 ★`, `256` reviews, `GoogleReviewsBand`, King Fahd / Al Owais Markets geo coordinates `24.7386596,46.6603532`, opening hours, and store amenities/payment methods).
- **Blog (2026-12-07):** Added `/blog` and three statically generated Arabic article routes: `/blog/choosing-curtains-riyadh`, `/blog/blackout-curtains-bedroom`, `/blog/smart-electric-curtains`.
- **Readiness:** Dependencies are installed and the project is ready to run. Default command is `pnpm dev`; production preview is `pnpm start` on port 3000 (stop or override the port if 3000 is already occupied).
- **Pending / Notes:** PowerShell policy may block `pnpm.ps1`; use `cmd.exe /d /c "pnpm dev"` or `cmd.exe /d /c "pnpm build"` in this Windows environment. Ignore `.template_reference/` and `scripts/` unless explicitly asked to inspect reference assets.
