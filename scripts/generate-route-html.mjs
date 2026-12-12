// Post-build step: write a static HTML entry per public route so crawlers and
// link previews get the right <title>, description, canonical and Open Graph
// tags without running JavaScript. The React app still takes over on load.
// Vercel (cleanUrls) and vite preview serve /shop from dist/shop.html.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const SITE = 'https://www.coffeemachineshub.com';
const dist = resolve(process.cwd(), 'dist');
const indexPath = resolve(dist, 'index.html');
if (!existsSync(indexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}
const template = readFileSync(indexPath, 'utf8');

const routes = [
  {
    path: '/shop',
    title: 'Shop Coffee Machines in Pakistan | Espresso, Commercial & Grinders | Coffee Machines Hub',
    description: 'Shop espresso machines, automatic and commercial coffee machines, coffee grinders and barista accessories in Pakistan. Ask for prices on WhatsApp. Coffee Machines Hub, Lahore.',
    h1: 'Coffee Machines, Grinders & Barista Equipment in Pakistan',
  },
  {
    path: '/services',
    title: 'Coffee Machine Installation, Repair & Barista Training in Lahore | Coffee Machines Hub',
    description: 'Café equipment sourcing, coffee machine installation, servicing and repair, plus barista training in Lahore and across Pakistan from Coffee Machines Hub.',
    h1: 'Coffee Machine Installation, Technical Support & Barista Training',
  },
  {
    path: '/about',
    title: 'About Coffee Machines Hub | Coffee Machine Specialists in Lahore, Pakistan',
    description: 'Coffee Machines Hub is a Lahore coffee machine specialist at City Star Shopping Centre, Model Town Link Road, supplying espresso and commercial coffee machines across Pakistan.',
    h1: 'About Coffee Machines Hub, Lahore',
  },
  {
    path: '/blogs',
    title: 'Coffee Machine Guides & Buying Advice for Pakistan | Coffee Machines Hub Blog',
    description: 'Coffee machine buying guides, espresso machine maintenance tips and café equipment advice for homes and businesses in Pakistan.',
    h1: 'Coffee Machine Guides & Buying Advice',
  },
  {
    path: '/contact',
    title: 'Contact Coffee Machines Hub | Coffee Machine Shop in Model Town Link Rd, Lahore',
    description: 'Visit Coffee Machines Hub at G-22, City Star Shopping Centre, Model Town Link Rd, Lahore (open daily 11 AM–11 PM) or message us on WhatsApp about coffee machines.',
    h1: 'Contact Coffee Machines Hub in Lahore',
  },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const replaceOrFail = (html, pattern, value, label) => {
  if (!pattern.test(html)) throw new Error('Pattern not found in dist/index.html: ' + label);
  return html.replace(pattern, value);
};

for (const r of routes) {
  const url = SITE + r.path;
  let html = template;
  html = replaceOrFail(html, /<title>[^<]*<\/title>/, '<title>' + esc(r.title) + '</title>', 'title');
  html = replaceOrFail(html, /(<meta name="description" content=")[^"]*(")/, '$1' + esc(r.description) + '$2', 'description');
  html = replaceOrFail(html, /(<link rel="canonical" href=")[^"]*(")/, '$1' + url + '$2', 'canonical');
  html = replaceOrFail(html, /(<meta property="og:title" content=")[^"]*(")/, '$1' + esc(r.title) + '$2', 'og:title');
  html = replaceOrFail(html, /(<meta property="og:description" content=")[^"]*(")/, '$1' + esc(r.description) + '$2', 'og:description');
  html = replaceOrFail(html, /(<meta property="og:url" content=")[^"]*(")/, '$1' + url + '$2', 'og:url');
  html = replaceOrFail(html, /(<meta name="twitter:title" content=")[^"]*(")/, '$1' + esc(r.title) + '$2', 'twitter:title');
  html = replaceOrFail(html, /(<meta name="twitter:description" content=")[^"]*(")/, '$1' + esc(r.description) + '$2', 'twitter:description');
  html = replaceOrFail(html, /<h1>[^<]*<\/h1>/, '<h1>' + esc(r.h1) + '</h1>', 'fallback h1');
  const file = resolve(dist, r.path.slice(1) + '.html');
  writeFileSync(file, html);
  console.log('route html:', r.path, '->', 'dist' + r.path + '.html');
}
