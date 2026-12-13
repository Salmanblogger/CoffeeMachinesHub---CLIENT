// Old or keyword-style category URLs that should resolve to a real shop category
// (mirrored by permanent redirects in vercel.json).
export const CATEGORY_ALIASES = {
  'machines': 'commercial-coffee-machines',
  'commercial-espresso-machines': 'commercial-coffee-machines',
  'espresso-machines': 'commercial-coffee-machines',
  'coffee-machines': 'commercial-coffee-machines',
  'coffee-grinders': 'grinders',
  'commercial-coffee-grinders': 'grinders',
  'automatic-coffee-grinders': 'grinders',
  'grinders-1': 'grinders',
  'commercial-blenders': 'blenders',
  'barista-equipment': 'accessories',
  'barista-accessories': 'accessories',
  'pre-owned-coffee-machines': 'pre-owned',
  'used-coffee-machines': 'pre-owned',
  'preowned': 'pre-owned',
};

/** Real category slug for an alias, or null. Case-insensitive. */
export const aliasTarget = (slug) => CATEGORY_ALIASES[String(slug || '').toLowerCase().replace(/\/+$/, '')] || null;
