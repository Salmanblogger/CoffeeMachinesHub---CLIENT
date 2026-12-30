// Built-in featured commercial machines as plain JS, so both the React app (through
// defaultProducts.ts) and the prerender script (scripts/generate-route-html.mjs) can
// import them. They merge with products saved in Supabase (see StoreContext): a
// saved product with the same id or name replaces the built-in one. Photographed
// commercial catalog models live in commercialMachines.js, baristaTools.js,
// preOwnedCatalog.js and commercialGrinders.js and are always merged in, even when the Supabase products
// table is empty or smaller than the local catalog.
// Price 0 = quote-based: the site shows "Price on Request" + Get Price, never "Rs. 0".
// Only facts already confirmed for each machine belong here: no invented warranty,
// service history or prices.

import { DEMO_PRODUCTS } from './demoProducts.js';
import { COMMERCIAL_MACHINES } from './commercialMachines.js';
import { BARISTA_TOOLS } from './baristaTools.js';
import { PRE_OWNED_CATALOG } from './preOwnedCatalog.js';
import { COMMERCIAL_GRINDERS } from './commercialGrinders.js';

export const PRE_OWNED_CATEGORY = 'Pre-Owned';
export const PRE_OWNED_CONDITION = 'Pre-Owned – fully inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians';

/** Old product URLs that should resolve to a renamed built-in product. */
export const LEGACY_PRODUCT_IDS = {
  // Legacy URL alias for the renamed La Marzocco Strada listing.
  'la-marzocco-strada-mp-3-group': 'la-marzocco-strada-ee-3-group',
  // Placeholder Machines listings replaced by photographed commercial models.
  'la-marzocco-linea-pb-2-group': 'la-marzocco-linea-pb-av-2-group',
  'la-marzocco-linea-pb-3-group': 'la-marzocco-linea-pb-av-3-group',
  'victoria-arduino-eagle-one-2-group': 'victoria-arduino-eagle-one-2-group-steelux',
  'victoria-arduino-eagle-one-3-group': 'victoria-arduino-eagle-one-3-group-black',
  'faema-e71e-2-group': 'faema-e71e-2-group-white-and-gold',
};

