# The Print Shope

A complete, production-ready marketing site + admin panel for a premium
custom-printing company, built with Next.js 15 (App Router), React 19,
TypeScript, Tailwind CSS, and Framer Motion.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, services, why-choose-us, featured products, testimonials, FAQ |
| `/services` | 11 service categories as animated cards, each linking to the quote form |
| `/portfolio` | Masonry portfolio grid with category filters and a keyboard-navigable lightbox |
| `/contact-us` | Contact methods (call/WhatsApp/email), working hours, Google Map, quote request form |
| `/admin` | Internal dashboard — analytics, product management, quote management, dark mode |

`/admin` is excluded from the public nav/footer chrome, from the sitemap, and from search indexing (`noindex` + `robots.ts` disallow rule).

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` for the site and `http://localhost:3000/admin` for the dashboard.

```bash
npm run build   # production build -> static site in out/
npm run start   # preview the built out/ folder locally (serves it as static files)
npm run lint    # lint
```

> `next start` doesn't work with this project — it's configured for static
> export (`output: "export"`), which `next start` explicitly refuses to
> run. `npm run start` is mapped to `npx serve out` instead, which actually
> previews what you'd deploy.

## Folder structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout: fonts, global metadata, Organization JSON-LD, Navbar/Footer
│   ├── page.tsx                 # Home
│   ├── globals.css
│   ├── icon.svg                  # Favicon (Next.js file convention, auto-injected)
│   ├── sitemap.ts                 # Dynamic sitemap.xml (excludes /admin)
│   ├── robots.ts                   # robots.txt (disallows /admin)
│   ├── services/page.tsx
│   ├── portfolio/page.tsx
│   ├── contact-us/page.tsx
│   └── admin/page.tsx               # noindex — internal dashboard
│
├── components/
│   ├── ui/
│   │   └── Button.tsx                # Link-or-button atom, 3 variants x 3 sizes
│   ├── shared/
│   │   └── AnimatedSection.tsx         # AnimatedSection + StaggerGroup motion wrappers (div/ul/section/tbody)
│   ├── organisms/                       # Public-site sections
│   │   ├── Navbar.tsx                    # Sticky, scroll-aware, mobile drawer, hides on /admin
│   │   ├── Footer.tsx                     # Mega footer, hides on /admin
│   │   ├── Hero.tsx                        # Signature fanned-card 3D visual
│   │   ├── Services.tsx                     # Home services grid
│   │   ├── WhyChooseUs.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx                            # Animated accordion + FAQPage JSON-LD
│   │   ├── ServiceCard.tsx                     # /services cards
│   │   ├── PortfolioGrid.tsx                    # Masonry grid + filters
│   │   ├── Lightbox.tsx                          # Keyboard-navigable image lightbox
│   │   ├── ContactMethods.tsx                     # Call / WhatsApp / Email cards
│   │   ├── WorkingHoursCard.tsx
│   │   ├── MapEmbed.tsx                             # Key-less Google Maps embed
│   │   ├── QuoteForm.tsx                             # Validated quote request form
│   │   └── FloatingWhatsApp.tsx
│   └── admin/                                          # Admin-only components
│       ├── AdminShell.tsx                               # Orchestrator: state, dark mode, section routing
│       ├── AdminSidebar.tsx
│       ├── AdminTopbar.tsx
│       ├── AnalyticsSection.tsx                          # Stat cards + Recharts line/bar charts
│       ├── ProductsSection.tsx                            # Product table
│       ├── ProductFormModal.tsx                            # Add Product + drag-drop image upload
│       ├── QuotesSection.tsx                                # Quote table + inline status
│       ├── StatCard.tsx
│       └── ConfirmDialog.tsx                                 # Reusable delete-confirmation modal
│
├── config/
│   ├── fonts.ts                # Fraunces + Inter via next/font/google
│   └── site.ts                  # siteConfig, primaryNav, footerNav
│
├── data/                          # Typed static/mock content (swap for a CMS or API later)
│   ├── home.ts
│   ├── services-page.ts
│   ├── portfolio.ts
│   ├── contact.ts
│   └── admin.ts
│
└── lib/
    └── utils.ts                    # cn() class-merging helper
