import type { Product } from '../types';

/**
 * Built-in featured commercial machines. They are merged with the products saved in
 * Supabase (see StoreContext): a saved product with the same id or name replaces the
 * built-in one, so nothing is ever listed twice.
 * Price 0 = quote-based: the site shows "Price on Request" + Get Price, never "Rs. 0".
 */
export const PRE_OWNED_CATEGORY = 'Pre-Owned';
export const PRE_OWNED_CONDITION = 'Pre-Owned – fully inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians';

/** True when a product is listed in the Pre-Owned category (or tagged Pre-Owned). */
export const isPreOwnedProduct = (p: Pick<Product, 'category' | 'tags'>): boolean =>
  (p.category || '').trim().toLowerCase() === PRE_OWNED_CATEGORY.toLowerCase() ||
  !!p.tags?.some(t => t.trim().toLowerCase() === PRE_OWNED_CATEGORY.toLowerCase());

/** Old product URLs that should resolve to a renamed built-in product. */
export const LEGACY_PRODUCT_IDS: Record<string, string> = {
  // Legacy URL alias for the renamed La Marzocco Strada listing.
  'la-marzocco-strada-mp-3-group': 'la-marzocco-strada-ee-3-group',
};

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'sanremo-cafe-racer-3-group',
    title: 'Sanremo Café Racer 3-Group',
    brand: 'Sanremo',
    price: 0,
    priceOnRequest: true,
    image: '/images/products/sanremo-cafe-racer-3-group.jpg',
    category: 'Pre-Owned',
    tags: ['Pre-Owned', 'Commercial', 'Espresso Machine', '3 Group', 'Sanremo', 'Multi-Boiler'],
    isFeatured: true,
    isRecommended: true,
    subtitle: 'Italian 3-group multi-boiler commercial espresso machine for high-volume specialty cafés.',
    description:
      'The Sanremo Café Racer 3-Group is an Italian multi-boiler commercial espresso machine built for high-volume specialty cafés serving 150–400+ cups a day. Each group head has its own PID temperature control and an integrated digital OLED shot display, so every barista pulls consistent shots at the busiest hour. The custom leather and copper-accent Renegade chassis with tubular frame, wooden portafilter handles, programmable volumetric dosing, cool-touch steam wands and precision pre-infusion makes it a statement piece on any café bar. This is a Pre-Owned machine, fully inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians, with free delivery and installation in Lahore and Islamabad.',
    specs: [
      { label: 'Brand / Model', value: 'Sanremo Café Racer' },
      { label: 'Configuration', value: '3-Group (2-Group available on request)' },
      { label: 'Type', value: 'Multi-boiler commercial espresso machine' },
      { label: 'Temperature control', value: 'Independent PID per group head' },
      { label: 'Shot display', value: 'Integrated digital OLED displays' },
      { label: 'Dosing', value: 'Programmable volumetric dosing with precision pre-infusion' },
      { label: 'Steam wands', value: 'Cool-touch steam wands' },
      { label: 'Chassis & finish', value: 'Custom leather and copper-accent Renegade chassis, tubular frame, wooden portafilter handles' },
      { label: 'Electrical', value: '380V three-phase (high-output commercial configuration; confirm exact power spec on quote)' },
      { label: 'Suggested volume', value: '150–400+ cups per day' },
      { label: 'Condition', value: PRE_OWNED_CONDITION },
    ],
    pairings: [
      'Mahlkönig or Fiorenzato automatic commercial coffee grinder',
      'PUQpress automatic tamper',
      'Inline commercial water filtration',
    ],
    features: [
      { title: 'Multi-Boiler PID Control', icon: 'thermometer', content: 'Independent PID temperature control per group head keeps every shot stable, even when all three groups are running at peak hours.' },
      { title: 'Digital OLED Shot Displays', icon: 'cpu', content: 'Integrated OLED displays show shot time and temperature for each group so baristas can dial in and repeat recipes with confidence.' },
      { title: 'Volumetric Dosing & Pre-Infusion', icon: 'settings', content: 'Programmable volumetric dosing and precision pre-infusion give repeatable shots with less training time.' },
      { title: 'Renegade Chassis', icon: 'award', content: 'Custom leather and copper-accent chassis with tubular frame, wooden portafilter handles and cool-touch steam wands.' },
      { title: 'Installation & Support', icon: 'box', content: 'Pre-Owned machine inspected, serviced and calibrated by Coffee Machines Hub technicians, with free delivery and installation in Lahore and Islamabad and ongoing technical support.' },
    ],
  },
  {
    id: 'la-marzocco-strada-ee-3-group',
    title: 'La Marzocco Strada EE 3-Group',
    brand: 'La Marzocco',
    price: 0,
    priceOnRequest: true,
    image: '/images/products/la-marzocco-strada-ee-3-group.jpg',
    category: 'Pre-Owned',
    tags: ['Pre-Owned', 'Commercial', 'Espresso Machine', '3 Group', 'La Marzocco', 'Semi-Automatic'],
    isFeatured: true,
    isRecommended: true,
    subtitle: 'Iconic Italian 3-group semi-automatic commercial espresso machine with electronic paddle (EE) brew control. Pre-Owned.',
    description:
      'The La Marzocco Strada EE 3-Group is an iconic Italian semi-automatic commercial espresso machine with the EE (Electronic) paddle interface: a simple on/off electronic paddle activates each brew, giving the barista tactile, hands-on control. Independent saturated brew boilers per group, a dedicated high-capacity steam boiler and dual PID temperature control give outstanding stability, while exposed group-head pressure gauges let baristas see every shot. This custom white finish has a clear side panel, wooden paddle and portafilter handles and Pro Touch cool-touch steam wands, and its low-profile bar design keeps the barista and customer connected. Condition: Pre-Owned, fully inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians, with free delivery and installation in Lahore and Islamabad.',
    specs: [
      { label: 'Brand / Model', value: 'La Marzocco Strada EE' },
      { label: 'Configuration', value: '3-Group (2-Group available on request)' },
      { label: 'Type', value: 'Semi-automatic commercial espresso machine' },
      { label: 'Brew control', value: 'EE semi-automatic electronic paddle: on/off electronic paddle brew activation for tactile barista control' },
      { label: 'Boilers', value: 'Independent saturated brew boiler per group plus dedicated high-capacity steam boiler' },
      { label: 'Temperature control', value: 'Dual PID' },
      { label: 'Gauges', value: 'Exposed group-head pressure gauges' },
      { label: 'Steam wands', value: 'Pro Touch cool-touch steam wands' },
      { label: 'Finish & design', value: 'Custom white finish, clear side panel, wooden paddle and portafilter handles, low-profile open-bar design' },
      { label: 'Electrical', value: '380V three-phase commercial power (confirm exact spec on quote)' },
      { label: 'Condition', value: PRE_OWNED_CONDITION },
    ],
    pairings: [
      'Mahlkönig E65S / E80S or Fiorenzato F64E automatic commercial grinder',
      'Inline commercial water filtration',
    ],
    features: [
      { title: 'EE Electronic Paddle Control', icon: 'layers', content: 'The semi-automatic EE paddle is a simple on/off electronic brew activation that gives the barista tactile, hands-on control of every shot.' },
      { title: 'Saturated Brew Boilers', icon: 'thermometer', content: 'An independent saturated brew boiler per group, a dedicated steam boiler and dual PID control deliver stable temperature shot after shot.' },
      { title: 'Exposed Pressure Gauges', icon: 'cpu', content: 'Group-head pressure gauges let the barista read every extraction at a glance.' },
      { title: 'Low-Profile Bar Design', icon: 'award', content: 'White finish, clear side panel, wooden handles and Pro Touch cool-touch steam wands for an open barista-customer experience.' },
      { title: 'Installation & Support', icon: 'box', content: 'Pre-Owned machine inspected, serviced and calibrated by Coffee Machines Hub technicians, with free delivery and installation in Lahore and Islamabad and technical support with genuine Italian spare parts.' },
    ],
  },
];

const norm = (s: string) => (s || '').trim().toLowerCase();

/** Saved products first; built-ins are added only when no saved product shares their id or name. */
export const mergeWithDefaultProducts = (saved: Product[]): Product[] => {
  const ids = new Set(saved.map(p => p.id));
  const names = new Set(saved.map(p => norm(p.title)));
  return [...saved, ...DEFAULT_PRODUCTS.filter(p => !ids.has(p.id) && !names.has(norm(p.title)))];
};

export const isQuoteProduct = (p: Pick<Product, 'price' | 'priceOnRequest'>): boolean =>
  !!p.priceOnRequest || !(typeof p.price === 'number' && p.price > 0);