export const REAL_PRODUCTS = [
  {
    id: 'nuova-simonelli-appia-life',
    title: 'Nuova Simonelli Appia Life',
    brand: 'Nuova Simonelli',
    price: 0,
    priceOnRequest: true,
    image: '/images/products/nuova-simonelli-appia-life-black-front.jpg',
    images: [
      '/images/products/nuova-simonelli-appia-life-black-front.jpg',
      '/images/products/nuova-simonelli-appia-life-black-angled.jpg',
      '/images/products/nuova-simonelli-appia-life-white-angled.jpg',
    ],
    hoverImage: '/images/products/nuova-simonelli-appia-life-white-angled.jpg',
    imageAlts: [
      'Brand new Nuova Simonelli Appia Life in Black, a 2-group Italian commercial coffee machine without display, front view, at Coffee Machines Hub Pakistan',
      'Black Nuova Simonelli Appia Life, brand new espresso machine without display, angled view for cafés in Lahore and Islamabad',
      'White Nuova Simonelli Appia Life, new commercial coffee machine without display, angled view, supplied in Pakistan by Coffee Machines Hub',
    ],
    finishes: [
      {
        name: 'Black',
        swatch: '#1A1A1A',
        images: [
          '/images/products/nuova-simonelli-appia-life-black-front.jpg',
          '/images/products/nuova-simonelli-appia-life-black-angled.jpg',
        ],
      },
      {
        name: 'White',
        swatch: '#F4F1EA',
        images: ['/images/products/nuova-simonelli-appia-life-white-angled.jpg'],
      },
    ],
    category: 'Machines',
    tags: ['Brand New', 'Commercial', 'Espresso Machine', '2 Group', 'Nuova Simonelli', 'Appia Life', 'Without Display', 'Black', 'White', 'Commercial Espresso Machines'],
    isFeatured: true,
    isRecommended: true,
    seoTitle: 'Nuova Simonelli Appia Life Price in Pakistan | Coffee Machines Hub',
    seoDescription: 'Nuova Simonelli Appia Life commercial espresso machine in Black & White. Price on request. Free delivery & installation in Lahore & Islamabad.',
    pageHeading: 'Nuova Simonelli Appia Life – Commercial Espresso Machine (Black & White)',
    seoJsonLdDescription: 'Brand new Nuova Simonelli Appia Life, an Italian commercial coffee machine for cafés in Pakistan. Standard 2-group model without display, available in Black or White. Price on request from Coffee Machines Hub, with free delivery and installation in Lahore and Islamabad.',
    overviewHeading: 'Appia Life price in Pakistan: Price on Request via WhatsApp',
    featuresHeading: 'Black and White finishes, without display',
    faqHeading: 'Appia Life price, delivery and showroom questions',
    quoteHeading: 'Get the Appia Life price on WhatsApp',
    buyerHeading: 'Suitable for cafés and restaurants, with showroom viewing in Lahore and Islamabad',
    buyerCopy: 'This brand new commercial espresso machine suits cafés and restaurants that need a dependable 2-group bar. The Appia Life price in Pakistan is Price on Request: message Coffee Machines Hub on WhatsApp and we will confirm the Black or White finish. Nationwide delivery is available all over Pakistan, with free delivery and installation in Lahore and Islamabad. You can also book a showroom viewing in Lahore or Islamabad before you order.',
    contactEmail: 'coffeemachineshub@gmail.com',
    quoteMessage: 'Hello Coffee Machines Hub, I am inquiring about the Nuova Simonelli Appia Life (Without Display) in Black or White. Please share the current price, availability and delivery details.',
    subtitle: 'Brand new Italian commercial coffee machine for cafés in Pakistan, available in Black and White without a display.',
    description:
      'Coffee Machines Hub supplies the Nuova Simonelli Appia Life for cafés that want a reliable Italian commercial coffee machine in Pakistan. This is the standard 2-group Appia Life without display, available in Black and White. It suits a new coffee machine setup in Lahore or Islamabad, and we also arrange delivery to other cities. Ask us on WhatsApp for the Appia Life price in Pakistan; we confirm the finish, dosing layout and power setup on the quote instead of publishing a fixed list price. The machine uses an 11 litre insulated boiler, Soft Infusion System extraction, two steam wands and a hot-water wand, in a stainless steel body with ABS panels. Official size is 784 × 544 × 500 mm, with a net weight of 54 kg. Nationwide delivery all over Pakistan, with Free Delivery & Installation in Lahore and Islamabad.',
    specs: [
      { label: 'Brand / Model', value: 'Nuova Simonelli Appia Life' },
      { label: 'Version', value: 'Standard Appia Life without display' },
      { label: 'Condition', value: 'Brand New' },
      { label: 'Configuration', value: '2-Group' },
      { label: 'Finish', value: 'Black or White' },
      { label: 'Type', value: 'Commercial espresso machine' },
      { label: 'Dosing', value: 'Semi-automatic or volumetric (confirm the layout on your quote)' },
      { label: 'Boiler capacity', value: '11 L with insulation' },
      { label: 'Extraction', value: 'Soft Infusion System (SIS)' },
      { label: 'Steam and hot water', value: 'Two steam wands and one hot-water wand' },
      { label: 'Body', value: 'Stainless steel with ABS' },
      { label: 'Dimensions (W × D × H)', value: '784 × 544 × 500 mm' },
      { label: 'Weight', value: '54 kg net / 66 kg gross' },
      { label: 'Electrical', value: '3150 W; 220–240 V or 380–415 V (confirm the exact power spec on quote)' },
      { label: 'Delivery', value: 'Nationwide delivery all over Pakistan; Free Delivery & Installation in Lahore and Islamabad' },
    ],
    idealFor: [
      'Cafés that need a brand new commercial coffee machine for daily espresso service in Pakistan',
      'Restaurants and hotels in Lahore or Islamabad looking for a new Italian espresso machine',
      'Buyers who want a Nuova Simonelli Appia Life in Black or White, with the price confirmed on quote',
    ],
    pairings: [
      'Nuova Simonelli, Mahlkönig or Fiorenzato automatic commercial coffee grinder',
      'PUQpress automatic tamper',
    ],
    included: [
      'Brand new Nuova Simonelli Appia Life without display, in the Black or White finish confirmed on your quote',
      'Nationwide delivery all over Pakistan',
      'Free Delivery & Installation in Lahore and Islamabad',
      'On-site pressure and temperature calibration plus barista handover',
      'Ongoing technical support from Coffee Machines Hub',
    ],
    faq: [
      {
        question: 'What is the Appia Life price in Pakistan?',
        answer: 'The Nuova Simonelli Appia Life is Price on Request. Message Coffee Machines Hub on WhatsApp +92 310 4811011 and we will send the current price for the Black or White finish. We do not publish a fixed list price.',
      },
      {
        question: 'Is the Appia Life available in Black and White, and does it have a display?',
        answer: 'Yes, it is available in Black and White. This listing is the standard Appia Life without display. Use the finish selector on this page to view both colours, then tell us which one you want on WhatsApp.',
      },
      {
        question: 'Do you offer nationwide delivery and free installation in Lahore and Islamabad?',
        answer: 'Yes. Coffee Machines Hub delivers nationwide all over Pakistan, with free delivery and installation in Lahore and Islamabad.',
      },
      {
        question: 'Is this commercial espresso machine suitable for a café or restaurant?',
        answer: 'Yes. The 2-group Appia Life is built for café and restaurant service, with an 11 litre boiler, two steam wands and straightforward group controls. Tell us your daily cups and we will confirm the fit on the quote.',
      },
      {
        question: 'Can I view the Appia Life at a showroom in Lahore or Islamabad?',
        answer: 'Yes. Message Coffee Machines Hub on WhatsApp +92 310 4811011 to book a showroom viewing in Lahore (189/F, P Block, Model Town Extension) or Islamabad (Street 2, Al Jannat Garden, Lehtrar Road). Open daily 11:00 AM to 11:00 PM, or email coffeemachineshub@gmail.com.',
      },
    ],
    features: [
      { title: 'Standard Appia Life, Without Display', icon: 'coffee', content: 'This is the brand new standard 2-group Appia Life without display, with clear group controls for daily café service.' },
      { title: 'Black or White Finish', icon: 'award', content: 'Choose Black or White. The gallery on this page shows both finishes so you can match the machine to your bar.' },
      { title: '11 L Boiler and SIS Extraction', icon: 'thermometer', content: 'An 11 litre insulated boiler and Nuova Simonelli Soft Infusion System support consistent espresso through busy service.' },
      { title: 'Semi-Automatic or Volumetric', icon: 'settings', content: 'The standard 2-group Appia Life is available with semi-automatic or volumetric dosing. We confirm the control layout on your quote.' },
      { title: 'Delivery and Installation', icon: 'box', content: 'Nationwide delivery all over Pakistan, with Free Delivery & Installation in Lahore and Islamabad, plus calibration and barista handover.' },
    ],
  },
  {
    id: 'la-spaziale-s2-2-group',
    title: 'La Spaziale S2 2-Group',
    brand: 'La Spaziale',
    price: 0,
    priceOnRequest: true,
    image: '/images/products/la-spaziale-s2-2-group.jpg',
    images: ['/images/products/la-spaziale-s2-2-group.jpg'],
    imageAlts: ['La Spaziale S2 2-Group commercial espresso machine in the Coffee Machines Hub showroom'],
    category: 'Machines',
    tags: ['Commercial', 'Espresso Machine', '2 Group', 'La Spaziale', 'Commercial Espresso Machines'],
    isFeatured: false,
    isRecommended: false,
    seoTitle: 'La Spaziale S2 2-Group | Coffee Machines Hub',
    seoDescription: 'La Spaziale S2 2-Group commercial espresso machine. Price on request. Free delivery & installation in Lahore & Islamabad.',
    subtitle: 'Italian 2-group commercial espresso machine for cafés, restaurants and hotel bars.',
    description:
      'The La Spaziale S2 2-Group is a commercial espresso machine for cafés that need two groups on a stainless commercial bar. The standard 2-group S2 uses a heat-exchanger boiler, two steam wands and a hot-water outlet. Coffee Machines Hub supplies this machine as Price on Request. Message us on WhatsApp for the current quote, availability and a demo. Free Delivery & Installation in Lahore and Islamabad.',
    specs: [
      { label: 'Brand / Model', value: 'La Spaziale S2' },
      { label: 'Configuration', value: '2-Group' },
      { label: 'Type', value: 'Commercial espresso machine' },
      { label: 'Boiler', value: 'Heat exchanger, 10 L on the standard 2-group model' },
      { label: 'Steam and hot water', value: 'Two steam wands and one hot-water outlet' },
      { label: 'Body', value: 'Stainless steel' },
      { label: 'Dimensions (W × D × H)', value: '700 × 530 × 520 mm on the standard 2-group model' },
      { label: 'Price', value: 'Price on Request' },
    ],
    idealFor: [
      'Cafés and restaurants that need a 2-group commercial espresso machine',
      'Bars that steam milk through daily service',
      'Buyers comparing La Spaziale commercial machines',
    ],
    pairings: [
      'On-demand commercial coffee grinder matched to daily volume',
      'PUQpress automatic tamper',
    ],
    features: [
      { title: '2-group commercial layout', icon: 'coffee', content: 'Two group heads let two baristas pull shots during peak café service.' },
      { title: 'Heat-exchanger boiler', icon: 'thermometer', content: 'The standard 2-group S2 uses a 10 litre heat-exchanger boiler for steam and brew water.' },
      { title: 'Steam and hot water', icon: 'settings', content: 'Two steam wands and a hot-water outlet support milk drinks and tea service.' },
      { title: 'Quote, delivery and installation', icon: 'box', content: 'Price on Request. Free Delivery & Installation in Lahore and Islamabad, with technical support across Pakistan.' },
    ],
  },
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
    idealFor: [
      'High-volume specialty cafés serving 150–400+ cups a day',
      'Busy bars where three baristas pull shots at the same time',
      'Cafés that want a statement machine on the counter',
    ],
    pairings: [
      'Mahlkönig or Fiorenzato automatic commercial coffee grinder',
      'PUQpress automatic tamper',
      'Confirm a dedicated water inlet and gravity drain for your site',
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
    idealFor: [
      'Specialty cafés with an open, low-profile bar where baristas face customers',
      'Baristas who want hands-on, tactile paddle control of every shot',
      'Busy cafés that need three groups running at peak hours',
    ],
    pairings: [
      'Mahlkönig E65S / E80S or Fiorenzato F64E automatic commercial grinder',
      'Confirm a dedicated water inlet and gravity drain for your site',
    ],
    features: [
      { title: 'EE Electronic Paddle Control', icon: 'layers', content: 'The semi-automatic EE paddle is a simple on/off electronic brew activation that gives the barista tactile, hands-on control of every shot.' },
      { title: 'Saturated Brew Boilers', icon: 'thermometer', content: 'An independent saturated brew boiler per group, a dedicated steam boiler and dual PID control deliver stable temperature shot after shot.' },
      { title: 'Exposed Pressure Gauges', icon: 'cpu', content: 'Group-head pressure gauges let the barista read every extraction at a glance.' },
      { title: 'Low-Profile Bar Design', icon: 'award', content: 'White finish, clear side panel, wooden handles and Pro Touch cool-touch steam wands for an open barista-customer experience.' },
      { title: 'Installation & Support', icon: 'box', content: 'Pre-Owned machine inspected, serviced and calibrated by Coffee Machines Hub technicians, with free delivery and installation in Lahore and Islamabad and technical support with genuine Italian spare parts.' },
    ],
  },
  {
    id: 'promac-green-plus-2-group',
    title: 'Promac Green Plus 2-Group',
    brand: 'Promac',
    price: 0,
    priceOnRequest: true,
    image: '/images/products/promac-green-plus-2-group.jpg',
    imageAlts: [
      'Pre-owned Promac Green Plus 2-Group commercial espresso machine, studio photo at Coffee Machines Hub Pakistan',
    ],
    category: 'Pre-Owned',
    tags: ['Pre-Owned', 'Commercial', 'Espresso Machine', '2 Group', 'Promac', 'Automatic Volumetric'],
    isFeatured: true,
    isRecommended: true,
    subtitle: 'Italian professional automatic (ME volumetric) 2-group commercial espresso machine in stainless finish. Pre-Owned.',
    description:
      'The Promac Green Plus 2-Group (ME) is an Italian professional automatic volumetric 2-group espresso machine in a stainless finish, a good fit for busy cafés, restaurants and hotels. Its LCD display lets you control the boiler temperature and program on/off/day-off scheduling, and it shows the drink counter, water consumption and technical and scheduled maintenance alerts. Each group has a 6-button programmable volumetric keypad for single and double short and long doses plus continuous/stop. Standard features include a cup warmer, a hot-water mixer for tea, automatic boiler level and a dual-scale gauge showing boiler and pump pressure. Condition: Pre-Owned, fully inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians, with free delivery and installation in Lahore and Islamabad.',
    specs: [
      { label: 'Brand / Model', value: 'Promac Green Plus (ME)' },
      { label: 'Configuration', value: '2-Group' },
      { label: 'Type', value: 'Italian professional automatic (ME volumetric) commercial espresso machine' },
      { label: 'Finish', value: 'Stainless' },
      { label: 'Display', value: 'LCD display: boiler temperature control, on/off/day-off scheduling, drink counter, water consumption, technical and scheduled maintenance alerts' },
      { label: 'Dosing', value: '6-button programmable volumetric keypad per group (single/double short and long doses plus continuous/stop)' },
      { label: 'Boiler capacity', value: '11 L' },
      { label: 'Heating element', value: '4300 W' },
      { label: 'Voltage', value: '220–240 V single-phase or 380–415 V 3N, 50/60 Hz' },
      { label: 'Dimensions (W × D × H)', value: '765 × 530 × 560 mm' },
      { label: 'Weight', value: 'Approx. 73 kg (gross)' },
      { label: 'Standard features', value: 'Cup warmer, hot-water mixer for tea, automatic boiler level, dual-scale boiler/pump pressure gauge' },
      { label: 'Best suited for', value: 'Busy cafés, restaurants and hotels' },
      { label: 'Condition', value: PRE_OWNED_CONDITION },
    ],
    idealFor: [
      'Busy cafés, restaurants and hotels',
      'Teams that want programmed volumetric doses for consistent drinks with less training',
      'Venues that also serve tea (built-in hot-water mixer)',
    ],
    pairings: [
      'Mahlkönig or Fiorenzato automatic commercial coffee grinder',
      'Confirm a dedicated water inlet and gravity drain for your site',
    ],
    features: [
      { title: 'LCD Display & Scheduling', icon: 'cpu', content: 'The LCD display controls boiler temperature, programs on/off/day-off scheduling and shows the drink counter, water consumption and technical and scheduled maintenance alerts.' },
      { title: 'Programmable Volumetric Dosing', icon: 'settings', content: 'A 6-button programmable volumetric keypad on each group gives single and double short and long doses plus continuous/stop for consistent shots through busy service.' },
      { title: '11 L Boiler & Pressure Gauge', icon: 'thermometer', content: 'An 11 L boiler with a 4300 W heating element, automatic boiler level and a dual-scale gauge showing boiler and pump pressure.' },
      { title: 'Cup Warmer & Tea Water', icon: 'award', content: 'Standard cup warmer and hot-water mixer for tea. A good fit for busy cafés, restaurants and hotels.' },
      { title: 'Installation & Support', icon: 'box', content: 'Pre-Owned machine inspected, serviced and calibrated by Coffee Machines Hub technicians, with free delivery and installation in Lahore and Islamabad and technical support with genuine Italian spare parts.' },
    ],
  },
];

// Photographed commercial machines, barista tools, pre-owned catalog and grinders first, then remaining placeholder demo listings (isDemo: true).
export const DEFAULT_PRODUCTS = [...REAL_PRODUCTS, ...COMMERCIAL_MACHINES, ...BARISTA_TOOLS, ...PRE_OWNED_CATALOG, ...COMMERCIAL_GRINDERS, ...DEMO_PRODUCTS];
