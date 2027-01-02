// Product page content shared by the React product page and the prerender script.
// Everything here is derived from the product's own data (specs, tags, pairings)
// plus facts already published on the site. Nothing is invented: no warranty
// terms, service history, ratings or prices. Works for built-in and Supabase products.

export const SITE_URL = 'https://www.coffeemachineshub.com';
export const SITE_NAME = 'Coffee Machines Hub';
export const PHONE = '+923104811011';
export const WHATSAPP_NUMBER = '923104811011';
export const EMAIL = 'coffeemachineshub@gmail.com';
export const OFFER_TEXT = 'Free Delivery & Installation in Lahore and Islamabad';
export const BRANCHES = [
  { name: 'Lahore Showroom', address: '189/F, P Block, Model Town Extension, Lahore' },
  { name: 'Islamabad Showroom', address: 'Street 2, Al Jannat Garden, Lehtrar Road, Islamabad' },
];
export const HOURS_TEXT = 'Open daily 11:00 AM – 11:00 PM';

const norm = (s) => String(s || '').toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();

export const isPreOwnedProduct = (p) =>
  norm(p && p.category) === 'pre owned' || !!(p && p.tags || []).some((t) => norm(t) === 'pre owned');

export const isQuoteProduct = (p) => !!p.priceOnRequest || !(typeof p.price === 'number' && p.price > 0);

/** Placeholder listing: flagged isDemo AND still on the "photo coming soon" image (or none). A real photo makes it a normal, indexable product. */
export const isDemoProduct = (p) => !!(p && p.isDemo) && (!p.image || String(p.image).startsWith('/images/placeholders/'));

// Dark-studio 4:3 catalog photos for the 20 photographed Pre-Owned machines.
// Used so cards and galleries can match the photo edges instead of showing a light frame.
const STUDIO_CATALOG_IMAGES = new Set([
  '/images/products/la-cimbali-m100-2-group.jpg',
  '/images/products/2-group-commercial-espresso-machine-chrome-dual-display.jpg',
  '/images/products/la-cimbali-m34-2-group.jpg',
  '/images/products/promac-green-plus-2-group.jpg',
  '/images/products/rancilio-classe-6-2-group.jpg',
  '/images/products/conti-cc100-2-group.jpg',
  '/images/products/carimali-2-group.jpg',
  '/images/products/cime-co-05-2-group.jpg',
  '/images/products/unic-2-group.jpg',
  '/images/products/la-cimbali-m27-re-2-group.jpg',
  '/images/products/rocket-milano-3-group.jpg',
  '/images/products/casadio-undici-wd-2-group.jpg',
  '/images/products/la-cimbali-m39-dosatron-2-group.jpg',
  '/images/products/nuova-simonelli-appia-2-group.jpg',
  '/images/products/la-spaziale-s5-2-group.jpg',
  '/images/products/iberital-ib7-2-group.jpg',
  '/images/products/cime-co-03-2-group.jpg',
  '/images/products/nuova-simonelli-appia-ii-2-group.jpg',
  '/images/products/elektra-2-group.jpg',
  '/images/products/futurmat-ottima-2-group.jpg',
]);

export const isStudioCatalogImage = (src) => STUDIO_CATALOG_IMAGES.has(String(src || ''));

export const productPath = (p) => '/product/' + encodeURIComponent(p.id);

const isMachine = (p) => (p.tags || []).some((t) => /espresso machine|coffee machine/i.test(t)) || norm(p.category) === 'machines';

const spec = (p, ...keys) => {
  const row = (p.specs || []).find((s) => keys.some((k) => norm(s.label).includes(k)));
  return row ? row.value : '';
};

const clip = (text, max) => {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ') > 40 ? cut.lastIndexOf(' ') : cut.length).replace(/[,;:\s]+$/, '') + '…';
};

export const productSeoTitle = (p) => {
  if (p.seoTitle) return p.seoTitle;
  const pre = isPreOwnedProduct(p) && !/pre-?owned/i.test(p.title) ? 'Pre-Owned ' : '';
  const candidates = [
    pre ? pre + p.title + ' | ' + SITE_NAME : p.title + ' Price in Pakistan | ' + SITE_NAME,
    p.title + ' | ' + SITE_NAME,
  ];
  return candidates.find((t) => t.length <= 70) || candidates[1];
};

