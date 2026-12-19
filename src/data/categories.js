// Shop categories (Brewkaar-style landing pages at /category/<slug>). Shared by
// the React shop (src/pages/Shop.tsx) and the prerender script
// (scripts/generate-route-html.mjs). Plain JS so Node can import it.
// Keep category names exactly as they are in Admin: Machines, Grinders, Blenders,
// Accessories, Pre-Owned. Commercial equipment only.

const norm = (s) => String(s || '').toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();

export const categorySlug = (name) =>
  String(name || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const SHOP_CATEGORIES = [
  {
    name: 'Machines',
    slug: 'commercial-coffee-machines', // primary URL (was /category/machines, now a 301)
    guides: [{ label: 'Commercial coffee machine price in Pakistan', path: '/blogs/commercial-coffee-machine-price-in-pakistan' }, { label: '1-group vs 2-group vs 3-group machines', path: '/blogs/1-group-vs-2-group-vs-3-group-espresso-machine' }, { label: 'Coffee machine repair & servicing in Lahore', path: '/blogs/coffee-machine-repair-servicing-lahore' }, { label: 'Commercial coffee machine in Islamabad', path: '/blogs/commercial-coffee-machine-islamabad-buying-guide' }, { label: 'Super-automatic vs semi-automatic machines', path: '/blogs/super-automatic-vs-semi-automatic-commercial-espresso-machine' }], // buying guides linked under the category intro
    title: 'Commercial Espresso Machines in Pakistan | Coffee Machines Hub',
    description: 'Italian commercial espresso machines for cafés, restaurants & hotels: La Marzocco, Sanremo, Simonelli. Price on request; free install in Lahore & Islamabad.',
    h1: 'Commercial Espresso Machines',
    intro: 'Commercial coffee machines and espresso machines for cafés, restaurants, hotels and offices, from Italian brands such as La Marzocco, Sanremo, Nuova Simonelli, Victoria Arduino, Faema and Rancilio. Every machine is quoted on request, with Free Delivery & Installation in Lahore and Islamabad.',
    match: ['machines', 'espresso machine', 'commercial espresso machines', 'commercial coffee machine', 'coffee machine', 'multi group machines'],
    chips: [
      { label: '1-Group', match: ['1 group'] },
      { label: '2-Group', match: ['2 group'] },
      { label: '3-Group', match: ['3 group'] },
      { label: 'Super-Automatic', match: ['super automatic'] },
    ],
  },
  {
    name: 'Grinders',
    slug: 'grinders',
    guides: [{ label: 'Commercial coffee grinder price in Pakistan', path: '/blogs/commercial-coffee-grinder-price-in-pakistan' }, { label: 'Burr vs blade grinders', path: '/blogs/burr-grinder-vs-blade-grinder-pakistan' }], // buying guides linked under the category intro
    title: 'Automatic Coffee Grinders in Pakistan | Coffee Machines Hub',
    description: 'Commercial automatic coffee grinders from Mahlkönig and Fiorenzato, plus PUQpress automatic tampers, for cafés in Lahore, Islamabad and across Pakistan.',
    h1: 'Automatic Coffee Grinders',
    intro: 'On-demand commercial grinders from Mahlkönig and Fiorenzato and PUQpress automatic tampers, matched to your espresso machine and daily volume. Tell us your machine and cups per day and we will recommend the right grinder and share a written quote.',
    match: ['grinders', 'grinder', 'automatic coffee grinders', 'commercial grinders', 'tampers & dosing'],
    chips: [
      { label: 'Automatic Coffee Grinders', match: ['automatic coffee grinders', 'automatic grinder'] },
      { label: 'Commercial Grinders', match: ['commercial grinders'] },
      { label: 'Tampers & Dosing', match: ['tampers & dosing', 'tamper'] },
    ],
  },
  {
    name: 'Blenders',
    slug: 'blenders',
    title: 'Commercial Blenders for Cafés in Pakistan | Coffee Machines Hub',
    description: 'Commercial and bar blenders for cafés, juice bars and restaurants in Pakistan. Ask Coffee Machines Hub for models, prices and delivery on WhatsApp.',
    h1: 'Commercial Blenders',
    intro: 'High-performance commercial and bar blenders for frappés, smoothies and iced drinks on a busy café menu. Message us with your menu and volume and we will suggest a model and share a quote.',
    guides: [{ label: 'Commercial blender buying guide for cafés', path: '/blogs/commercial-blender-for-cafe-pakistan' }, { label: 'Coffee shop equipment list for Pakistan', path: '/blogs/coffee-shop-equipment-list-pakistan' }], // buying guides linked under the category intro
    match: ['blenders', 'blender', 'commercial blenders', 'bar blenders', 'high performance'],
    chips: [
      { label: 'Commercial Blenders', match: ['commercial blenders'] },
      { label: 'Bar Blenders', match: ['bar blenders'] },
    ],
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    guides: [{ label: 'Daily cleaning & backflushing', path: '/blogs/espresso-machine-daily-cleaning-backflushing-tutorial' }, { label: 'Water filtration & descaling', path: '/blogs/espresso-machine-water-filtration-descaling-pakistan' }], // buying guides linked under the category intro
    title: 'Barista Equipment & Accessories Pakistan | Coffee Machines Hub',
    description: 'Barista tools, cleaning supplies, parts and spares for commercial espresso machines in Pakistan, from Coffee Machines Hub in Lahore and Islamabad.',
    h1: 'Barista Equipment & Accessories',
    intro: 'Barista tools, machine cleaning supplies, parts and spares that keep a commercial espresso machine running well. Send us your machine model on WhatsApp and we will confirm what fits and what it costs.',
    match: ['accessories', 'accessory', 'barista tools', 'cleaning supplies', 'parts & spares', 'serveware'],
    chips: [
      { label: 'Barista Tools', match: ['barista tools'] },
      { label: 'Cleaning Supplies', match: ['cleaning supplies'] },
      { label: 'Parts & Spares', match: ['parts & spares'] },
    ],
  },
  {
    name: 'Pre-Owned',
    slug: 'pre-owned',
    guides: [{ label: 'Used commercial coffee machine buying checklist', path: '/blogs/used-commercial-coffee-machine-pakistan-buying-checklist' }, { label: 'Commercial coffee machine price in Pakistan', path: '/blogs/commercial-coffee-machine-price-in-pakistan' }], // buying guides linked under the category intro
    title: 'Pre-Owned Commercial Espresso Machines | Coffee Machines Hub',
    description: 'Pre-owned Italian commercial espresso machines, serviced and calibrated by Coffee Machines Hub technicians. Free delivery & installation in Lahore, Islamabad.',
    h1: 'Pre-Owned Commercial Espresso Machines',
    intro: 'Pre-owned Italian commercial espresso machines, inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians before handover. Ask on WhatsApp for a condition report and photos of any machine. Free Delivery & Installation in Lahore and Islamabad.',
    match: ['pre owned', 'pre owned commercial espresso machines'],
    chips: [
      { label: '2-Group', match: ['2 group'] },
      { label: '3-Group', match: ['3 group'] },
      { label: 'Grinders', match: ['grinder'] },
    ],
  },
];

export const categoryBySlug = (slug) => SHOP_CATEGORIES.find((c) => c.slug === String(slug || '').toLowerCase()) || null;

export const categoryByName = (name) => {
  const n = norm(name);
  return SHOP_CATEGORIES.find((c) => norm(c.name) === n || c.slug === categorySlug(name)) || null;
};

/** Crawlable category URL for a category name (falls back to the shop filter for custom Admin categories). */
export const categoryPath = (name) => {
  const known = categoryByName(name);
  return '/category/' + (known ? known.slug : categorySlug(name));
};

/**
 * True when a product belongs to a category. A product whose category field is one of
 * the shop categories belongs to that category only, so a Pre-Owned machine is not also
 * counted under Machines. Tags are only a fallback for products with a custom category
 * (e.g. one created in Admin).
 */
export const productInCategory = (product, category) => {
  if (!product || !category) return false;
  const own = norm(product.category);
  const owner = SHOP_CATEGORIES.find((c) => norm(c.name) === own);
  if (owner) return norm(owner.name) === norm(category.name);
  const names = [category.name, ...(category.match || [])].map(norm);
  if (names.includes(own)) return true;
  return (product.tags || []).some((t) => names.includes(norm(t)));
};

/** True when a product matches a sub-type chip (or an Admin sub-category label). */
export const productMatchesChip = (product, chip) => {
  const wanted = [chip.label, ...(chip.match || [])].map(norm);
  return (product.tags || []).some((t) => wanted.includes(norm(t))) || wanted.includes(norm(product.category));
};
