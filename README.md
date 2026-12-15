# Coffee Machines Hub — Website

Storefront and admin dashboard for **Coffee Machines Hub**, Lahore — espresso machines, commercial coffee machines, coffee grinders, barista equipment and technical support across Pakistan.

Live site: https://www.coffeemachineshub.com
Phone / WhatsApp: +92 310 481 1011
Lahore: 189/F, P Block, Model Town Extension · Islamabad: Street 2, Al Jannat Garden, Lehtrar Road · Open daily 11 AM – 11 PM

## Stack

- React 18 + TypeScript, built with Vite 5
- Tailwind CSS 3 (compiled at build time through PostCSS)
- React Router 6 (client-side routes)
- Supabase (database, auth and storage) for products, categories, orders, messages, blogs and site content
- Hosted on Vercel

## Getting started

```bash
npm ci
cp .env.example .env.local   # then fill in the values below
npm run dev                  # http://localhost:5173
```

Required environment variables (also set them in Vercel → Project → Settings → Environment Variables):

| Variable | Description |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon (public) key |

Database tables, policies and storage buckets are in `database.sql`; see `SUPABASE_SETUP.md`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run typecheck` | `tsc --noEmit` type check |
| `npm run build` | Production build to `dist/`, then writes per-route HTML (`dist/shop.html`, …) with route-specific titles, descriptions and canonicals for crawlers |
| `npm run preview` | Serve the production build locally |

## SEO

- `index.html` holds the default title, description, canonical, Open Graph / Twitter tags and `Store` + `WebSite` JSON-LD (with a SearchAction).
- `src/utils/seo.ts` (`useSeo`) sets title, description, canonical, Open Graph, robots and JSON-LD per route (`Product`, `BlogPosting`, `FAQPage`, `BreadcrumbList`). Admin, cart, login and profile pages are `noindex`.
- `public/robots.txt` and `public/sitemap.xml` are served as static files. Add new public pages to the sitemap and to `scripts/generate-route-html.mjs`.
- `vercel.json` rewrites only extension-less app routes to `index.html`, so static files (robots.txt, sitemap.xml, /assets/*) are never replaced by the app shell.

## Content

Most storefront copy (hero, home sections, services, about, contact, footer, socials) can be edited in **Admin → Content** (`/admin/content`). Coffee Machines Hub does not sell coffee beans; any saved copy mentioning beans or roasting is ignored and the built-in default text is shown instead.

## Project structure

```
public/            robots.txt, sitemap.xml, favicon.svg
scripts/           post-build route HTML generator
src/
  components/      Header, Footer, ProductCard, CategoryCard, ...
  context/         StoreContext (Supabase data + auth), ToastContext
  layouts/         AdminLayout
  pages/           Storefront pages; pages/admin for the dashboard
  utils/seo.ts     Per-route SEO + JSON-LD helpers, WhatsApp link helper
```