export const productSeoDescription = (p) => {
  if (p.seoDescription) return clip(p.seoDescription, 180);
  const pre = isPreOwnedProduct(p) ? 'Pre-Owned ' : '';
  const kind = isMachine(p) ? 'commercial espresso machine' : (p.category ? p.category.toLowerCase() : 'commercial coffee equipment');
  const price = isQuoteProduct(p) ? 'Price on request. ' : '';
  return clip(pre + p.title + ' ' + kind + ' in Pakistan. ' + price + OFFER_TEXT + '.', 160);
};

export const productImageAlt = (p, index = 0) => {
  if (p.imageAlts && p.imageAlts[index]) return p.imageAlts[index];
  if (isDemoProduct(p)) return p.title + ' – photo coming soon (Coffee Machines Hub, Lahore)';
  const pre = isPreOwnedProduct(p) && !/pre-?owned/i.test(p.title) ? 'Pre-owned ' : '';
  const kind = isMachine(p) ? 'commercial espresso machine' : (p.category ? p.category.toLowerCase() : 'commercial coffee equipment');
  return pre + p.title + ' ' + kind + (index > 0 ? ' – view ' + (index + 1) : '') + ' at Coffee Machines Hub, Lahore';
};

const shortValue = (label, value) => {
  if (norm(label) === 'condition') return /brand new/i.test(value) ? 'Brand New' : 'Pre-Owned, serviced by our technicians';
  const v = String(value || '').replace(/\s*\([^)]*\)/g, '').split(/[:;]/)[0].trim();
  return clip(v, 90);
};

/** "Specs at a glance": up to 6 key rows picked from the full specs table. */
export const productGlance = (p) => {
  const priority = ['configuration', 'type', 'brew control', 'boilers', 'temperature control', 'dosing', 'boiler capacity', 'electrical', 'voltage', 'condition'];
  const rows = [];
  for (const key of priority) {
    const row = (p.specs || []).find((s) => norm(s.label).startsWith(key));
    if (row && !rows.includes(row)) rows.push(row);
    if (rows.length >= 5) break;
  }
  if (rows.length < 3) for (const s of p.specs || []) { if (!rows.includes(s) && rows.length < 5) rows.push(s); }
  const cond = (p.specs || []).find((s) => norm(s.label) === 'condition');
  if (cond && !rows.includes(cond)) rows.push(cond);
  const out = rows.map((s) => ({ label: s.label, value: shortValue(s.label, s.value) }));
  if (p.brand && !out.some((r) => /brand/i.test(r.label))) out.unshift({ label: 'Brand', value: p.brand });
  out.push({ label: 'Price', value: isQuoteProduct(p) ? 'Price on Request' : 'Ask on WhatsApp' });
  return out.slice(0, 8);
};

export const productIdealFor = (p) => {
  if (p.idealFor && p.idealFor.length) return p.idealFor;
  const fromSpecs = [spec(p, 'best suited', 'suggested volume')].filter(Boolean);
  return fromSpecs.length ? fromSpecs : ['Cafés, restaurants, hotels and offices'];
};

/** What every order includes (wording already used on the Price tab). */
export const productIncluded = (p) => {
  if (p.included && p.included.length) return p.included;
  const list = [
    OFFER_TEXT + ' (nationwide delivery and technician dispatch available across Pakistan)',
    'Pre-installation electrical, plumbing and counter consultation',
    'On-site pressure and temperature calibration plus barista handover',
  ];
  if (isPreOwnedProduct(p)) {
    list.push('Pre-Owned condition: inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians before handover');
    list.push('Condition report and recent photos on request over WhatsApp');
  }
  list.push('Ongoing technical support with genuine Italian spare parts');
  return list;
};

