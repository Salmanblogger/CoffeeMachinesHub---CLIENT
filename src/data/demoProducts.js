// Demo (placeholder) listings, 15 per category (Pre-Owned: 3 real machines in
// productData.js + 12 demos here). Real commercial models from brands Coffee Machines
// Hub supplies. Specs are deliberately minimal: only the group count, product type or
// burr size, which are stated in the manufacturer's own model naming/data. Everything
// is Price on Request. Each demo has isDemo: true and a neutral "Photo coming soon"
// placeholder, so it is noindex and out of the sitemap until the listing gets a real
// photo (see docs/DEMO-PRODUCTS.md).

const PRE_OWNED = 'Pre-Owned';
const slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const PLACEHOLDERS = {
  Machines: '/images/placeholders/machines.svg',
  Grinders: '/images/placeholders/grinders.svg',
  Blenders: '/images/placeholders/blenders.svg',
  Accessories: '/images/placeholders/accessories.svg',
  'Pre-Owned': '/images/placeholders/pre-owned.svg',
};

const KIND = {
  espresso: { noun: 'commercial espresso machine', type: 'Commercial espresso machine', tag: 'Espresso Machine', sub: 'Commercial Espresso Machines' },
  multi: { noun: 'multi-group commercial espresso machine', type: 'Commercial espresso machine', tag: 'Espresso Machine', sub: 'Multi-Group Machines' },
  auto: { noun: 'super-automatic commercial coffee machine', type: 'Super-automatic commercial coffee machine', tag: 'Super-Automatic', sub: 'Automatic' },
  grinder: { noun: 'commercial coffee grinder', type: 'Commercial coffee grinder', tag: 'Grinder', sub: 'Commercial Grinders' },
  blender: { noun: 'commercial blender', type: 'Commercial blender', tag: 'Blender', sub: 'Commercial Blenders' },
  tamper: { noun: 'automatic tamper', type: 'Automatic tamper', tag: 'Tamper', sub: 'Tampers & Dosing' },
};

const make = ({ title, brand, category, kind, groups, burr, tags = [], sub, noun, specs = [], pre = false }) => {
  const k = KIND[kind] || {};
  const what = noun || k.noun || 'commercial equipment';
  const allSpecs = [{ label: 'Brand', value: brand }];
  if (k.type) allSpecs.push({ label: 'Type', value: k.type });
  if (groups) allSpecs.push({ label: 'Configuration', value: groups + '-Group' });
  if (burr) allSpecs.push({ label: 'Burr size', value: burr });
  allSpecs.push(...specs);
  if (pre) allSpecs.push({ label: 'Condition', value: 'Pre-Owned. Ask for a condition report and photos on WhatsApp' });
  const tagList = [...(pre ? ['Pre-Owned'] : []), 'Commercial', k.tag, groups ? groups + ' Group' : null, brand, ...tags].filter(Boolean);
  const subtitle = pre ? 'Pre-Owned ' + what + ' from ' + brand + '.' : what.charAt(0).toUpperCase() + what.slice(1) + ' from ' + brand + '.';
  return {
    id: slug(title),
    title,
    brand,
    price: 0,
    priceOnRequest: true,
    image: PLACEHOLDERS[category],
    category,
    tags: [...new Set([...tagList, sub || k.sub].filter(Boolean))],
    isDemo: true,
    subtitle,
    description: (pre ? 'The ' + title + ' is a Pre-Owned ' + what + ' listed by Coffee Machines Hub in Lahore. ' : 'The ' + title + ' is a ' + what + ' supplied by Coffee Machines Hub in Lahore. ') +
      'Full details and photos for this listing are being added. Message us on WhatsApp for the price, availability' + (pre ? ', a condition report and photos' : '') + ' or a demo. Free Delivery & Installation in Lahore and Islamabad.',
    specs: allSpecs,
  };
};

