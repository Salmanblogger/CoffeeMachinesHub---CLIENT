// Post-build step: write a static HTML entry per public route so crawlers and
// link previews get the right <title>, description, canonical and Open Graph
// tags (and readable fallback content) without running JavaScript. The React app
// still takes over on load.
//
// Vercel serves /shop from dist/shop.html and /blogs/<slug> from
// dist/blogs/<slug>.html through explicit rewrites in vercel.json. Every other
// path (including posts saved later in Admin > Blog) falls through to the SPA.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { SEO_ROUTES } from '../src/data/seoRoutes.js';
import { DEFAULT_BLOG_POSTS } from '../src/data/defaultBlogs.js';
import { parseBlocks, parseInline, tableOfContents, howToSteps, readTime, countWords, slugify } from '../src/data/blogMarkup.js';

const SITE = 'https://www.coffeemachineshub.com';
const dist = resolve(process.cwd(), 'dist');
const indexPath = resolve(dist, 'index.html');
if (!existsSync(indexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}
const template = readFileSync(indexPath, 'utf8');
const NAV = '<nav><a href="/shop">Shop coffee machines</a> · <a href="/services">Services</a> · <a href="/about">About</a> · <a href="/blogs">Blog</a> · <a href="/contact">Contact</a></nav>';
const ADDRESS = '<p>Lahore Branch: 189/F, P Block, Model Town Extension, Lahore · Islamabad Branch: Street 2, Al Jannat Garden, Lehtrar Road, Islamabad · Open daily 11 AM–11 PM · WhatsApp +923104811011</p>';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const replaceOrFail = (html, pattern, value, label) => {
  if (!pattern.test(html)) throw new Error('Pattern not found in dist/index.html: ' + label);
  return html.replace(pattern, () => value);
};

const inlineHtml = (tokens) =>
  tokens
    .map((t) => {
      if (t.t === 'text') return escText(t.v);
      if (t.t === 'bold') return '<strong>' + inlineHtml(t.children) + '</strong>';
      return '<a href="' + esc(t.href) + '"' + (/^https?:/i.test(t.href) ? ' rel="noopener noreferrer"' : '') + '>' + escText(t.label) + '</a>';
    })
    .join('');
const inline = (text) => inlineHtml(parseInline(text));

// Readable, crawlable HTML for the article body, built from the same parsed
// blocks the React renderer uses (src/data/blogMarkup.js).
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

const MAIN_OPEN = '<main style="max-width:880px;margin:0 auto;padding:120px 24px;font-family:Manrope,sans-serif;color:#F5F0E6">';

const build = ({ path, title, description, h1, bodyHtml, type = 'website', image, jsonLd, file }) => {
  const url = SITE + path;
  let html = template;
  html = replaceOrFail(html, /<title>[^<]*<\/title>/, '<title>' + esc(title) + '</title>', 'title');
  html = replaceOrFail(html, /(<meta name="description" content=")[^"]*(")/, '$1' + esc(description) + '$2', 'description');
  html = replaceOrFail(html, /(<link rel="canonical" href=")[^"]*(")/, '$1' + url + '$2', 'canonical');
  html = replaceOrFail(html, /(<meta property="og:type" content=")[^"]*(")/, '$1' + type + '$2', 'og:type');
  html = replaceOrFail(html, /(<meta property="og:title" content=")[^"]*(")/, '$1' + esc(title) + '$2', 'og:title');
  html = replaceOrFail(html, /(<meta property="og:description" content=")[^"]*(")/, '$1' + esc(description) + '$2', 'og:description');
  html = replaceOrFail(html, /(<meta property="og:url" content=")[^"]*(")/, '$1' + url + '$2', 'og:url');
  html = replaceOrFail(html, /(<meta name="twitter:title" content=")[^"]*(")/, '$1' + esc(title) + '$2', 'twitter:title');
  html = replaceOrFail(html, /(<meta name="twitter:description" content=")[^"]*(")/, '$1' + esc(description) + '$2', 'twitter:description');
  if (image) {
    html = replaceOrFail(html, /(<meta property="og:image" content=")[^"]*(")/, '$1' + image + '$2', 'og:image');
    html = replaceOrFail(html, /(<meta name="twitter:image" content=")[^"]*(")/, '$1' + image + '$2', 'twitter:image');
  }
  if (jsonLd) {
    html = replaceOrFail(html, /<\/head>/, '<script type="application/ld+json" id="route-jsonld">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '<\/script>\n  </head>', 'head end');
  }
  html = replaceOrFail(
    html,
    /<!--seo-fallback:start-->[\s\S]*?<!--seo-fallback:end-->/,
    '<!--seo-fallback:start-->' + MAIN_OPEN + '<h1>' + escText(h1) + '</h1>' + bodyHtml + NAV + ADDRESS + '</main><!--seo-fallback:end-->',
    'seo fallback block'
  );
  const target = resolve(dist, file);
  mkdirSync(resolve(target, '..'), { recursive: true });
  writeFileSync(target, html);
  console.log('route html:', path, '->', 'dist/' + file);
};

for (const [key, r] of Object.entries(SEO_ROUTES)) {
  if (key === 'home') continue; // index.html itself is the home page
  build({ path: r.path, title: r.title, description: r.description, h1: r.h1, bodyHtml: '<p>' + escText(r.intro) + '</p>' + (key === 'blogs' ? '<ul>' + DEFAULT_BLOG_POSTS.map((p) => '<li><a href="/blogs/' + p.id + '">' + escText(p.title) + '</a> – ' + escText(p.excerpt) + '</li>').join('') + '</ul>' : ''), file: r.path.slice(1) + '.html' });
}

const vercel = JSON.parse(readFileSync(resolve(process.cwd(), 'vercel.json'), 'utf8'));
const sources = new Set((vercel.rewrites || []).map((r) => r.source));
const sitemap = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8');

const blogJsonLd = (p, path, image) => {
  const url = SITE + path;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description || p.excerpt, image: [image], datePublished: p.isoDate, dateModified: p.isoDate, inLanguage: 'en-PK', keywords: p.keywords, wordCount: countWords(p.content), author: { '@type': 'Organization', name: p.author, url: SITE }, publisher: { '@type': 'Organization', name: 'Coffee Machines Hub', url: SITE, logo: { '@type': 'ImageObject', url: SITE + '/favicon.svg' } }, mainEntityOfPage: url },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blogs' }, { '@type': 'ListItem', position: 3, name: p.title, item: url }] },
  ];
  if (p.howTo) {
    const steps = howToSteps(parseBlocks(p.content), p.howTo.section);
    if (!steps.length) throw new Error('No HowTo steps found for ' + p.id + ' under "' + p.howTo.section + '"');
    const anchor = p.howTo.section ? '#' + slugify(p.howTo.section) : '';
    ld.push({ '@context': 'https://schema.org', '@type': 'HowTo', name: p.howTo.name, ...(p.howTo.totalTime ? { totalTime: p.howTo.totalTime } : {}), image, step: steps.map((st, i) => ({ '@type': 'HowToStep', position: i + 1, name: st.name, text: st.text, url: url + anchor })) });
  }
  if (p.faq && p.faq.length) {
    ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) });
  }
  return ld;
};

for (const p of DEFAULT_BLOG_POSTS) {
  const path = '/blogs/' + p.id;
  if (!sources.has(path)) throw new Error('vercel.json is missing a rewrite for ' + path + ' -> ' + path + '.html');
  if (!sitemap.includes('<loc>' + SITE + path + '</loc>')) throw new Error('public/sitemap.xml is missing ' + path);
  const image = SITE + p.image;
  build({
    path,
    title: p.seoTitle || p.title,
    description: p.description || p.excerpt,
    h1: p.title,
    type: 'article',
    image,
    jsonLd: blogJsonLd(p, path, image),
    bodyHtml: '<p><em>' + escText(p.excerpt) + '</em></p>' + articleHtml(p.content),
    file: 'blogs/' + p.id + '.html',
  });
}