export const productFaq = (p) => {
  if (p.faq && p.faq.length) return p.faq;
  const pre = isPreOwnedProduct(p);
  const faqs = [];
  faqs.push({
    question: 'What is the price of the ' + p.title + ' in Pakistan?',
    answer: isQuoteProduct(p)
      ? 'The ' + p.title + ' is quoted on request. Prices depend on configuration, finish and the current import exchange rate, so Coffee Machines Hub shares a current written quote on WhatsApp ' + PHONE + ' instead of a fixed list price.'
      : 'Message Coffee Machines Hub on WhatsApp ' + PHONE + ' to confirm the current price and availability of the ' + p.title + '.',
  });
  if (pre) {
    faqs.push({
      question: 'Is the ' + p.title + ' new or pre-owned?',
      answer: 'It is a pre-owned machine. Before handover it is inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians. Ask us on WhatsApp for a condition report and recent photos.',
    });
  }
  faqs.push({
    question: 'Do you deliver and install the ' + p.title + '?',
    answer: 'Yes. Coffee Machines Hub offers ' + OFFER_TEXT + ', with nationwide delivery and technician dispatch available across Pakistan. Installation includes pressure and temperature calibration and a barista handover.',
  });
  const power = spec(p, 'electrical', 'voltage');
  if (power) {
    faqs.push({
      question: 'What power supply does the ' + p.title + ' need?',
      answer: 'Listed electrical specification: ' + power + '. We confirm the exact power, water and space requirements before installation.',
    });
  }
  if (p.pairings && p.pairings.length) {
    faqs.push({
      question: 'Which grinder should I pair with the ' + p.title + '?',
      answer: 'We recommend: ' + p.pairings.join('; ') + '. See our automatic coffee grinders at ' + SITE_URL + '/category/grinders or ask us for a matched setup.',
    });
  }
  faqs.push({
    question: 'Can I see the ' + p.title + ' before buying?',
    answer: 'Yes. Message us on WhatsApp to arrange a viewing or demo at our Lahore Showroom (189/F, P Block, Model Town Extension) or Islamabad Showroom (Street 2, Al Jannat Garden, Lehtrar Road). We are open daily 11:00 AM to 11:00 PM.',
  });
  return faqs;
};

/** Ready-made WhatsApp messages so the team knows what each customer wants. */
export const whatsAppIntents = (p) => {
  const name = p.title;
  const ref = (intent) => '\n\nRef: ' + p.id + ' | ' + intent;
  const intents = [
    { key: 'price', label: 'Price', message: (p.quoteMessage || ('Hello Coffee Machines Hub, I am interested in the ' + name + '. Could you please share the current price and what is included?')) + ref('Price') },
    { key: 'availability', label: 'Availability', message: 'Hello Coffee Machines Hub, is the ' + name + ' available right now? Please let me know the stock status and delivery time to my city.' + ref('Availability') },
    { key: 'installation', label: 'Installation', message: 'Hello Coffee Machines Hub, I would like to know about delivery and installation for the ' + name + '. What should I prepare for power, water and counter space?' + ref('Installation') },
    { key: 'demo', label: 'Demo', message: 'Hello Coffee Machines Hub, I would like to see a demo of the ' + name + '. Could you please suggest a time at your Lahore or Islamabad showroom?' + ref('Demo') },
  ];
  if (isPreOwnedProduct(p)) {
    intents.push({ key: 'condition', label: 'Pre-Owned condition', message: 'Hello Coffee Machines Hub, could you please share a condition report and recent photos of the pre-owned ' + name + '?' + ref('Pre-Owned condition') });
  }
  return intents.map((i) => ({ ...i, url: 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(i.message) }));
};

const abs = (path) => (/^https?:/i.test(path) ? path : SITE_URL + (path.startsWith('/') ? '' : '/') + path);

const productSpecsLd = (p) =>
  p.specs && p.specs.length ? p.specs.map((s) => ({ '@type': 'PropertyValue', name: s.label, value: s.value })) : undefined;

/** Product-page JSON-LD. A published numeric price emits Product + Offer.
 *  Price-on-Request listings emit ItemPage (never an incomplete Product, fake
 *  price, review or rating) so Google Product snippets stay valid. */