const M = (title, brand, groups, kind = 'espresso', extra = {}) => make({ title, brand, category: 'Machines', kind, groups, ...extra });
const G = (title, brand, burr, extra = {}) => make({ title, brand, category: 'Grinders', kind: 'grinder', burr, ...extra });
const B = (title, brand) => make({ title, brand, category: 'Blenders', kind: 'blender' });
const A = (title, brand, noun, sub, extra = {}) => make({ title, brand, category: 'Accessories', kind: null, noun, sub, tags: ['Barista Equipment'], ...extra });
const P = (title, brand, kind, groups, extra = {}) => make({ title, brand, category: PRE_OWNED, kind, groups, pre: true, sub: kind === 'grinder' ? 'Pre-Owned Grinders' : 'Pre-Owned Commercial Espresso Machines', ...extra });

export const DEMO_PRODUCTS = [
  // ----- Machines (15) -----
  M('La Marzocco Linea PB 2-Group', 'La Marzocco', 2),
  M('La Marzocco Linea PB 3-Group', 'La Marzocco', 3, 'multi'),
  M('La Marzocco GB5 2-Group', 'La Marzocco', 2),
  M('Nuova Simonelli Musica 1-Group', 'Nuova Simonelli', 1),
  M('Nuova Simonelli Appia II 3-Group', 'Nuova Simonelli', 3, 'multi'),
  M('Nuova Simonelli Aurelia Wave T3 2-Group', 'Nuova Simonelli', 2),
  M('Victoria Arduino Eagle One 2-Group', 'Victoria Arduino', 2),
  M('Victoria Arduino Eagle One 3-Group', 'Victoria Arduino', 3, 'multi'),
  M('Faema Emblema 3-Group', 'Faema', 3, 'multi'),
  M('Faema E71E 2-Group', 'Faema', 2),
  M('Sanremo Opera 2-Group', 'Sanremo', 2),
  M('Rancilio Classe 9 USB 2-Group', 'Rancilio', 2),
  M('Rancilio Classe 5 USB 3-Group', 'Rancilio', 3, 'multi'),
  M('Franke A600 Super-Automatic', 'Franke', null, 'auto'),
  M('WMF 1500 S+ Super-Automatic', 'WMF', null, 'auto'),

  // ----- Grinders (15) -----
  G('Mahlkönig E65S', 'Mahlkönig', '65 mm flat burrs'),
  G('Mahlkönig E65S GbW', 'Mahlkönig', '65 mm flat burrs', { specs: [{ label: 'Dosing', value: 'Grind-by-weight' }] }),
  G('Mahlkönig E80S GbW', 'Mahlkönig', '80 mm flat burrs', { specs: [{ label: 'Dosing', value: 'Grind-by-weight' }] }),
  G('Mahlkönig E80 Supreme', 'Mahlkönig', '80 mm flat burrs'),
  G('Mahlkönig EK43', 'Mahlkönig', '98 mm flat burrs'),
  G('Mahlkönig Peak', 'Mahlkönig'),
  G('Fiorenzato F64 EVO', 'Fiorenzato', '64 mm flat burrs'),
  G('Fiorenzato F83 E', 'Fiorenzato', '83 mm flat burrs'),
  G('Fiorenzato F4 E Nano', 'Fiorenzato'),
  G('Fiorenzato AllGround Sense', 'Fiorenzato'),
  G('Eureka Atom 75', 'Eureka', '75 mm flat burrs'),
  G('Eureka Olympus 75E', 'Eureka', '75 mm flat burrs'),
  G('Eureka Zenith 65E', 'Eureka'),
  G('Mazzer Super Jolly', 'Mazzer', '64 mm flat burrs'),
  G('Victoria Arduino Mythos One', 'Victoria Arduino'),

  // ----- Blenders (15) -----
  B('Vitamix The Quiet One', 'Vitamix'),
  B('Vitamix Vita-Prep 3', 'Vitamix'),
  B('Vitamix Drink Machine Advance', 'Vitamix'),
  B('Vitamix Drink Machine Two-Speed', 'Vitamix'),
  B('Vitamix XL', 'Vitamix'),
  B('Vitamix Blending Station Advance', 'Vitamix'),
  B('Blendtec Stealth 875', 'Blendtec'),
  B('Blendtec Stealth 885', 'Blendtec'),
  B('Blendtec Connoisseur 825', 'Blendtec'),
  B('Blendtec Connoisseur 625', 'Blendtec'),
  B('Santos Bar Blender 33', 'Santos'),
  B('Santos Expert Brushless Blender 62', 'Santos'),
  B('Waring MX1000XTX Xtreme Blender', 'Waring'),
  B('Waring MX1200XTX Xtreme Blender', 'Waring'),
  B('Hamilton Beach HBH650 Tempest Bar Blender', 'Hamilton Beach'),

  // ----- Accessories (15) -----
  make({ title: 'PUQpress Q2 Automatic Tamper', brand: 'PUQpress', category: 'Accessories', kind: 'tamper', tags: ['Barista Equipment'] }),
  make({ title: 'PUQpress M2 Automatic Tamper', brand: 'PUQpress', category: 'Accessories', kind: 'tamper', tags: ['Barista Equipment'] }),
  make({ title: 'PUQpress Q1 Automatic Tamper', brand: 'PUQpress', category: 'Accessories', kind: 'tamper', tags: ['Barista Equipment'] }),
  A('Barista Tamper', 'Coffee Machines Hub', 'barista tamper', 'Tampers & Dosing'),
  A('Tamping Mat', 'Coffee Machines Hub', 'tamping mat', 'Barista Tools'),
  A('Stainless Steel Milk Pitcher', 'Coffee Machines Hub', 'stainless steel milk pitcher', 'Barista Tools'),
  A('Under-Counter Knock Box', 'Coffee Machines Hub', 'knock box', 'Barista Tools'),
  A('Bench Knock Box', 'Coffee Machines Hub', 'knock box', 'Barista Tools'),
  A('Espresso Machine Water Filter Cartridge', 'Coffee Machines Hub', 'water filter cartridge for commercial espresso machines', 'Parts & Spares'),
  A('Inline Water Filter Housing', 'Coffee Machines Hub', 'inline water filter housing for commercial espresso machines', 'Parts & Spares'),
  A('Espresso Machine Cleaning Tablets', 'Coffee Machines Hub', 'cleaning tablets for commercial espresso machines', 'Cleaning Supplies'),
  A('Espresso Machine Descaler', 'Coffee Machines Hub', 'descaling solution for commercial espresso machines', 'Cleaning Supplies'),
  A('Espresso Distribution Tool', 'Coffee Machines Hub', 'espresso distribution and leveling tool', 'Tampers & Dosing'),
  A('Digital Barista Scale with Timer', 'Coffee Machines Hub', 'digital barista scale with timer', 'Barista Tools'),
  A('Backflush Brush and Blind Basket Kit', 'Coffee Machines Hub', 'backflush cleaning kit', 'Cleaning Supplies'),

  // ----- Pre-Owned demos (12; the 3 real machines live in productData.js) -----
  P('La Marzocco Linea Classic 2-Group', 'La Marzocco', 'espresso', 2),
  P('La Marzocco GB5 3-Group', 'La Marzocco', 'multi', 3),
  P('Nuova Simonelli Appia II 2-Group', 'Nuova Simonelli', 'espresso', 2),
  P('Nuova Simonelli Aurelia II 3-Group', 'Nuova Simonelli', 'multi', 3),
  P('Faema E71E 3-Group', 'Faema', 'multi', 3),
  P('Rancilio Classe 8 USB 2-Group', 'Rancilio', 'espresso', 2),
  P('Sanremo Verona RS 2-Group', 'Sanremo', 'espresso', 2),
  P('Mahlkönig K30 Vario', 'Mahlkönig', 'grinder', null),
  P('Fiorenzato F64 E', 'Fiorenzato', 'grinder', null),
  P('Mazzer Robur', 'Mazzer', 'grinder', null),
  P('Mazzer Major', 'Mazzer', 'grinder', null),
  P('Nuova Simonelli Mythos 2', 'Nuova Simonelli', 'grinder', null),
];
