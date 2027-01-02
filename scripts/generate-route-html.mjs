// Post-build step: write a static HTML entry per public route so crawlers and
// link previews get the right <title>, meta description, self-referencing
// canonical, Open Graph / Twitter tags, JSON-LD and readable H1 + body content
// without running JavaScript. The React app still takes over on load.
//
// Vercel serves /shop from dist/shop.html, /blogs/<slug> from dist/blogs/<slug>.html,
// /category/<slug> from dist/category/<slug>.html and /product/<id> from
// dist/product/<id>.html through explicit rewrites in vercel.json. Every other path
// (including products and posts saved later in Admin) falls through to the SPA.
// It also writes sitemap.xml (dist/ and public/) from the same route list.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { SEO_ROUTES } from '../src/data/seoRoutes.js';
import { DEFAULT_BLOG_POSTS as ALL_DEFAULT_BLOG_POSTS } from '../src/data/defaultBlogs.js';
import { isPlaceholderBlogPost } from '../src/data/blogFilters.js';
const DEFAULT_BLOG_POSTS = ALL_DEFAULT_BLOG_POSTS.filter((p) => !isPlaceholderBlogPost(p));
import { DEFAULT_PRODUCTS } from '../src/data/productData.js';
import { SHOP_CATEGORIES, productInCategory, categoryPath, categoryByName } from '../src/data/categories.js';
import {
  productSeoTitle, productSeoDescription, productImageAlt, productGlance, productIdealFor, productIncluded,
  productFaq, productFeatures, whatsAppIntents, productJsonLd, faqJsonLd, breadcrumbJsonLd, productPath, isPreOwnedProduct, isQuoteProduct, isDemoProduct,
} from '../src/data/productContent.js';
import { BRANCH_MAPS } from '../src/data/branchMaps.js';
import { LANDING_PAGES } from '../src/data/landingPages.js';
import { branchCityForLanding, branchStoreLd, SHOWROOM_BRANCHES } from '../src/data/branchJsonLd.js';
import {
  PHASE1_PAGES, ROI_FAQS, DEMO_FAQS, MATCHER_FAQS, BOOKING_FAQS, WARRANTY_FAQS, PACKAGE_FAQS,
  CAFE_PACKAGES, MATCHER_OVERVIEW, APPROVED_TERMS, findProduct,
} from '../src/data/phase1Pages.js';
import { parseBlocks, parseInline, tableOfContents, howToSteps, readTime, countWords, slugify } from '../src/data/blogMarkup.js';
import { prerenderGuideHtml } from '../src/data/commercialGuidesData.js';
import {
  ACADEMY_PAGE, ACADEMY_FACTS, ACADEMY_COURSE_POINTS, ACADEMY_DAYS, ACADEMY_AUDIENCE, ACADEMY_INCLUDED, ACADEMY_FAQS,
  BUNDLES_PAGE, CAFE_BUNDLES, BUNDLE_FAQS,
  OFFICE_PAGE, OFFICE_POINTS, OFFICE_FAQS,
  AMC_SECTION,
} from '../src/data/growthPages.js';
import { POLICY_PAGE_LIST } from '../src/data/policyPages.js';