```

## Design tokens

Defined in `tailwind.config.ts`:

- **Colors:** `ink` #161A2B, `cream` #FAF7F2, `accent` #E9611D (+ dark/light),
  `gold` #D9A441, neutral scale, semantic `success`/`error`/`info`.
- **Type:** `font-display` (Fraunces, serif) for headlines, `font-sans`
  (Inter) for UI/body.
- **Motion easing:** `ease-out-soft` = `cubic-bezier(0.16, 1, 0.3, 1)`,
  applied consistently for a "soft deceleration" feel across the site.
- **Dark mode:** `darkMode: "class"` — used only inside `/admin`, where
  `AdminShell` toggles a `dark` class on its own wrapper. The public site is
  always light and unaffected.

## SEO

- Per-page `Metadata` (title templates, description, canonical URL) on every
  route.
- `Organization` JSON-LD sitewide (root layout), plus page-specific
  structured data: `FAQPage` (Home), `ItemList`/`Service` (Services),
  `CollectionPage` (Portfolio), `ContactPage` (Contact).
- `sitemap.ts` and `robots.ts` (App Router conventions) — `/admin` is
  excluded from both.
- `icon.svg` favicon via Next.js's file-convention (auto-injected, no manual
  `<link>` needed).
- Fonts self-hosted via `next/font` — zero layout shift, no external font
  requests.
- Semantic heading hierarchy, alt text, and keyboard-accessible interactive
  elements (lightbox, accordion, forms, admin modals) throughout.

## Deploying

This project builds to a **fully static site** (`output: "export"` in
`next.config.ts`) — `npm run build` produces a plain folder of `.html`,
`.css`, and `.js` files in `out/`, with no Next.js server required to run
it. This is what makes it compatible with drag-and-drop hosts.

### Deploying via Netlify Drop (drag-and-drop)
1. `npm install`
2. `npm run build` — this creates an `out/` folder at the project root
   (not `.next` — that's an internal build cache, not the deployable site)
3. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the
   **`out` folder itself** (not the whole project, not `.next`) onto the
   page
4. Every time you make changes, repeat steps 2–3 — Netlify Drop has no
   memory of your project, so each drop is a full new deploy

If you see "Page not found" after doing this, double-check you dropped
`out/`, not the project root or `.next/` — those don't contain finished
HTML pages.

### Deploying via a connected Git repo (Netlify or Vercel)
This is much less error-prone for ongoing updates — connect the repo once
and every push deploys automatically.
- **Vercel**: works with zero config; it will actually run this as a full
  Next.js app (or respect `output: "export"` if you keep it) — just import
  the repo.
- **Netlify**: the included `netlify.toml` sets the build command to
  `npm run build` and the publish directory to `out`, matching the static
  export. No plugin is needed for a static export site.

Checklist if you still see 404s on a Git-connected deploy:
1. **Base directory**: if `package.json` isn't at the root of the repo
   Netlify/Vercel is building from (e.g. this project lives in a subfolder
   of a bigger repo), set "Base directory" in build settings to that
   subfolder — otherwise the host can't find `package.json` or
   `netlify.toml` at all.
2. Confirm the publish/output directory in your host's settings is `out`.
3. Clear the build cache and redeploy after changing `next.config.ts` or
   `netlify.toml` — hosts sometimes cache the previously detected
   framework/output settings.

### Node version & install
A `.npmrc` (`legacy-peer-deps=true`) and `engines.node >=18.18.0` are set in
`package.json` so any host's default `npm install` doesn't choke on the
React 19 / `recharts` peer-dependency warning, and so hosts don't default to
an older Node version that Next.js 15 doesn't support.

### If you outgrow static export later
Static export can't do server-side rendering, API routes, or middleware. If
a future feature needs those (e.g. a real backend for the admin dashboard),
remove `output: "export"` from `next.config.ts`, add back
`@netlify/plugin-nextjs` as a Netlify build plugin (or just deploy to
Vercel, which needs no extra config), and go back to Git-connected
deploys — drag-and-drop won't work for a server-rendered app.



- **State is in-memory only.** Products, quotes, and uploaded product images
  reset on page refresh — there's no backend yet. Wire up a database + API
  routes (or a service like Supabase/PlanetScale) to persist data.
- **No authentication.** `/admin` is reachable by anyone who knows the URL.
  Add real auth (NextAuth, Clerk, a middleware-based check, etc.) before
  deploying.
- Image "uploads" are read client-side via `FileReader` into base64 data
  URLs — fine for a prototype, but you'll want real object storage (S3, R2,
  Cloudinary, etc.) in production.

## Before going live

- Replace `siteConfig.url` in `src/config/site.ts` with your real domain —
  it feeds `metadataBase`, canonical URLs, the sitemap, and JSON-LD.
- Add a real Open Graph image; `siteConfig.ogImage` currently points to
  `/og-image.png`, which doesn't exist yet.
- Swap the mock content in `src/data/*.ts` for real product/testimonial/
  portfolio data (or a CMS query).
- Nav links pointing to `/products`, `/design-studio`, `/solutions`,
  `/pricing`, `/blog`, `/auth/login`, and the `/legal/*` and `/help-center/*`
  routes referenced in the footer are placeholders from the original
  sitemap — they'll 404 until those pages are built.

## Accessibility

- Visible focus rings on all interactive elements (`globals.css`).
- Scroll/entrance animations respect `prefers-reduced-motion` (both via
  Framer Motion's `useReducedMotion` and a global CSS override).
- Lightbox and modals: `role="dialog"`/`role="alertdialog"`,
  `aria-modal`, Escape-to-close, focus moved to the close button on open.
- Forms: every input has an associated `<label>`, errors are announced via
  `aria-live` region behavior (animated in/out), status changes are visible
  as text, not color alone.
