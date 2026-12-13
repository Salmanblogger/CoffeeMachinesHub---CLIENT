# Demo products

The shop has 15 listings in each category (Machines, Grinders, Blenders, Accessories,
Pre-Owned). 72 of them are **demo** listings: real commercial models with a neutral
"Photo coming soon" picture, Price on Request and the WhatsApp buttons. They live in
`src/data/demoProducts.js`; the three real Pre-Owned machines stay in
`src/data/productData.js`.

## How Google treats them

| | Demo product | Real product |
| --- | --- | --- |
| `<meta name="robots">` | `noindex, follow` | `index, follow, max-image-preview:large` |
| In `sitemap.xml` | no | yes |
| Product / FAQ JSON-LD | no | yes |
| Breadcrumb JSON-LD | yes | yes |

A product is a demo while it has `isDemo: true` **and** its main image is still a
`/images/placeholders/*.svg` file (see `isDemoProduct` in `src/data/productContent.js`).
Either of these makes it a normal, indexable product:

1. Remove `isDemo: true` from its entry in the code, or
2. Save it in Admin with a real photo (below).

The browser applies this immediately (the page switches to `index, follow` and gets the
Product schema). The static HTML that crawlers fetch first is generated at build time,
so after photos are added in Admin the **next deploy** (any push, or a Vercel redeploy)
regenerates the page as indexable and adds it to the sitemap. On Vercel the build reads
the saved products from Supabase through `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`;
without those variables the build uses the built-in data and still succeeds.

## Replacing a picture from /admin

1. Open https://www.coffeemachineshub.com/admin/login and sign in.
2. Go to **Products**, search for the product (or filter by category) and press
   **Edit / add photo**. Built-in listings show a "Built-in" badge.
3. Press **Replace Main Image**, choose the photo and wait for the preview to change.
   Use **Add Photos** for extra gallery pictures.
4. Press **Update Product**. The saved version replaces the built-in one (matched by id),
   keeping its brand, specs and description unless you edit them.
5. The product page and category page show the new photo straight away, and the product
   stops being a demo. Ask for a redeploy so the crawler-facing HTML and sitemap catch up.

Deleting the saved row in Admin brings back the built-in demo listing.

## Database layouts

`database.sql` describes a `products` table with `title`, `image`, `tags` and `"soldOut"`
columns. The live table uses an older layout (`name` plus an `images` array, no `title`,
`image`, `tags` or `soldOut`). `src/data/productDb.ts` reads and writes both layouts, so
Admin saves work with either one, and no schema change is needed.