const SITE = 'https://www.coffeemachineshub.com';
// Date of the last site-wide content/markup release (sitemap lastmod for non-blog pages).
const SITE_UPDATED = '2027-01-02';
const dist = resolve(process.cwd(), 'dist');
const indexPath = resolve(dist, 'index.html');
if (!existsSync(indexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}
const template = readFileSync(indexPath, 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (p) => (/^https?:/i.test(p) ? p : SITE + p);

const NAV = '<nav aria-label="Main"><a href="/shop">Shop coffee machines</a> · ' +
  SHOP_CATEGORIES.map((c) => '<a href="/category/' + c.slug + '">' + escText(c.name) + '</a>').join(' · ') +
  ' · <a href="/commercial-coffee-machine-prices-pakistan">2027 price guide</a> · <a href="/brands/la-marzocco">La Marzocco</a> · <a href="/brands/nuova-simonelli">Nuova Simonelli</a> · <a href="/brands/rancilio">Rancilio</a> · <a href="/commercial-coffee-machines-lahore">Lahore</a> · <a href="/commercial-coffee-machines-islamabad">Islamabad</a> · <a href="/commercial-coffee-machines-karachi">Karachi</a> · <a href="/commercial-coffee-grinders-pakistan">Commercial grinders</a> · <a href="/espresso-machine-repair-lahore">Lahore repair</a> · <a href="/espresso-machine-repair-islamabad">Islamabad repair</a>' +
  ' · <a href="/services">Services</a> · <a href="/about">About</a> · <a href="/blogs">Blog</a> · <a href="/contact">Contact</a> · <a href="/cafe-roi-calculator">ROI calculator</a> · <a href="/cafe-setup-matcher">Setup matcher</a> · <a href="/cafe-setup-packages">Café packages</a> · <a href="/cafe-setup-bundles-pakistan">Café setup bundles</a> · <a href="/office-coffee-machines-pakistan">Office coffee machines</a> · <a href="/coffee-academy-pakistan">Coffee Academy Pakistan</a> · <a href="/book-showroom-demo">Book a demo</a> · <a href="/coffee-machine-service-booking">Service booking</a> · <a href="/warranty">Warranty</a></nav>';
const ADDRESS = '<p>Lahore Showroom: 189/F, P Block, Model Town Extension, Lahore (<a href="' + esc(BRANCH_MAPS[0].mapUrl) + '" target="_blank" rel="noopener noreferrer">map</a>) · Islamabad Showroom: Street 2, Al Jannat Garden, Lehtrar Road, Islamabad (<a href="' + esc(BRANCH_MAPS[1].mapUrl) + '" target="_blank" rel="noopener noreferrer">map</a>) · Open daily 11:00 AM – 11:00 PM · WhatsApp +92 310 4811011 · <a href="mailto:coffeemachineshub@gmail.com">coffeemachineshub@gmail.com</a> · Free Delivery &amp; Installation in Lahore and Islamabad</p>';
const APPIA_ADDRESS = '<p>Coffee Machines Hub: 189/F, P Block, Model Town Extension, Lahore (<a href="' + esc(BRANCH_MAPS[0].mapUrl) + '" target="_blank" rel="noopener noreferrer">map</a>) · Coffee Machines Hub: Street 2, Al Jannat Garden, Lehtrar Road, Islamabad (<a href="' + esc(BRANCH_MAPS[1].mapUrl) + '" target="_blank" rel="noopener noreferrer">map</a>) · Open daily 11:00 AM – 11:00 PM · WhatsApp +923104811011 · <a href="mailto:coffeemachineshub@gmail.com">coffeemachineshub@gmail.com</a> · Nationwide delivery all over Pakistan · Free Delivery &amp; Installation in Lahore and Islamabad</p>';

// Replace a whole tag (the old version used "$1…$2" with a function replacer, which
// wrote those characters literally instead of the captured groups).
const setTag = (html, pattern, tag, label) => {
  if (!pattern.test(html)) throw new Error('Pattern not found in dist/index.html: ' + label);
  return html.replace(pattern, () => tag);
};
const metaName = (name) => new RegExp('<meta name="' + name + '" content="[^"]*"\\s*/?>');
const metaProp = (prop) => new RegExp('<meta property="' + prop + '" content="[^"]*"\\s*/?>');

const inlineHtml = (tokens) =>
  tokens
    .map((t) => {
      if (t.t === 'text') return escText(t.v);
      if (t.t === 'bold') return '<strong>' + inlineHtml(t.children) + '</strong>';
      return '<a href="' + esc(t.href) + '"' + (/^https?:/i.test(t.href) ? ' rel="noopener noreferrer"' : '') + '>' + escText(t.label) + '</a>';
    })
    .join('');
const inline = (text) => inlineHtml(parseInline(text));

const hasFaqHeading = (content) =>
  parseBlocks(content).some((b) => (b.type === 'h2' || b.type === 'h3') && /frequently asked questions|\bfaq\b/i.test(b.text));

const blogFaqHtml = (faq) =>
  '<h2>Frequently Asked Questions</h2>' + faq.map((f) => '<h3>' + escText(f.question) + '</h3><p>' + escText(f.answer) + '</p>').join('');

const articleHtml = (content, faq) => {
  const blocks = parseBlocks(content);
  const toc = tableOfContents(blocks);
  let html = '<p><strong>' + readTime(content) + ' min read</strong></p>';
  if (toc.length >= 4) {
    html += '<nav aria-label="Table of contents"><p><strong>In this guide</strong></p><ol>' + toc.map((t) => '<li><a href="#' + t.id + '">' + escText(t.text) + '</a></li>').join('') + '</ol></nav>';
  }
  for (const b of blocks) {
    if (b.type === 'h2' || b.type === 'h3') html += '<' + b.type + ' id="' + b.id + '">' + inline(b.text) + '</' + b.type + '>';
    else if (b.type === 'ul') html += '<ul>' + b.items.map((li) => '<li>' + inline(li) + '</li>').join('') + '</ul>';
    else if (b.type === 'ol') html += '<ol>' + b.items.map((li) => '<li>' + (li.title ? '<strong>' + inline(li.title) + ':</strong> ' : '') + inline(li.text) + '</li>').join('') + '</ol>';
    else if (b.type === 'table') html += '<div style="overflow-x:auto"><table><thead><tr>' + b.head.map((h) => '<th>' + inline(h) + '</th>').join('') + '</tr></thead><tbody>' + b.rows.map((r) => '<tr>' + r.map((c) => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    else if (b.type === 'img') html += '<figure><img src="' + esc(b.src) + '" alt="' + esc(b.alt) + '" loading="lazy" style="max-width:100%;height:auto;border-radius:16px">' + (b.alt ? '<figcaption>' + escText(b.alt) + '</figcaption>' : '') + '</figure>';
    else if (b.type === 'callout') html += '<aside><p>' + (b.label ? '<strong>' + escText(b.label) + ':</strong> ' : '') + inline(b.text) + '</p></aside>';
    else html += '<p>' + inline(b.text) + '</p>';
  }
  if (faq && faq.length && !hasFaqHeading(content)) html += blogFaqHtml(faq);
  return html;
};

const contentLastmod = (entry, fallback) => entry.dateModified || fallback;

const crumbsHtml = (items) =>
  '<nav aria-label="Breadcrumb"><ol style="list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:6px">' +
  items.map((c, i) => '<li>' + (i ? '/ ' : '') + (i < items.length - 1 ? '<a href="' + esc(c.path) + '">' + escText(c.name) + '</a>' : '<span aria-current="page">' + escText(c.name) + '</span>') + '</li>').join('') +
  '</ol></nav>';

const MAIN_OPEN = '<main style="max-width:880px;margin:0 auto;padding:120px 24px;font-family:Manrope,sans-serif;color:#F5F0E6">';

// ---------- products: built-in listings + Admin overrides ----------
// A product saved in Admin (Supabase) with the same id replaces the built-in one. When
// the build can reach Supabase (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY set, as on
// Vercel), a demo listing whose saved row has a real photo is prerendered as a normal,
// indexable product and added to the sitemap. Without those variables, or if the request
// fails, the built-in data is used and the build still succeeds.
const loadSavedProducts = async () => {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return new Map();
  try {
    const res = await fetch(url.replace(/\/$/, '') + '/rest/v1/products?select=*', { headers: { apikey: key, Authorization: 'Bearer ' + key }, signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const rows = await res.json();
    return new Map(rows.map((r) => [r.id, r]));
  } catch (err) {
    console.warn('Supabase product overrides skipped:', err.message);
    return new Map();
  }
};
const saved = await loadSavedProducts();
const PRODUCTS = DEFAULT_PRODUCTS.map((p) => {
  const row = saved.get(p.id);
  if (!row) return p;
  const images = Array.isArray(row.images) ? row.images.filter(Boolean) : [];
  const savedImage = row.image || images[0] || '';
  const savedPlaceholder = !savedImage || String(savedImage).startsWith('/images/placeholders/');
  const builtInReal = p.image && !String(p.image).startsWith('/images/placeholders/');
  // Keep a real built-in photo when Admin still has the "photo coming soon" placeholder.
  const image = savedPlaceholder && builtInReal ? p.image : (savedImage || p.image);
  const savedImagesReal = images.length > 0 && images.some((src) => !String(src).startsWith('/images/placeholders/'));
  return { ...p, title: row.title || row.name || p.title, image, images: savedImagesReal ? images : (p.images || (image ? [image] : [])) };
});
console.log('products:', PRODUCTS.length, '(' + PRODUCTS.filter((p) => isDemoProduct(p)).length + ' demo, ' + saved.size + ' overridden in Supabase)');

const pages = []; // { path, title, description, lastmod, changefreq, priority, sitemap }

const build = ({ path, title, description, h1, bodyHtml, type = 'website', image, jsonLd = [], crumbs, file, sitemap = true, noindex = false, lastmod = SITE_UPDATED, changefreq = 'monthly', priority = '0.7' }) => {
  const url = SITE + path;
  let html = template;
  html = setTag(html, /<title>[^<]*<\/title>/, '<title>' + escText(title) + '</title>', 'title');
  html = setTag(html, metaName('description'), '<meta name="description" content="' + esc(description) + '" />', 'description');
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, '<link rel="canonical" href="' + url + '" />', 'canonical');
  if (noindex) html = setTag(html, metaName('robots'), '<meta name="robots" content="noindex, follow" />', 'robots');
  html = setTag(html, metaProp('og:type'), '<meta property="og:type" content="' + type + '" />', 'og:type');
  html = setTag(html, metaProp('og:title'), '<meta property="og:title" content="' + esc(title) + '" />', 'og:title');
  html = setTag(html, metaProp('og:description'), '<meta property="og:description" content="' + esc(description) + '" />', 'og:description');
  html = setTag(html, metaProp('og:url'), '<meta property="og:url" content="' + url + '" />', 'og:url');
  html = setTag(html, metaName('twitter:title'), '<meta name="twitter:title" content="' + esc(title) + '" />', 'twitter:title');
  html = setTag(html, metaName('twitter:description'), '<meta name="twitter:description" content="' + esc(description) + '" />', 'twitter:description');
  if (image) {
    html = setTag(html, metaProp('og:image'), '<meta property="og:image" content="' + esc(abs(image)) + '" />', 'og:image');
    html = setTag(html, metaName('twitter:image'), '<meta name="twitter:image" content="' + esc(abs(image)) + '" />', 'twitter:image');
  }
  const ld = [...(crumbs ? [breadcrumbJsonLd(crumbs)] : []), ...jsonLd];
  if (ld.length) {
    html = setTag(html, /<\/head>/, '<script type="application/ld+json" id="route-jsonld">' + JSON.stringify(ld).replace(/</g, '\\u003c') + '<\/script>\n  </head>', 'head end');
  }
  html = setTag(
    html,
    /<!--seo-fallback:start-->[\s\S]*?<!--seo-fallback:end-->/,
    '<!--seo-fallback:start-->' + MAIN_OPEN + (crumbs ? crumbsHtml(crumbs) : '') + '<h1>' + escText(h1) + '</h1>' + bodyHtml + NAV + (path === '/product/nuova-simonelli-appia-life' ? APPIA_ADDRESS : ADDRESS) + '</main><!--seo-fallback:end-->',
    'seo fallback block'
  );
  const target = resolve(dist, file);
  mkdirSync(resolve(target, '..'), { recursive: true });
  writeFileSync(target, html);
  pages.push({ path, title, description, lastmod, changefreq, priority, sitemap: sitemap && !noindex, noindex, file });
  console.log('route html:', path, '->', 'dist/' + file);
};

// ---------- home (index.html itself) ----------
{
  const homePath = resolve(dist, 'index.html');
  let homeHtml = readFileSync(homePath, 'utf8');
  const homeBody =
    '<p>' + escText(SEO_ROUTES.home.intro) + '</p>' +
    '<h2>Shop commercial coffee equipment by category</h2><ul>' + SHOP_CATEGORIES.map((c) => '<li><a href="/category/' + c.slug + '">' + escText(c.h1) + '</a> – ' + escText(c.description) + '</li>').join('') + '</ul>' +
    '<h2>Commercial coffee machines in Lahore and Islamabad</h2><p>Compare commercial espresso machines and grinders at our showrooms in <a href="/commercial-coffee-machines-lahore">Lahore</a> and <a href="/commercial-coffee-machines-islamabad">Islamabad</a>. See <a href="/services">commercial coffee machine installation, repair and training</a>.</p>' +
    '<h2>Latest coffee machine guides</h2><ul>' + DEFAULT_BLOG_POSTS.slice(0, 4).map((p) => '<li><a href="/blogs/' + p.id + '">' + escText(p.title) + '</a></li>').join('') + '</ul>' +
    prerenderGuideHtml('home') +
    NAV +
    ADDRESS;
  homeHtml = setTag(
    homeHtml,
    /<!--seo-fallback:start-->[\s\S]*?<!--seo-fallback:end-->/,
    '<!--seo-fallback:start-->' + MAIN_OPEN + '<h1>' + escText(SEO_ROUTES.home.h1) + '</h1>' + homeBody + '</main><!--seo-fallback:end-->',
    'home seo fallback block'
  );
  writeFileSync(homePath, homeHtml);
}
pages.push({ path: '/', title: SEO_ROUTES.home.title, description: SEO_ROUTES.home.description, lastmod: SITE_UPDATED, changefreq: 'weekly', priority: '1.0', sitemap: true, file: 'index.html' });

// ---------- static routes ----------
const productLinks = (list) => '<ul>' + list.map((p) => '<li><a href="' + productPath(p) + '">' + escText(p.title) + '</a>' + (isQuoteProduct(p) ? ' – Price on Request' : '') + '</li>').join('') + '</ul>';
const ROUTE_META = { shop: ['daily', '0.9'], services: ['monthly', '0.8'], about: ['monthly', '0.6'], blogs: ['weekly', '0.7'], contact: ['monthly', '0.6'] };
for (const [key, r] of Object.entries(SEO_ROUTES)) {
  if (key === 'home') continue;
  let body = '<p>' + escText(r.intro) + '</p>';
  if (key === 'blogs') body += '<ul>' + DEFAULT_BLOG_POSTS.map((p) => '<li><a href="/blogs/' + p.id + '">' + escText(p.title) + '</a> – ' + escText(p.excerpt) + '</li>').join('') + '</ul>';
  if (key === 'shop') body += '<h2>Shop by category</h2><ul>' + SHOP_CATEGORIES.map((c) => '<li><a href="/category/' + c.slug + '">' + escText(c.name) + '</a> – ' + escText(c.h1) + '</li>').join('') + '</ul><h2>Buying guides</h2><ul><li><a href="/commercial-coffee-machine-prices-pakistan">Commercial coffee machine prices in Pakistan 2027</a></li><li><a href="/brands/la-marzocco">La Marzocco</a></li><li><a href="/brands/nuova-simonelli">Nuova Simonelli</a></li><li><a href="/brands/rancilio">Rancilio</a></li><li><a href="/commercial-coffee-machines-lahore">Commercial coffee machines in Lahore</a></li><li><a href="/commercial-coffee-machines-islamabad">Commercial coffee machines in Islamabad</a></li><li><a href="/commercial-coffee-grinders-pakistan">Commercial coffee grinders in Pakistan</a></li></ul><h2>Featured machines</h2>' + productLinks(PRODUCTS.filter((p) => !isDemoProduct(p))) + prerenderGuideHtml('shop');
  if (key === 'services') body += '<p>Coffee Machines Hub services commercial espresso machines for cafés, restaurants, hotels and offices. Work includes preventive maintenance, descaling, calibration, spare parts and installation. Send the machine brand and model, your city and a description of the fault on WhatsApp +923104811011 to arrange support.</p><h2>Prepare for a service visit</h2><p>Read our <a href="/blogs/commercial-coffee-machine-maintenance-schedule-pakistan">commercial coffee machine maintenance schedule</a> or <a href="/blogs/relocating-commercial-coffee-machine-new-cafe-2027">guide to relocating a commercial coffee machine</a>. Browse <a href="/category/accessories">barista accessories and spare parts</a> or <a href="/category/commercial-coffee-machines">commercial espresso machines</a>.</p>';
  if (key === 'services') body += '<p>Repair desks: <a href="/espresso-machine-repair-lahore">Lahore repair</a> · <a href="/espresso-machine-repair-islamabad">Islamabad repair</a> · <a href="/coffee-machine-service-booking">service booking</a> · <a href="/warranty">warranty</a> · <a href="/coffee-academy-pakistan">Coffee Academy Pakistan</a> · <a href="/cafe-setup-bundles-pakistan">café setup bundles</a> · <a href="/office-coffee-machines-pakistan">office coffee machines</a>.</p><h2>' + escText(AMC_SECTION.h2) + '</h2><p>' + escText(AMC_SECTION.intro) + '</p><ul>' + AMC_SECTION.bullets.map((b) => '<li>' + escText(b) + '</li>').join('') + '</ul>' + prerenderGuideHtml('services');
  if (key === 'shop') body += '<p><a href="/cafe-setup-bundles-pakistan">Turnkey café and matcha / cold bar setup bundles</a></p>';
  if (key === 'contact') body += '<p>City pages: <a href="/commercial-coffee-machines-lahore">Lahore showroom</a> · <a href="/commercial-coffee-machines-islamabad">Islamabad showroom</a> · <a href="/commercial-coffee-machines-karachi">Karachi delivery</a> · <a href="/book-showroom-demo">book a showroom demo</a>.</p><p>Follow Coffee Machines Hub: <a href="https://www.instagram.com/coffeemachineshub/" target="_blank" rel="noopener" aria-label="Instagram">Instagram</a> · <a href="https://www.facebook.com/profile.php?id=61572351976078" target="_blank" rel="noopener" aria-label="Facebook">Facebook</a>.</p>';
  if (key === 'about') body += '<h2>What we do</h2><p>We supply, install, train and calibrate, and service commercial coffee equipment. Free Delivery &amp; Installation in Lahore and Islamabad, with technical support and servicing across Pakistan.</p><h2>Who we serve</h2><p>Cafés, restaurants, hotels and offices.</p><h2>Brands we supply</h2><p><a href="/brands/la-marzocco">La Marzocco</a>, <a href="/brands/nuova-simonelli">Nuova Simonelli</a>, Victoria Arduino, Faema, Sanremo, <a href="/brands/rancilio">Rancilio</a>, Mahlkönig, Fiorenzato and PUQpress.</p><h2>Our showrooms</h2><p>Lahore Showroom: 189/F, P Block, Model Town Extension, Lahore. Islamabad Showroom: Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Open daily 11:00 AM – 11:00 PM. WhatsApp +92 310 4811011. Email coffeemachineshub@gmail.com.</p><p><a href="/shop">Shop equipment</a> · <a href="/commercial-coffee-machine-prices-pakistan">2027 price guide</a></p>';
  const [changefreq, priority] = ROUTE_META[key] || ['monthly', '0.6'];
  build({ path: r.path, title: r.title, description: r.description, h1: r.h1, bodyHtml: body, crumbs: [{ name: 'Home', path: '/' }, { name: r.h1.length > 40 ? key[0].toUpperCase() + key.slice(1) : r.h1, path: r.path }], file: r.path.slice(1) + '.html', changefreq, priority });
}

// ---------- categories ----------
for (const c of SHOP_CATEGORIES) {
  const all = PRODUCTS.filter((p) => productInCategory(p, c));
  const list = all;
  const realList = all.filter((p) => !isDemoProduct(p));
  const path = '/category/' + c.slug;
  const quote = 'https://wa.me/923104811011?text=' + encodeURIComponent('Hello Coffee Machines Hub, I am looking for ' + c.name.toLowerCase() + '. Could you please share what is available and a quote?\n\nRef: category-' + c.slug + ' | Quote');
  let body = '<p>' + escText(c.intro) + '</p>' + (c.guides && c.guides.length ? '<p>Buying guides: ' + c.guides.map((x) => '<a href="' + esc(x.path) + '">' + escText(x.label) + '</a>').join(' · ') + '</p>' : '') + '<p><strong>' + list.length + ' ' + (list.length === 1 ? 'product' : 'products') + '</strong></p>';
  if (list.length) {
    body += '<ul>' + list.map((p) => '<li><a href="' + productPath(p) + '"><img src="' + esc(p.image) + '" alt="' + esc(productImageAlt(p)) + '" width="240" loading="lazy" style="max-width:100%;height:auto"> ' + escText(p.title) + '</a> – ' + escText(p.subtitle || '') + ' Price on Request.</li>').join('') + '</ul>';
  }
  body += '<p><a href="' + esc(quote) + '" rel="noopener noreferrer">Ask for a quote on WhatsApp</a></p>';
  if (c.slug === 'commercial-coffee-machines') body += '<p>Brand new listing: <a href="/product/nuova-simonelli-appia-life">Nuova Simonelli Appia Life</a> commercial espresso machine in Black and White. Price on Request.</p>';
  body += '<h2>Buy commercial coffee equipment in Lahore and Islamabad</h2><p>' + escText(c.h1) + ' from Coffee Machines Hub. Free Delivery &amp; Installation in Lahore and Islamabad. Visit our <a href="/commercial-coffee-machines-lahore">Lahore showroom</a> or <a href="/commercial-coffee-machines-islamabad">Islamabad showroom</a>, or learn about our <a href="/services">installation and servicing</a>.</p>';
  body += prerenderGuideHtml(c.slug);
  body += '<p>Other categories: ' + SHOP_CATEGORIES.filter((o) => o.slug !== c.slug).map((o) => '<a href="/category/' + o.slug + '">' + escText(o.name) + '</a>').join(' · ') + '</p>';
  const jsonLd = realList.length ? [{
    '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': SITE + path + '#collection',
    name: c.h1, description: c.description, url: SITE + path,
    mainEntity: { '@type': 'ItemList', name: c.h1, numberOfItems: realList.length,
      itemListElement: realList.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + productPath(p), name: p.title })) },
  }] : [];
  build({
    path, title: c.title, description: c.description, h1: c.h1, bodyHtml: body, jsonLd,
    image: list[0] ? list[0].image : undefined,
    crumbs: [{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }, { name: c.name, path }],
    file: 'category/' + c.slug + '.html',
    // Lean sitemap: only categories that currently list products. Empty ones keep
    // a useful intro and quote button but are not pushed to search engines.
    sitemap: list.length > 0, changefreq: 'weekly', priority: '0.8',
  });
}

// ---------- SEO landing pages ----------
for (const page of LANDING_PAGES) {
  const filter = page.productFilter;
  const matches = filter ? PRODUCTS.filter((p) => {
    if (filter.brand && p.brand !== filter.brand) return false;
    if (filter.category && p.category !== filter.category && !(filter.category === 'Machines' && p.category === 'Pre-Owned')) return false;
    return true;
  }) : [];
  const real = matches.filter((p) => !isDemoProduct(p));
  const quoted = matches.filter((p) => isDemoProduct(p));
  let body = '<p>' + escText(page.intro) + '</p>';
  if (page.summary) body += '<p>' + escText(page.summary) + '</p>';
  body += prerenderGuideHtml(page.id);
  if (page.address) body += '<p><strong>Showroom:</strong> ' + escText(page.address) + (page.mapUrl ? ' · <a href="' + esc(page.mapUrl) + '" target="_blank" rel="noopener noreferrer">Google Maps</a>' : '') + '</p><p>Open daily 11:00 AM – 11:00 PM · WhatsApp +92 310 4811011</p>';
  if (page.mapUrl) {
    const embed = String(page.mapUrl).includes('Islamabad')
      ? 'https://maps.google.com/maps?q=Coffee%20Machines%20Hub%20Islamabad&z=16&output=embed'
      : 'https://maps.google.com/maps?q=Coffee%20Machines%20Hub%20Lahore&z=16&output=embed';
    body += '<iframe title="' + esc(page.h1) + ' map" src="' + embed + '" width="100%" height="280" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
  }
  for (const section of page.sections) {
    body += '<h2>' + escText(section.h2) + '</h2>';
    (section.paragraphs || []).forEach((p) => { body += '<p>' + escText(p) + '</p>'; });
    if (section.bullets) body += '<ul>' + section.bullets.map((b) => '<li>' + escText(b) + '</li>').join('') + '</ul>';
    if (section.table) body += '<div style="overflow-x:auto"><table><thead><tr>' + section.table.head.map((h) => '<th>' + escText(h) + '</th>').join('') + '</tr></thead><tbody>' + section.table.rows.map((r) => '<tr>' + r.map((c) => '<td>' + escText(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    if (section.links) body += '<p>' + section.links.map((l) => '<a href="' + esc(l.path) + '">' + escText(l.label) + '</a>').join(' · ') + '</p>';
  }
  if (real.length) body += '<h2>Available listings</h2>' + productLinks(real);
  if (quoted.length) body += '<h2>Models we can quote</h2><ul>' + quoted.map((p) => '<li>' + escText(p.title) + (p.category === 'Pre-Owned' ? ' · Pre-Owned' : '') + '</li>').join('') + '</ul>';
  body += '<h2>Questions</h2>' + page.faqs.map((f) => '<h3>' + escText(f.question) + '</h3><p>' + escText(f.answer) + '</p>').join('');
  body += '<p>Related: ' + page.related.map((r) => '<a href="' + esc(r.path) + '">' + escText(r.label) + '</a>').join(' · ') + '</p>';
  const quote = 'https://wa.me/923104811011?text=' + encodeURIComponent(page.whatsapp);
  body += '<p><a href="' + esc(quote) + '" rel="noopener noreferrer">' + escText(page.ctaLabel || 'Ask for a quote on WhatsApp') + '</a></p>';
  build({
    path: page.path, title: page.title, description: page.description, h1: page.h1, bodyHtml: body, image: page.image,
    jsonLd: [
      faqJsonLd(page.faqs),
      ...((page.id === 'lahore' || page.id === 'islamabad') && branchStoreLd(page.id) ? [branchStoreLd(page.id)] : []),
      ...((page.id === 'repair-lahore' || page.id === 'repair-islamabad') ? [{
        '@context': 'https://schema.org', '@type': 'Service', name: page.h1,
        serviceType: 'Commercial espresso machine repair and servicing',
        provider: { '@id': SHOWROOM_BRANCHES[branchCityForLanding(page.id)].schemaId },
        areaServed: page.id === 'repair-islamabad' ? ['Islamabad', 'Rawalpindi'] : 'Lahore',
        telephone: '+923104811011',
      }] : []),
    ],
    crumbs: [{ name: 'Home', path: '/' }, { name: page.h1, path: page.path }],
    file: page.file, lastmod: contentLastmod(page, SITE_UPDATED), changefreq: 'weekly', priority: '0.8',
  });
}

// ---------- products ----------
for (const p of PRODUCTS) {
  const demo = isDemoProduct(p);
  const path = productPath(p);
  const catDef = categoryByName(p.category);
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }, ...(p.category ? [{ name: catDef ? catDef.name : p.category, path: categoryPath(p.category) }] : []), { name: p.title, path }];
  const faqs = productFaq(p);
  const images = (p.images && p.images.length ? p.images : [p.image]).filter(Boolean);
  const plainShowrooms = p.id === 'nuova-simonelli-appia-life';
  const related = [...PRODUCTS.filter((o) => o.id !== p.id && o.category === p.category), ...PRODUCTS.filter((o) => o.id !== p.id && o.category !== p.category)].slice(0, 3);
  let body = images.map((src, i) => '<img src="' + esc(src) + '" alt="' + esc(productImageAlt(p, i)) + '" width="640" style="max-width:100%;height:auto;border-radius:16px">').join('');
  if (p.finishes && p.finishes.length) body += '<p><strong>Finishes:</strong> ' + p.finishes.map((f) => escText(f.name)).join(' · ') + '</p>';
  body += '<p><strong>' + (isQuoteProduct(p) ? 'Price on Request' : 'Ask for the price on WhatsApp') + '</strong>' + (isPreOwnedProduct(p) ? ' · Condition: Pre-Owned' : '') + '</p>';
  if (plainShowrooms) {
    const quote = 'https://wa.me/923104811011?text=' + encodeURIComponent((p.quoteMessage || '') + '\n\nRef: ' + p.id + ' | Quote');
    body += '<p>Nationwide delivery all over Pakistan. Free Delivery &amp; Installation in Lahore and Islamabad.</p>';
    body += '<p><a href="' + esc(quote) + '" rel="noopener noreferrer">Get a WhatsApp quote for the Nuova Simonelli Appia Life in Black or White</a> · WhatsApp +92 310 4811011 · <a href="mailto:coffeemachineshub@gmail.com">coffeemachineshub@gmail.com</a></p>';
    body += '<p>Showroom viewing at Coffee Machines Hub, Lahore (189/F, P Block, Model Town Extension) and Islamabad (Street 2, Al Jannat Garden, Lehtrar Road).</p>';
  }
  if (p.subtitle) body += '<p>' + escText(p.subtitle) + '</p>';
  if (demo) body += '<p>Photos and full details for this listing are being added. Message us on WhatsApp for the price, availability or a demo.</p>';
  body += '<h2>Specs at a glance</h2><dl>' + productGlance(p).map((r) => '<dt>' + escText(r.label) + '</dt><dd>' + escText(r.value) + '</dd>').join('') + '</dl>';
  body += '<h2>Ask us on WhatsApp</h2><ul>' + whatsAppIntents(p).map((i) => '<li><a href="' + esc(i.url) + '" rel="noopener noreferrer" data-intent="' + i.key + '">' + escText(i.label) + '</a></li>').join('') + '</ul>';
  if (p.description) body += '<h2>' + escText(p.overviewHeading || 'Overview') + '</h2><p>' + escText(p.description) + '</p>';
  if (p.buyerHeading && p.buyerCopy) body += '<h2>' + escText(p.buyerHeading) + '</h2><p>' + escText(p.buyerCopy) + '</p>';
  if (p.specs && p.specs.length) body += '<h2>Full specifications</h2><table><tbody>' + p.specs.map((r) => '<tr><th scope="row">' + escText(r.label) + '</th><td>' + escText(r.value) + '</td></tr>').join('') + '</tbody></table>';
  if (plainShowrooms) body += '<p><a href="https://wa.me/923104811011?text=' + encodeURIComponent((p.quoteMessage || '') + '\n\nRef: ' + p.id + ' | Price') + '" rel="noopener noreferrer">Get Price on WhatsApp</a></p>';
  if (p.features && p.features.length) body += '<h2>' + escText(p.featuresHeading || 'Key features') + '</h2><ul>' + productFeatures(p).map((f) => '<li>' + (f.title ? '<strong>' + escText(f.title) + ':</strong> ' : '') + escText(f.content) + '</li>').join('') + '</ul>';
  body += '<h2>Ideal for</h2><ul>' + productIdealFor(p).map((x) => '<li>' + escText(x) + '</li>').join('') + '</ul>';
  if (p.pairings && p.pairings.length) body += '<h2>Recommended grinder pairing</h2><ul>' + p.pairings.map((x) => '<li>' + escText(x) + '</li>').join('') + '</ul><p><a href="/category/grinders">Browse automatic coffee grinders</a></p>';
  body += "<h2>What's included</h2><ul>" + productIncluded(p).map((x) => '<li>' + escText(x) + '</li>').join('') + '</ul>';
  body += '<h2>' + escText(p.faqHeading || 'Questions before you buy') + '</h2>' + faqs.map((f) => '<h3>' + escText(f.question) + '</h3><p>' + escText(f.answer) + '</p>').join('');
  if (plainShowrooms) body += '<p><a href="https://wa.me/923104811011?text=' + encodeURIComponent((p.quoteMessage || '') + '\n\nRef: ' + p.id + ' | Price') + '" rel="noopener noreferrer">Get Price on WhatsApp</a></p>';
  if (related.length) body += '<h2>Related machines</h2>' + productLinks(related);
  build({
    path, title: productSeoTitle(p), description: productSeoDescription(p), type: 'product', image: p.image,
    // Demo (placeholder) pages: noindex, no Product/FAQ schema, not in the sitemap.
    jsonLd: demo ? [] : [productJsonLd(p), faqJsonLd(faqs)], crumbs, bodyHtml: body, noindex: demo,
    h1: p.pageHeading || p.title,
    file: 'product/' + p.id + '.html', changefreq: 'weekly', priority: '0.8',
  });
  if (p.id === 'nuova-simonelli-appia-ii-2-group' || p.id === 'nuova-simonelli-appia-ii-3-group') {
    const file = resolve(dist, 'product/' + p.id + '.html');
    const html = readFileSync(file, 'utf8').replace('</h1>', '</h1><p>Looking for a brand new machine? See the <a href="/product/nuova-simonelli-appia-life">Nuova Simonelli Appia Life</a>.</p>');
    writeFileSync(file, html);
  }
  if (p.id === 'nuova-simonelli-appia-life') {
    const file = resolve(dist, 'product/nuova-simonelli-appia-life.html');
    let html = readFileSync(file, 'utf8');
    html = html.replace(/Lahore Showroom/g, 'Coffee Machines Hub Lahore').replace(/Islamabad Showroom/g, 'Coffee Machines Hub Islamabad');
    if (/water filtration/i.test(html)) throw new Error('Appia Life page must not mention water filtration');
    writeFileSync(file, html);
  }
}


// ---------- Phase 1 tools, booking, warranty and packages ----------
const faqHtml = (faqs) => '<h2>Questions</h2>' + faqs.map((f) => '<h3>' + escText(f.question) + '</h3><p>' + escText(f.answer) + '</p>').join('');
const phaseBodies = {
  roi: () => '<p>' + escText(PHASE1_PAGES.roi.intro) + '</p><h2>Editable PKR inputs</h2><ul><li>Expected daily cups</li><li>Average cup price in PKR</li><li>Ingredient and milk cost per cup</li><li>Estimated equipment budget or tier</li></ul><h2>Outputs</h2><p>The calculator estimates monthly revenue, gross profit and payback period in months. Figures are planning estimates for coffee shop setup cost in Pakistan and commercial espresso machine ROI, not a Coffee Machines Hub promise.</p><p><a href="/book-showroom-demo">Book a showroom demo</a> · <a href="https://wa.me/923104811011">WhatsApp a tailored quote</a></p>' + faqHtml(ROI_FAQS),
  demo: () => '<p>' + escText(PHASE1_PAGES.demo.intro) + '</p><h2>Showrooms</h2><p>Lahore Showroom: 189/F, P Block, Model Town Extension, Lahore. Islamabad Showroom: Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Open daily 11:00 AM – 11:00 PM.</p><p>The form collects showroom choice, preferred day and time, café type and equipment of interest, then opens WhatsApp +92 310 4811011.</p>' + faqHtml(DEMO_FAQS),
  matcher: () => '<p>' + escText(PHASE1_PAGES.matcher.intro) + '</p><h2>How recommendations work</h2>' + MATCHER_OVERVIEW.map((x) => '<h3>' + escText(x.title) + '</h3><p>' + escText(x.text) + '</p>').join('') + '<p>Matched listings show Available at Lahore &amp; Islamabad Showrooms and Price on Request. Pre-owned machines are labelled Pre-Owned.</p>' + faqHtml(MATCHER_FAQS),
  booking: () => '<p>' + escText(PHASE1_PAGES.booking.intro) + '</p><p>The form asks for machine brand, model, group count, issue, city, preferred day and pickup or on-site visit, then opens WhatsApp +92 310 4811011.</p>' + faqHtml(BOOKING_FAQS),
  warranty: () => '<p>' + escText(PHASE1_PAGES.warranty.intro) + '</p><ul>' + APPROVED_TERMS.map((t) => '<li>' + escText(t) + '</li>').join('') + '</ul>' + faqHtml(WARRANTY_FAQS),
  packages: () => '<p>' + escText(PHASE1_PAGES.packages.intro) + '</p>' + CAFE_PACKAGES.map((pkg) => {
    const machine = findProduct(PRODUCTS, pkg.machineId);
    const grinder = findProduct(PRODUCTS, pkg.grinderId);
    return '<h2>' + escText(pkg.name) + '</h2><p>' + escText(pkg.summary) + '</p><p>' + escText(pkg.fit) + ' Price on Request.</p><ul><li>' + escText(machine ? machine.title : pkg.machineId) + '</li><li>' + escText(grinder ? grinder.title : pkg.grinderId) + '</li></ul><ul>' + APPROVED_TERMS.map((t) => '<li>' + escText(t) + '</li>').join('') + '</ul>';
  }).join('') + faqHtml(PACKAGE_FAQS),
};
const phaseFaqs = { roi: ROI_FAQS, demo: DEMO_FAQS, matcher: MATCHER_FAQS, booking: BOOKING_FAQS, warranty: WARRANTY_FAQS, packages: PACKAGE_FAQS };
for (const [key, page] of Object.entries(PHASE1_PAGES)) {
  const jsonLd = [faqJsonLd(phaseFaqs[key])];
  if (key === 'booking') jsonLd.push({ '@context': 'https://schema.org', '@type': 'Service', name: page.h1, serviceType: 'Commercial coffee machine repair and servicing', provider: { '@type': 'Store', name: 'Coffee Machines Hub' }, areaServed: ['Lahore', 'Islamabad', 'Rawalpindi', 'Pakistan'], telephone: '+923104811011' });
  build({
    path: page.path, title: page.title, description: page.description, h1: page.h1,
    bodyHtml: phaseBodies[key](), jsonLd,
    crumbs: [{ name: 'Home', path: '/' }, { name: page.h1, path: page.path }],
    file: page.file, changefreq: 'weekly', priority: '0.8',
  });
}

// ---------- policy pages ----------
for (const page of POLICY_PAGE_LIST) {
  build({
    path: page.path,
    title: page.title,
    description: page.description,
    h1: page.h1,
    bodyHtml: '<p>' + escText(page.intro) + '</p>' + page.sections.map((s) => '<h2>' + escText(s.heading) + '</h2><p>' + escText(s.body) + '</p>').join('') + '<p><a href="https://wa.me/923104811011">WhatsApp +92 310 4811011</a> · <a href="tel:+923104811011">Call +92 310 4811011</a> · <a href="/contact">Contact</a></p>',
    crumbs: [{ name: 'Home', path: '/' }, { name: page.h1, path: page.path }],
    file: page.file,
    changefreq: 'yearly',
    priority: '0.4',
  });
}

// ---------- growth pages ----------
build({
  path: ACADEMY_PAGE.path, title: ACADEMY_PAGE.title, description: ACADEMY_PAGE.description, h1: ACADEMY_PAGE.h1,
  bodyHtml:
    '<p>' + escText(ACADEMY_PAGE.intro) + '</p>' +
    '<h2>Academy facts</h2><ul>' + ACADEMY_FACTS.map((f) => '<li><strong>' + escText(f.label) + ':</strong> ' + escText(f.value) + '</li>').join('') + '</ul>' +
    '<h2>7-day Coffee Basic Course · Rs 25,000</h2><p>Hands-on training at the Lahore Showroom on commercial Italian espresso machines and grinders.</p><ul>' + ACADEMY_COURSE_POINTS.map((p) => '<li>' + escText(p) + '</li>').join('') + '</ul>' +
    '<h2>What students learn, day by day</h2>' + ACADEMY_DAYS.map((d) => '<h3>' + escText(d.day) + ': ' + escText(d.title) + '</h3><p>' + escText(d.text) + '</p>').join('') +
    '<h2>Who the course is for</h2>' + ACADEMY_AUDIENCE.map((a) => '<h3>' + escText(a.title) + '</h3><p>' + escText(a.text) + '</p>').join('') +
    '<h2>What is included</h2><ul>' + ACADEMY_INCLUDED.map((i) => '<li>' + escText(i) + '</li>').join('') + '</ul>' +
    '<h2>Lahore Showroom, schedule and booking</h2><p>189/F, P Block, Model Town Extension, Lahore. Open daily 11:00 AM – 11:00 PM. Course dates are confirmed on WhatsApp +92 310 4811011.</p>' +
    '<p>Instagram: <a href="https://www.instagram.com/thecoffeeacademy.pk" rel="noopener noreferrer">@thecoffeeacademy.pk</a> · WhatsApp <a href="https://wa.me/923104811011">+92 310 4811011</a></p>' +
    '<p>Related: <a href="/category/commercial-coffee-machines">commercial coffee machines</a> · <a href="/category/grinders">commercial grinders</a> · <a href="/cafe-setup-bundles-pakistan">café setup bundles</a> · <a href="/cafe-setup-packages">café setup packages</a> · <a href="/commercial-coffee-machines-lahore">Lahore showroom</a></p>' +
    faqHtml(ACADEMY_FAQS),
  jsonLd: [
    faqJsonLd(ACADEMY_FAQS),
    {
      '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'Coffee Academy Pakistan',
      url: SITE + ACADEMY_PAGE.path, foundingDate: '2027', sameAs: ['https://www.instagram.com/thecoffeeacademy.pk'],
      telephone: '+923104811011',
      address: { '@type': 'PostalAddress', streetAddress: '189/F, P Block, Model Town Extension', addressLocality: 'Lahore', addressCountry: 'PK' },
    },
    {
      '@context': 'https://schema.org', '@type': 'Course', name: 'Coffee Basic Course',
      description: '7-day hands-on course covering espresso extraction, grinder dialling, milk steaming and latte art, machine cleaning and maintenance, and café workflow and hygiene.',
      provider: { '@type': 'EducationalOrganization', name: 'Coffee Academy Pakistan', sameAs: 'https://www.instagram.com/thecoffeeacademy.pk' },
      offers: { '@type': 'Offer', price: '25000', priceCurrency: 'PKR', category: 'Paid' },
    },
  ],
  crumbs: [{ name: 'Home', path: '/' }, { name: 'Coffee Academy Pakistan', path: ACADEMY_PAGE.path }],
  file: ACADEMY_PAGE.file, changefreq: 'weekly', priority: '0.8',
});

build({
  path: BUNDLES_PAGE.path, title: BUNDLES_PAGE.title, description: BUNDLES_PAGE.description, h1: BUNDLES_PAGE.h1,
  bodyHtml:
    '<p>' + escText(BUNDLES_PAGE.intro) + '</p>' +
    '<p>Manual commercial grinders start from Rs 80,000. Automatic grinders start from Rs 180,000. Every bundle is Price on Request.</p>' +
    CAFE_BUNDLES.map((b) => '<h2>' + escText(b.name) + '</h2><p>' + escText(b.summary) + '</p><p>' + escText(b.fit) + ' Price on Request.</p><ul>' + b.includes.map((i) => '<li>' + escText(i) + '</li>').join('') + '</ul>').join('') +
    faqHtml(BUNDLE_FAQS),
  jsonLd: [faqJsonLd(BUNDLE_FAQS)],
  crumbs: [{ name: 'Home', path: '/' }, { name: 'Café setup bundles', path: BUNDLES_PAGE.path }],
  file: BUNDLES_PAGE.file, changefreq: 'weekly', priority: '0.8',
});

build({
  path: OFFICE_PAGE.path, title: OFFICE_PAGE.title, description: OFFICE_PAGE.description, h1: OFFICE_PAGE.h1,
  bodyHtml:
    '<p>' + escText(OFFICE_PAGE.intro) + '</p>' +
    '<h2>What office setups include</h2><ul>' + OFFICE_POINTS.map((p) => '<li>' + escText(p) + '</li>').join('') + '</ul>' +
    '<p>Lahore Showroom: 189/F, P Block, Model Town Extension, Lahore. Islamabad Showroom: Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Open daily 11:00 AM – 11:00 PM. WhatsApp +92 310 4811011. Commercial machines are Price on Request.</p>' +
    faqHtml(OFFICE_FAQS),
  jsonLd: [
    faqJsonLd(OFFICE_FAQS),
    { '@context': 'https://schema.org', '@type': 'Service', name: OFFICE_PAGE.h1, serviceType: 'Office and corporate commercial coffee machine setup', provider: { '@type': 'Store', name: 'Coffee Machines Hub' }, areaServed: 'Pakistan', telephone: '+923104811011' },
  ],
  crumbs: [{ name: 'Home', path: '/' }, { name: 'Office coffee machines', path: OFFICE_PAGE.path }],
  file: OFFICE_PAGE.file, changefreq: 'weekly', priority: '0.8',
});

// ---------- blogs ----------
const blogJsonLd = (p, path, image) => {
  const url = SITE + path;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description || p.excerpt, image: [image], datePublished: p.isoDate, dateModified: p.dateModified || p.isoDate, inLanguage: 'en-PK', keywords: p.keywords, wordCount: countWords(p.content), author: { '@type': 'Organization', name: p.author, url: SITE }, publisher: { '@id': SITE + '/#store' }, mainEntityOfPage: url },
  ];
  if (p.howTo) {
    const steps = howToSteps(parseBlocks(p.content), p.howTo.section);
    if (!steps.length) throw new Error('No HowTo steps found for ' + p.id + ' under "' + p.howTo.section + '"');
    const anchor = p.howTo.section ? '#' + slugify(p.howTo.section) : '';
    ld.push({ '@context': 'https://schema.org', '@type': 'HowTo', name: p.howTo.name, ...(p.howTo.totalTime ? { totalTime: p.howTo.totalTime } : {}), image, step: steps.map((st, i) => ({ '@type': 'HowToStep', position: i + 1, name: st.name, text: st.text, url: url + anchor })) });
  }
  if (p.faq && p.faq.length) ld.push(faqJsonLd(p.faq));
  return ld;
};

for (const p of DEFAULT_BLOG_POSTS) {
  const path = '/blogs/' + p.id;
  const image = SITE + p.image;
  build({
    path, title: p.seoTitle || p.title, description: p.description || p.excerpt, h1: p.title, type: 'article', image,
    jsonLd: blogJsonLd(p, path, image),
    crumbs: [{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blogs' }, { name: p.title, path }],
    bodyHtml: '<p>Published ' + escText(p.date) + ' · By Coffee Machines Hub</p><p><em>' + escText(p.excerpt) + '</em></p>' + articleHtml(p.content, p.faq) + '<p>Visit a showroom: <a href="/commercial-coffee-machines-lahore">Coffee machines in Lahore</a> · <a href="/commercial-coffee-machines-islamabad">Coffee machines in Islamabad</a></p>',
    file: 'blogs/' + p.id + '.html', lastmod: contentLastmod(p, p.isoDate || SITE_UPDATED), changefreq: 'monthly', priority: '0.7',
  });
}

// ---------- 404 ----------
build({
  path: '/404', title: 'Page Not Found | Coffee Machines Hub',
  description: 'This page could not be found. Browse commercial coffee machines, grinders and service pages at Coffee Machines Hub.',
  h1: 'Page Not Found', noindex: true, sitemap: false,
  bodyHtml: '<p>The page you are looking for might have been moved, deleted, or never existed.</p><p><a href="/">Home</a> · <a href="/shop">Shop</a> · <a href="/services">Services</a></p>',
  crumbs: [{ name: 'Home', path: '/' }, { name: 'Page Not Found', path: '/404' }],
  file: '404.html',
});

// ---------- checks ----------
const vercel = JSON.parse(readFileSync(resolve(process.cwd(), 'vercel.json'), 'utf8'));
const rewrites = vercel.rewrites || [];
if (vercel.cleanUrls) throw new Error('vercel.json must not use cleanUrls');
if (rewrites.some((r) => String(r.source).startsWith('/((') && r.destination === '/index.html')) throw new Error('vercel.json must not rewrite unknown URLs to the homepage');
if (!existsSync(resolve(dist, '404.html'))) throw new Error('dist/404.html is required so unknown URLs return a real 404');
const rewriteMap = new Map(rewrites.map((r) => [r.source, r.destination]));
const seenTitles = new Map();
const seenDescriptions = new Map();
for (const pg of pages) {
  if (pg.path !== '/' && rewriteMap.get(pg.path) !== '/' + pg.file) throw new Error('vercel.json is missing a rewrite ' + pg.path + ' -> /' + pg.file);
  const strictSeo = new Set(['/shop', '/category/commercial-coffee-machines', '/contact', '/blogs/1-group-vs-2-group-vs-3-group-espresso-machine', '/blogs/coffee-machine-repair-servicing-lahore', '/commercial-coffee-machine-prices-pakistan', '/cafe-roi-calculator', '/book-showroom-demo', '/cafe-setup-matcher', '/coffee-machine-service-booking', '/warranty', '/cafe-setup-packages', '/espresso-machine-repair-islamabad', '/commercial-coffee-machines-karachi', '/services']);
  if (strictSeo.has(pg.path) && pg.title.length > 60) throw new Error('Title longer than 60 chars on ' + pg.path + ': ' + pg.title);
  if (strictSeo.has(pg.path) && pg.description.length > 160) throw new Error('Description longer than 160 chars on ' + pg.path);
  if (seenTitles.has(pg.title)) throw new Error('Duplicate title: ' + pg.title + ' (' + pg.path + ', ' + seenTitles.get(pg.title) + ')');
  if (seenDescriptions.has(pg.description)) throw new Error('Duplicate description on ' + pg.path);
  seenTitles.set(pg.title, pg.path);
  seenDescriptions.set(pg.description, pg.path);
  const html = readFileSync(resolve(dist, pg.file), 'utf8');
  if (/Lahore Branch|Islamabad Branch/i.test(html)) throw new Error('Branch label leaked into ' + pg.file);
  if (/water filtration/i.test(html)) throw new Error('Unconfirmed water filtration claim leaked into ' + pg.file);
  if (/0310-4811010|info@coffeemachineshub\.com/.test(html)) throw new Error('Wrong phone or email leaked into ' + pg.file);
  if (/\$[12]/.test(html.slice(0, html.indexOf('</head>')))) throw new Error('Leftover $1/$2 in head of ' + pg.file);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) throw new Error('Expected exactly one <h1> in ' + pg.file);
  if (!html.includes('<link rel="canonical" href="' + SITE + pg.path + '"')) throw new Error('Bad canonical in ' + pg.file);
  const noindexMeta = /<meta name="robots" content="noindex, follow"/.test(html);
  if (pg.noindex && !noindexMeta) throw new Error('Demo page must be noindex: ' + pg.file);
  if (!pg.noindex && /<meta name="robots" content="[^"]*noindex/.test(html)) throw new Error('Indexable page is marked noindex: ' + pg.file);
  if (pg.noindex && /"@type":"(Product|FAQPage)"/.test(html)) throw new Error('Demo page must not carry Product/FAQ JSON-LD: ' + pg.file);
  if (/"@type":"Product"/.test(html) && !/"@type":"FAQPage"/.test(html)) throw new Error('Product page missing FAQ JSON-LD: ' + pg.file);
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  const walkLd = (node, visit) => {
    if (Array.isArray(node)) { node.forEach((item) => walkLd(item, visit)); return; }
    if (!node || typeof node !== 'object') return;
    visit(node);
    Object.values(node).forEach((value) => walkLd(value, visit));
  };
  const offerHasPrice = (offer) => {
    if (!offer || typeof offer !== 'object') return false;
    const spec = offer.priceSpecification;
    const specPrice = spec && typeof spec === 'object' ? (Array.isArray(spec) ? spec[0] && spec[0].price : spec.price) : undefined;
    return [offer.price, offer.lowPrice, specPrice].some((value) => value !== undefined && value !== null && value !== '' && Number(value) > 0);
  };
  for (const match of ldBlocks) {
    let parsed;
    try { parsed = JSON.parse(match[1]); } catch (err) { throw new Error('Invalid JSON-LD in ' + pg.file + ': ' + err.message); }
    walkLd(parsed, (node) => {
      const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
      if (!types.includes('Product')) return;
      const offers = node.offers == null ? [] : (Array.isArray(node.offers) ? node.offers : [node.offers]);
      if (!offers.length && node.review == null && node.aggregateRating == null) {
        throw new Error('Product JSON-LD missing offers/review/aggregateRating: ' + pg.file);
      }
      if (offers.some((offer) => !offerHasPrice(offer))) {
        throw new Error('Product Offer JSON-LD missing price: ' + pg.file);
      }
    });
  }
  if (pg.path.startsWith('/product/') && !pg.noindex && !/"@type":"(Product|ItemPage)"/.test(html)) {
    throw new Error('Indexable product page missing Product or ItemPage JSON-LD: ' + pg.file);
  }
  if (!html.includes('<link rel="icon" href="/favicon.ico"')) throw new Error('Missing favicon.ico link in ' + pg.file);
  if (!html.includes('<link rel="shortcut icon" href="/favicon.ico"')) throw new Error('Missing shortcut icon link in ' + pg.file);
  if (!html.includes('href="/favicon-48x48.png"')) throw new Error('Missing 48x48 favicon link in ' + pg.file);
  if (!html.includes('href="/favicon-96x96.png"')) throw new Error('Missing 96x96 favicon link in ' + pg.file);
  if (!html.includes('href="/favicon-192x192.png"')) throw new Error('Missing 192x192 favicon link in ' + pg.file);
  if (!html.includes('<link rel="apple-touch-icon"')) throw new Error('Missing apple-touch-icon link in ' + pg.file);
  if (!html.includes('href="/site.webmanifest"')) throw new Error('Missing web manifest link in ' + pg.file);
  if (!html.includes('"logo":"https://www.coffeemachineshub.com/icon-512.png"') && !html.includes('"logo":{"@type":"ImageObject","url":"https://www.coffeemachineshub.com/icon-512.png"}')) {
    throw new Error('Missing absolute Organization/Store logo URL in ' + pg.file);
  }
  if (html.includes('/blogs/hi') || />hi</.test(html)) throw new Error('Placeholder blog "hi" leaked into ' + pg.file);
}

const robots = readFileSync(resolve(process.cwd(), 'public/robots.txt'), 'utf8');
for (const blocked of ['/favicon.ico', '/favicon-48x48.png', '/favicon-96x96.png', '/favicon-192x192.png', '/apple-touch-icon.png', '/icon-512.png', '/images/logo.png']) {
  const disallow = new RegExp('Disallow:\\s*' + blocked.replace('.', '\\.') + '\\s*$', 'im');
  if (disallow.test(robots)) throw new Error('robots.txt blocks favicon/logo file ' + blocked);
}
for (const asset of ['favicon.ico', 'favicon-48x48.png', 'favicon-96x96.png', 'favicon-192x192.png', 'apple-touch-icon.png', 'icon-512.png', 'site.webmanifest']) {
  if (!existsSync(resolve(dist, asset))) throw new Error('Missing built favicon/logo asset dist/' + asset);
}

// ---------- sitemap ----------
const sitemapXml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.filter((pg) => pg.sitemap).map((pg) => '  <url>\n    <loc>' + SITE + pg.path + '</loc>\n    <lastmod>' + pg.lastmod + '</lastmod>\n    <changefreq>' + pg.changefreq + '</changefreq>\n    <priority>' + pg.priority + '</priority>\n  </url>\n').join('') +
  '</urlset>\n';
writeFileSync(resolve(dist, 'sitemap.xml'), sitemapXml);
writeFileSync(resolve(process.cwd(), 'public/sitemap.xml'), sitemapXml);
console.log('sitemap.xml:', pages.filter((pg) => pg.sitemap).length, 'URLs');
