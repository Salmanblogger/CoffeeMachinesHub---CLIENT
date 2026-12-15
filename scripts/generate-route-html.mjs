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
import { DEFAULT_BLOG_POSTS } from '../src/data/defaultBlogs.js';
import { DEFAULT_PRODUCTS } from '../src/data/productData.js';
import { SHOP_CATEGORIES, productInCategory, categoryPath, categoryByName } from '../src/data/categories.js';
import {
  productSeoTitle, productSeoDescription, productImageAlt, productGlance, productIdealFor, productIncluded,
  productFaq, whatsAppIntents, productJsonLd, faqJsonLd, breadcrumbJsonLd, productPath, isPreOwnedProduct, isQuoteProduct, isDemoProduct,
} from '../src/data/productContent.js';
import { BRANCH_MAPS } from '../src/data/branchMaps.js';
import { parseBlocks, parseInline, tableOfContents, howToSteps, readTime, countWords, slugify } from '../src/data/blogMarkup.js';

const SITE = 'https://www.coffeemachineshub.com';
// Date of the last site-wide content/markup release (sitemap lastmod for non-blog pages).
const SITE_UPDATED = '2026-12-15';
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
  ' · <a href="/services">Services</a> · <a href="/about">About</a> · <a href="/blogs">Blog</a> · <a href="/contact">Contact</a></nav>';
const ADDRESS = '<p>Lahore Branch: 189/F, P Block, Model Town Extension, Lahore (<a href="' + esc(BRANCH_MAPS[0].mapUrl) + '" target="_blank" rel="noopener noreferrer">map</a>) · Islamabad Branch: Street 2, Al Jannat Garden, Lehtrar Road, Islamabad (<a href="' + esc(BRANCH_MAPS[1].mapUrl) + '" target="_blank" rel="noopener noreferrer">map</a>) · Open daily 11:00 AM – 11:00 PM · WhatsApp +923104811011 · Free Delivery &amp; Installation in Lahore and Islamabad</p>';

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

const articleHtml = (content) => {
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
  return html;
};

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
  const image = row.image || images[0] || p.image;
  return { ...p, title: row.title || row.name || p.title, image, images: images.length ? images : p.images };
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
    '<!--seo-fallback:start-->' + MAIN_OPEN + (crumbs ? crumbsHtml(crumbs) : '') + '<h1>' + escText(h1) + '</h1>' + bodyHtml + NAV + ADDRESS + '</main><!--seo-fallback:end-->',
    'seo fallback block'
  );
  const target = resolve(dist, file);
  mkdirSync(resolve(target, '..'), { recursive: true });
  writeFileSync(target, html);
  pages.push({ path, title, description, lastmod, changefreq, priority, sitemap: sitemap && !noindex, noindex, file });
  console.log('route html:', path, '->', 'dist/' + file);
};

// ---------- home (index.html itself) ----------
pages.push({ path: '/', title: SEO_ROUTES.home.title, description: SEO_ROUTES.home.description, lastmod: SITE_UPDATED, changefreq: 'weekly', priority: '1.0', sitemap: true, file: 'index.html' });

// ---------- static routes ----------
const productLinks = (list) => '<ul>' + list.map((p) => '<li><a href="' + productPath(p) + '">' + escText(p.title) + '</a>' + (isQuoteProduct(p) ? ' – Price on Request' : '') + '</li>').join('') + '</ul>';
const ROUTE_META = { shop: ['daily', '0.9'], services: ['monthly', '0.8'], about: ['monthly', '0.6'], blogs: ['weekly', '0.7'], contact: ['monthly', '0.6'] };
for (const [key, r] of Object.entries(SEO_ROUTES)) {
  if (key === 'home') continue;
  let body = '<p>' + escText(r.intro) + '</p>';
  if (key === 'blogs') body += '<ul>' + DEFAULT_BLOG_POSTS.map((p) => '<li><a href="/blogs/' + p.id + '">' + escText(p.title) + '</a> – ' + escText(p.excerpt) + '</li>').join('') + '</ul>';
  if (key === 'shop') body += '<h2>Shop by category</h2><ul>' + SHOP_CATEGORIES.map((c) => '<li><a href="/category/' + c.slug + '">' + escText(c.name) + '</a> – ' + escText(c.h1) + '</li>').join('') + '</ul><h2>Featured machines</h2>' + productLinks(PRODUCTS.filter((p) => !isDemoProduct(p)));
  if (key === 'about') body += '<h2>What we do</h2><p>We supply, install, train and calibrate, and service commercial coffee equipment. Free Delivery &amp; Installation in Lahore and Islamabad, with technical support and servicing across Pakistan.</p><h2>Who we serve</h2><p>Cafés, restaurants, hotels and offices.</p><h2>Brands we supply</h2><p>La Marzocco, Nuova Simonelli, Victoria Arduino, Faema, Sanremo, Rancilio, Mahlkönig, Fiorenzato and PUQpress.</p><h2>Our branches</h2><p>Lahore Branch: 189/F, P Block, Model Town Extension, Lahore. Islamabad Branch: Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Open daily 11:00 AM – 11:00 PM. WhatsApp +923104811011.</p><p><a href="/shop">Shop equipment</a></p>';
  const [changefreq, priority] = ROUTE_META[key] || ['monthly', '0.6'];
  build({ path: r.path, title: r.title, description: r.description, h1: r.h1, bodyHtml: body, crumbs: [{ name: 'Home', path: '/' }, { name: r.h1.length > 40 ? key[0].toUpperCase() + key.slice(1) : r.h1, path: r.path }], file: r.path.slice(1) + '.html', changefreq, priority });
}

