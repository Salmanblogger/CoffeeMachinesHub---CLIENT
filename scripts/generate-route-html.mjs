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

const SITE = 'https://www.coffeemachineshub.com';
const dist = resolve(process.cwd(), 'dist');
const indexPath = resolve(dist, 'index.html');
if (!existsSync(indexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}
const template = readFileSync(indexPath, 'utf8');
const NAV = '<nav><a href="/shop">Shop coffee machines</a> · <a href="/services">Services</a> · <a href="/about">About</a> · <a href="/blogs">Blog</a> · <a href="/contact">Contact</a></nav>';
const ADDRESS = '<p>G-22, City Star Shopping Centre, Model Town Link Rd, Lahore, Pakistan · Open daily 11 AM–11 PM · WhatsApp +923104811011</p>';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const replaceOrFail = (html, pattern, value, label) => {
  if (!pattern.test(html)) throw new Error('Pattern not found in dist/index.html: ' + label);
  return html.replace(pattern, () => value);
};

const inline = (text) =>
  escText(text).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => '<a href="' + href.replace(/&amp;/g, '&amp;') + '">' + label + '</a>');

const articleHtml = (content) => {
  let html = '';
  let list = [];
  const flush = () => { if (list.length) { html += '<ul>' + list.map((li) => '<li>' + inline(li) + '</li>').join('') + '</ul>'; list = []; } };
  for (const raw of content.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('- ')) { list.push(line.slice(2)); continue; }
    flush();
    html += line.startsWith('## ') ? '<h2>' + escText(line.slice(3)) + '</h2>' : '<p>' + inline(line) + '</p>';
  }
  flush();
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
  build({ path: r.path, title: r.title, description: r.description, h1: r.h1, bodyHtml: '<p>' + escText(r.intro) + '</p>', file: r.path.slice(1) + '.html' });
}

const vercel = JSON.parse(readFileSync(resolve(process.cwd(), 'vercel.json'), 'utf8'));
const sources = new Set((vercel.rewrites || []).map((r) => r.source));
const sitemap = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8');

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
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description || p.excerpt, image: [image], datePublished: p.isoDate, dateModified: p.isoDate, inLanguage: 'en-PK', author: { '@type': 'Person', name: p.author }, publisher: { '@type': 'Organization', name: 'Coffee Machines Hub', url: SITE }, mainEntityOfPage: SITE + path },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blogs' }, { '@type': 'ListItem', position: 3, name: p.title, item: SITE + path }] },
    ],
    bodyHtml: '<p><em>' + escText(p.excerpt) + '</em></p>' + articleHtml(p.content),
    file: 'blogs/' + p.id + '.html',
  });
}
