import type { Product } from '../types';
import { PRE_OWNED_CATEGORY, PRE_OWNED_CONDITION, LEGACY_PRODUCT_IDS, DEFAULT_PRODUCTS } from './productData';
import { isPreOwnedProduct, isQuoteProduct } from './productContent';

/**
 * Built-in featured commercial machines live in productData.js (plain JS so the
 * prerender script can read them too). They are merged with the products saved in
 * Supabase (see StoreContext): a saved product with the same id or name replaces the
 * built-in one, so nothing is ever listed twice.
 */
export { PRE_OWNED_CATEGORY, PRE_OWNED_CONDITION, LEGACY_PRODUCT_IDS, DEFAULT_PRODUCTS, isPreOwnedProduct, isQuoteProduct };


const norm = (s: string) => (s || '').trim().toLowerCase();

const isPlaceholderImage = (src?: string) => !src || src.startsWith('/images/placeholders/');

/**
 * A product saved in Admin replaces the built-in one with the same id or name. Fields
 * the database table has no column for (brand, tags, pairings, quote flag...) are
 * filled from the built-in entry so the page stays complete. The demo flag only
 * survives while the saved product still has the "photo coming soon" placeholder (or
 * no photo): saving a real photo makes it a normal, indexable product.
 */
const enrichSaved = (saved: Product, base: Product): Product => {
  const out: Product = { ...saved };
  const fill = <K extends keyof Product>(key: K) => {
    const v = out[key] as unknown;
    if (v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0)) (out as any)[key] = base[key];
  };
  (['brand', 'tags', 'pairings', 'idealFor', 'faq', 'seoDescription', 'seoTitle', 'pageHeading', 'seoJsonLdDescription', 'overviewHeading', 'featuresHeading', 'faqHeading', 'quoteHeading', 'buyerHeading', 'buyerCopy', 'specs', 'features', 'subtitle', 'description', 'images', 'imageAlts', 'hoverImage', 'finishes', 'included', 'quoteMessage', 'contactEmail'] as (keyof Product)[]).forEach(fill);
  if (base.priceOnRequest && !(typeof out.price === 'number' && out.price > 0)) out.priceOnRequest = true;
  // A saved "photo coming soon" placeholder must not hide a real built-in product photo.
  if (isPlaceholderImage(out.image) && !isPlaceholderImage(base.image)) out.image = base.image;
  if ((!out.images || out.images.length === 0 || out.images.every(isPlaceholderImage)) && base.images && base.images.length) {
    out.images = base.images;
  }
  out.isDemo = !!base.isDemo && isPlaceholderImage(out.image);
  return out;
};

/** Saved products first; built-ins are added only when no saved product shares their id or name. */
export const mergeWithDefaultProducts = (saved: Product[]): Product[] => {
  const byId = new Map(DEFAULT_PRODUCTS.map(p => [p.id, p] as const));
  const byName = new Map(DEFAULT_PRODUCTS.map(p => [norm(p.title), p] as const));
  const ids = new Set(saved.map(p => p.id));
  const names = new Set(saved.map(p => norm(p.title)));
  const merged = saved.map(p => {
    const base = byId.get(p.id) || byName.get(norm(p.title));
    return base ? enrichSaved(p, base) : p;
  });
  return [...merged, ...DEFAULT_PRODUCTS.filter(p => !ids.has(p.id) && !names.has(norm(p.title)))];
};