// ---------- categories ----------
for (const c of SHOP_CATEGORIES) {
  const list = PRODUCTS.filter((p) => productInCategory(p, c));
  const path = '/category/' + c.slug;
  const quote = 'https://wa.me/923104811011?text=' + encodeURIComponent('Hello Coffee Machines Hub, I am looking for ' + c.name.toLowerCase() + '. Could you please share what is available and a quote?\n\nRef: category-' + c.slug + ' | Quote');
  let body = '<p>' + escText(c.intro) + '</p>' + (c.guides && c.guides.length ? '<p>Buying guides: ' + c.guides.map((x) => '<a href="' + esc(x.path) + '">' + escText(x.label) + '</a>').join(' · ') + '</p>' : '') + '<p><strong>' + list.length + ' ' + (list.length === 1 ? 'product' : 'products') + '</strong></p>';
  if (list.length) {
    body += '<ul>' + list.map((p) => '<li><a href="' + productPath(p) + '"><img src="' + esc(p.image) + '" alt="' + esc(productImageAlt(p)) + '" width="240" loading="lazy" style="max-width:100%;height:auto"> ' + escText(p.title) + '</a> – ' + escText(p.subtitle || '') + ' Price on Request.</li>').join('') + '</ul>';
  }
  body += '<p><a href="' + esc(quote) + '" rel="noopener noreferrer">Ask for a quote on WhatsApp</a></p>';
  body += '<p>Other categories: ' + SHOP_CATEGORIES.filter((o) => o.slug !== c.slug).map((o) => '<a href="/category/' + o.slug + '">' + escText(o.name) + '</a>').join(' · ') + '</p>';
  const jsonLd = list.length ? [{ '@context': 'https://schema.org', '@type': 'ItemList', name: c.h1, itemListElement: list.filter((p) => !isDemoProduct(p)).map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + productPath(p), name: p.title })) }] : [];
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

// ---------- products ----------
for (const p of PRODUCTS) {
  const demo = isDemoProduct(p);
  const path = productPath(p);
  const catDef = categoryByName(p.category);
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }, ...(p.category ? [{ name: catDef ? catDef.name : p.category, path: categoryPath(p.category) }] : []), { name: p.title, path }];
  const faqs = productFaq(p);
  const images = (p.images && p.images.length ? p.images : [p.image]).filter(Boolean);
  const related = [...PRODUCTS.filter((o) => o.id !== p.id && o.category === p.category), ...PRODUCTS.filter((o) => o.id !== p.id && o.category !== p.category)].slice(0, 3);
  let body = images.map((src, i) => '<img src="' + esc(src) + '" alt="' + esc(productImageAlt(p, i)) + '" width="640" style="max-width:100%;height:auto;border-radius:16px">').join('');
  body += '<p><strong>' + (isQuoteProduct(p) ? 'Price on Request' : 'Ask for the price on WhatsApp') + '</strong>' + (isPreOwnedProduct(p) ? ' · Condition: Pre-Owned' : '') + '</p>';
  if (p.subtitle) body += '<p>' + escText(p.subtitle) + '</p>';
  if (demo) body += '<p>Photos and full details for this listing are being added. Message us on WhatsApp for the price, availability or a demo.</p>';
  body += '<h2>Specs at a glance</h2><dl>' + productGlance(p).map((r) => '<dt>' + escText(r.label) + '</dt><dd>' + escText(r.value) + '</dd>').join('') + '</dl>';
  body += '<h2>Ask us on WhatsApp</h2><ul>' + whatsAppIntents(p).map((i) => '<li><a href="' + esc(i.url) + '" rel="noopener noreferrer" data-intent="' + i.key + '">' + escText(i.label) + '</a></li>').join('') + '</ul>';
  if (p.description) body += '<h2>Overview</h2><p>' + escText(p.description) + '</p>';
  if (p.specs && p.specs.length) body += '<h2>Full specifications</h2><table><tbody>' + p.specs.map((r) => '<tr><th scope="row">' + escText(r.label) + '</th><td>' + escText(r.value) + '</td></tr>').join('') + '</tbody></table>';
  if (p.features && p.features.length) body += '<h2>Key features</h2><ul>' + p.features.map((f) => '<li><strong>' + escText(f.title) + ':</strong> ' + escText(f.content) + '</li>').join('') + '</ul>';
  body += '<h2>Ideal for</h2><ul>' + productIdealFor(p).map((x) => '<li>' + escText(x) + '</li>').join('') + '</ul>';
  if (p.pairings && p.pairings.length) body += '<h2>Recommended grinder pairing</h2><ul>' + p.pairings.map((x) => '<li>' + escText(x) + '</li>').join('') + '</ul><p><a href="/category/grinders">Browse automatic coffee grinders</a></p>';
  body += "<h2>What's included</h2><ul>" + productIncluded(p).map((x) => '<li>' + escText(x) + '</li>').join('') + '</ul>';
  body += '<h2>Questions before you buy</h2>' + faqs.map((f) => '<h3>' + escText(f.question) + '</h3><p>' + escText(f.answer) + '</p>').join('');
  if (related.length) body += '<h2>Related machines</h2>' + productLinks(related);
  build({
    path, title: productSeoTitle(p), description: productSeoDescription(p), h1: p.title, type: 'product', image: p.image,
    // Demo (placeholder) pages: noindex, no Product/FAQ schema, not in the sitemap.
    jsonLd: demo ? [] : [productJsonLd(p), faqJsonLd(faqs)], crumbs, bodyHtml: body, noindex: demo,
    file: 'product/' + p.id + '.html', changefreq: 'weekly', priority: '0.8',
  });
}

