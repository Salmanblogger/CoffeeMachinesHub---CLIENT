import type { Product } from '../types';

/**
 * Supabase "products" table adapters.
 *
 * database.sql creates the table with title / image / tags / "soldOut" columns, but the
 * live table was created from an older layout that uses name and an images array only
 * (no title, image, tags or soldOut columns). These helpers read and write both layouts,
 * so the Admin Product manager works with either, without changing the schema.
 */

/** Read a row from either layout into the Product shape the storefront uses. */
export const fromDbRow = (row: any): Product => {
  const images: string[] = Array.isArray(row.images) ? row.images.filter(Boolean) : [];
  return {
    ...row,
    title: row.title ?? row.name ?? '',
    image: row.image ?? images[0] ?? '',
    images,
    tags: Array.isArray(row.tags) ? row.tags : [],
    soldOut: !!(row.soldOut ?? row.soldout ?? false),
    price: typeof row.price === 'number' ? row.price : Number(row.price) || 0,
  } as Product;
};

const uniq = (list: (string | undefined)[]) => Array.from(new Set(list.filter(Boolean) as string[]));
const isPlaceholder = (src?: string) => !!src && src.startsWith('/images/placeholders/');
/** Main image first; the "photo coming soon" placeholder is dropped once a real photo exists. */
const galleryOf = (p: Product) => {
  const all = uniq([p.image, ...(p.images || [])]);
  const real = all.filter(src => !isPlaceholder(src));
  return real.length ? real : all;
};

/** Payload for the layout in database.sql (title, image, tags, soldOut). */
export const toModernPayload = (p: Product) => ({
  id: p.id,
  title: p.title,
  price: Math.round(p.price || 0),
  category: p.category || '',
  subtitle: p.subtitle || '',
  image: galleryOf(p)[0] || '',
  images: galleryOf(p),
  description: p.description || '',
  specs: p.specs || [],
  features: p.features || [],
  tags: p.tags || [],
  soldOut: !!p.soldOut,
  isFeatured: !!p.isFeatured,
  isRecommended: !!p.isRecommended,
});

/** Payload for the live layout (name + images array, main image first). */
export const toLegacyPayload = (p: Product) => ({
  id: p.id,
  name: p.title,
  price: Math.round(p.price || 0),
  category: p.category || '',
  subtitle: p.subtitle || '',
  images: galleryOf(p),
  description: p.description || '',
  specs: p.specs || [],
  features: p.features || [],
  isFeatured: !!p.isFeatured,
  isRecommended: !!p.isRecommended,
});

/** PostgREST error for a column the table does not have (PGRST204 / 42703). */
export const isMissingColumnError = (err: any): boolean =>
  !!err && (err.code === 'PGRST204' || err.code === '42703' || /could not find the .* column|column .* does not exist/i.test(err.message || ''));