export const productJsonLd = (p) => {
  const url = SITE_URL + productPath(p);
  const images = (p.images && p.images.length ? p.images : [p.image]).filter(Boolean).map(abs);
  const description = clip(p.seoJsonLdDescription || p.description || p.subtitle || p.title, 500);
  const brand = { '@type': 'Brand', name: p.brand || SITE_NAME };
  const specs = productSpecsLd(p);

  // Google Product snippets require offers, review or aggregateRating, and any
  // Offer must include a real price. Quote listings have none of those, so they
  // use ItemPage + the page's BreadcrumbList/FAQPage instead of @type Product.
  if (isQuoteProduct(p)) {
    const about = {
      '@type': 'Thing',
      name: p.title,
      url,
      image: images,
      description,
      identifier: p.id,
      brand,
    };
    if (p.category) about.category = p.category;
    if (specs) about.additionalProperty = specs;
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemPage',
      name: p.title,
      url,
      description,
      image: images,
      inLanguage: 'en-PK',
      about,
    };
  }

  const data = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.title,
    url,
    image: images,
    description,
    sku: p.id,
    category: p.category,
    brand,
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'PKR',
      price: p.price,
      availability: p.soldOut ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
      itemCondition: isPreOwnedProduct(p) ? 'https://schema.org/UsedCondition' : 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: SITE_NAME },
    },
  };
  if (specs) data.additionalProperty = specs;
  return data;
};

export const faqJsonLd = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
});

export const breadcrumbJsonLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
});

/**
 * Feature cards for the product page and the prerendered HTML.
 *
 * Some catalog entries were imported with a "title" that is just the first few words
 * of the feature text (e.g. "The E98 UP is an"), or a label that the text itself
 * repeats ("Dual boilers" / "Dual boilers: Separate boilers..."). This cleans those
 * up for display only; the stored product data is not changed.
 *  - A label that the text repeats before a colon is kept as the heading, and the
 *    repeated label is removed from the text.
 *  - A cut-off fragment is dropped as a heading, unless another card already shows
 *    the same text under a proper heading, in which case the duplicate card is removed.
 */
const featureKey = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase().replace(/[\s.:;,…]+$/g, '').replace(/…$/g, '').trim();

const titleRepeatsContent = (f) => {
  const t = featureKey(f && f.title);
  const c = featureKey(f && f.content);
  if (!t || !c || !c.startsWith(t)) return false;
  const next = c.charAt(t.length);
  return next === '' || /[\s:.,;!?|(\-–—]/.test(next);
};

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const productFeatures = (p) => {
  const list = (p && Array.isArray(p.features) ? p.features : []).filter(Boolean);
  const clean = list.filter((f) => !titleRepeatsContent(f));
  const out = [];
  for (const f of list) {
    if (!titleRepeatsContent(f)) { out.push(f); continue; }
    const content = String(f.content || '').replace(/\s+/g, ' ').trim();
    const title = String(f.title || '').replace(/\s+/g, ' ').trim();
    // Same text already shown on this page under a proper heading: drop the duplicate card.
    const dup = clean.some((g) => {
      const a = featureKey(g.content);
      const b = featureKey(content);
      return a && b && (a === b || a.startsWith(b) || b.startsWith(a));
    });
    if (dup) continue;
    // The title is a real label that the text repeats before a colon: keep it, show the rest.
    const label = title.replace(/[\s:]+$/g, '');
    const m = label ? content.match(new RegExp('^' + escapeRe(label) + '\\s*:\\s*(.+)$', 'i')) : null;
    if (m && m[1].trim()) {
      // "Conti MC Ultima MC Ultima :" repeats the model name; show it once.
      // Drop a trailing phrase that immediately repeats the phrase before it.
      const words = label.split(' ');
      let dedup = label;
      for (let k = Math.floor(words.length / 2); k >= 1; k--) {
        const a = words.slice(words.length - 2 * k, words.length - k).join(' ').toLowerCase();
        const b = words.slice(words.length - k).join(' ').toLowerCase();
        if (a === b) { dedup = words.slice(0, words.length - k).join(' '); break; }
      }
      out.push({ ...f, title: dedup, content: m[1].trim() });
      continue;
    }
    // Otherwise the title is a cut-off fragment of the text: show the text without a heading.
    out.push({ ...f, title: '' });
  }
  return out;
};