// ---------- blogs ----------
const blogJsonLd = (p, path, image) => {
  const url = SITE + path;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description || p.excerpt, image: [image], datePublished: p.isoDate, dateModified: p.isoDate, inLanguage: 'en-PK', keywords: p.keywords, wordCount: countWords(p.content), author: { '@type': 'Organization', name: p.author, url: SITE }, publisher: { '@type': 'Organization', name: 'Coffee Machines Hub', url: SITE, logo: { '@type': 'ImageObject', url: SITE + '/icon-512.png' } }, mainEntityOfPage: url },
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
    bodyHtml: '<p><em>' + escText(p.excerpt) + '</em></p>' + articleHtml(p.content),
    file: 'blogs/' + p.id + '.html', lastmod: p.isoDate || SITE_UPDATED, changefreq: 'monthly', priority: '0.7',
  });
}

// ---------- checks ----------
const vercel = JSON.parse(readFileSync(resolve(process.cwd(), 'vercel.json'), 'utf8'));
const rewrites = vercel.rewrites || [];
if (vercel.cleanUrls) throw new Error('vercel.json must not use cleanUrls');
if (!rewrites.length || !String(rewrites[rewrites.length - 1].source).startsWith('/((') || rewrites[rewrites.length - 1].destination !== '/index.html') throw new Error('vercel.json: the SPA catch-all (excluding /assets and static files) -> /index.html must be the last rewrite');
const rewriteMap = new Map(rewrites.map((r) => [r.source, r.destination]));
const seenTitles = new Map();
const seenDescriptions = new Map();
for (const pg of pages) {
  if (pg.path !== '/' && rewriteMap.get(pg.path) !== '/' + pg.file) throw new Error('vercel.json is missing a rewrite ' + pg.path + ' -> /' + pg.file);
  if (seenTitles.has(pg.title)) throw new Error('Duplicate title: ' + pg.title + ' (' + pg.path + ', ' + seenTitles.get(pg.title) + ')');
  if (seenDescriptions.has(pg.description)) throw new Error('Duplicate description on ' + pg.path);
  seenTitles.set(pg.title, pg.path);
  seenDescriptions.set(pg.description, pg.path);
  const html = readFileSync(resolve(dist, pg.file), 'utf8');
  if (/\$[12]/.test(html.slice(0, html.indexOf('</head>')))) throw new Error('Leftover $1/$2 in head of ' + pg.file);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) throw new Error('Expected exactly one <h1> in ' + pg.file);
  if (!html.includes('<link rel="canonical" href="' + SITE + pg.path + '"')) throw new Error('Bad canonical in ' + pg.file);
  const noindexMeta = /<meta name="robots" content="noindex, follow"/.test(html);
  if (pg.noindex && !noindexMeta) throw new Error('Demo page must be noindex: ' + pg.file);
  if (!pg.noindex && /<meta name="robots" content="[^"]*noindex/.test(html)) throw new Error('Indexable page is marked noindex: ' + pg.file);
  if (pg.noindex && /"@type":"(Product|FAQPage)"/.test(html)) throw new Error('Demo page must not carry Product/FAQ JSON-LD: ' + pg.file);
  if (/"@type":"Product"/.test(html) && !/"@type":"FAQPage"/.test(html)) throw new Error('Product page missing FAQ JSON-LD: ' + pg.file);
}

// ---------- sitemap ----------
const sitemapXml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.filter((pg) => pg.sitemap).map((pg) => '  <url>\n    <loc>' + SITE + pg.path + '</loc>\n    <lastmod>' + pg.lastmod + '</lastmod>\n    <changefreq>' + pg.changefreq + '</changefreq>\n    <priority>' + pg.priority + '</priority>\n  </url>\n').join('') +
  '</urlset>\n';
writeFileSync(resolve(dist, 'sitemap.xml'), sitemapXml);
writeFileSync(resolve(process.cwd(), 'public/sitemap.xml'), sitemapXml);
console.log('sitemap.xml:', pages.filter((pg) => pg.sitemap).length, 'URLs');
