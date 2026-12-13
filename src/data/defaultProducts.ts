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

/** Saved products first; built-ins are added only when no saved product shares their id or name. */
export const mergeWithDefaultProducts = (saved: Product[]): Product[] => {
  const ids = new Set(saved.map(p => p.id));
  const names = new Set(saved.map(p => norm(p.title)));
  return [...saved, ...DEFAULT_PRODUCTS.filter(p => !ids.has(p.id) && !names.has(norm(p.title)))];
};

