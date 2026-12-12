// Lightweight per-route SEO helper: title, description, canonical, Open Graph,
// Twitter card, robots and JSON-LD. No dependencies.
import { useEffect } from 'react';

export const SITE_URL = 'https://www.coffeemachineshub.com';
export const SITE_NAME = 'Coffee Machines Hub';
export const DEFAULT_TITLE = 'Coffee Machines Hub | Espresso & Commercial Coffee Machines in Pakistan';
export const DEFAULT_DESCRIPTION =
  'Coffee Machines Hub, Lahore: espresso machines, commercial coffee machines, coffee grinders and barista equipment with installation and technical support across Pakistan.';
export const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&q=80&w=1200';

// Verified public business details (Google listing). Phone is intentionally
// left out of structured data until the owner confirms the correct number.
export const BUSINESS = {
  name: SITE_NAME,
  streetAddress: 'G-22, City Star Shopping Centre, Model Town Link Rd',
  addressLocality: 'Lahore',
  addressRegion: 'Punjab',
  addressCountry: 'PK',
  latitude: 31.463975,
  longitude: 74.315093,
  opens: '11:00',
  closes: '23:00',
};

export type JsonLd = Record<string, unknown> | Record<string, unknown>[];

export interface SeoOptions {
  title?: string;
  description?: string;
  /** Path beginning with "/" (query strings are dropped from the canonical). */
  path?: string;
  image?: string;
  type?: 'website' | 'product' | 'article';
  noindex?: boolean;
  jsonLd?: JsonLd | null;
}

const ROUTE_LD_ID = 'route-jsonld';

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>('meta[' + attr + '="' + key + '"]');
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

const setRouteJsonLd = (data: JsonLd | null | undefined) => {
  const existing = document.getElementById(ROUTE_LD_ID);
  if (!data) {
    existing?.remove();
    return;
  }
  const el = existing || document.createElement('script');
  el.id = ROUTE_LD_ID;
  el.setAttribute('type', 'application/ld+json');
  el.textContent = JSON.stringify(data);
  if (!existing) document.head.appendChild(el);
};

export const truncate = (text: string | undefined, max = 158): string => {
  if (!text) return '';
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? clean.slice(0, max - 1).trimEnd() + '…' : clean;
};

export const absoluteUrl = (pathOrUrl: string): string =>
  /^https?:\/\//i.test(pathOrUrl) ? pathOrUrl : SITE_URL + (pathOrUrl.startsWith('/') ? '' : '/') + pathOrUrl;

export const applySeo = (opts: SeoOptions) => {
  if (typeof document === 'undefined') return;
  const title = opts.title ? (opts.title.includes(SITE_NAME) ? opts.title : opts.title + ' | ' + SITE_NAME) : DEFAULT_TITLE;
  const description = truncate(opts.description || DEFAULT_DESCRIPTION);
  const path = (opts.path || window.location.pathname).split('?')[0].split('#')[0];
  const url = absoluteUrl(path === '' ? '/' : path);
  const image = opts.image || DEFAULT_IMAGE;

  document.title = title;
  setMeta('name', 'description', description);
  setMeta('name', 'robots', opts.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
  setCanonical(url);

  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:type', opts.type === 'article' ? 'article' : opts.type === 'product' ? 'product' : 'website');
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:image', image);
  setMeta('property', 'og:site_name', SITE_NAME);
  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', description);
  setMeta('name', 'twitter:image', image);

  setRouteJsonLd(opts.jsonLd);
};

/** Apply SEO tags for the current route. Re-runs when any option changes. */
export const useSeo = (opts: SeoOptions) => {
  const key = JSON.stringify(opts);
  useEffect(() => {
    applySeo(opts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  useEffect(() => () => setRouteJsonLd(null), []);
};

// ---------- JSON-LD builders ----------

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const faqLd = (faqs: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs
    .filter((f) => f.question && f.answer)
    .map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
});

interface ProductLike {
  id: string;
  title: string;
  description?: string;
  subtitle?: string;
  image?: string;
  images?: string[];
  category?: string;
  price?: number;
  soldOut?: boolean;
}

export const productLd = (p: ProductLike) => {
  const url = absoluteUrl('/product/' + encodeURIComponent(p.id));
  const images = (p.images && p.images.length ? p.images : [p.image]).filter(Boolean);
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.title,
    url,
    image: images,
    description: truncate(p.description || p.subtitle || p.title + ' available at Coffee Machines Hub, Lahore, Pakistan.', 500),
    sku: p.id,
    category: p.category,
    brand: { '@type': 'Brand', name: SITE_NAME },
  };
  // Only publish an Offer when a real price is stored, so we never publish a
  // fake or zero price.
  if (typeof p.price === 'number' && p.price > 0) {
    data.offers = {
      '@type': 'Offer',
      url,
      priceCurrency: 'PKR',
      price: p.price,
      availability: p.soldOut ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: SITE_NAME },
    };
  }
  return data;
};

export const articleLd = (post: { id: string; title: string; excerpt?: string; image?: string; author?: string; date?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: truncate(post.excerpt || post.title, 300),
  image: post.image ? [post.image] : undefined,
  author: { '@type': 'Person', name: post.author || SITE_NAME },
  publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  mainEntityOfPage: absoluteUrl('/blogs/' + encodeURIComponent(post.id)),
});

// ---------- media helpers ----------

/** Old hard-coded Pexels video links now return 404; never request them. */
export const isPlayableVideo = (url?: string | null): url is string =>
  !!url && /^https?:\/\//i.test(url) && !/videos\.pexels\.com/i.test(url);

// ---------- WhatsApp helper ----------

export const toWhatsAppNumber = (phone: string | undefined, fallback = '923104811010'): string => {
  let raw = (phone || '').replace(/[^0-9]/g, '') || fallback;
  if (raw.startsWith('0')) raw = '92' + raw.substring(1);
  else if (!raw.startsWith('92') && raw.length === 10) raw = '92' + raw;
  return raw;
};

export const whatsAppUrl = (phone: string | undefined, message: string): string =>
  'https://wa.me/' + toWhatsAppNumber(phone) + '?text=' + encodeURIComponent(message);
