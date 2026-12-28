// Photographed barista tools and commercial espresso accessories for
// /category/accessories. Built-in listings merged with Supabase products
// (see StoreContext / defaultProducts). Price 0 + priceOnRequest: the
// storefront shows Price on Request, never a copied list price.
// Specs stay commercial-only and avoid invented warranty or stock claims.

const BRAND = 'Coffee Machines Hub';

const tool = ({
  id,
  title,
  brand = BRAND,
  image,
  tags,
  subtitle,
  description,
  specs,
  idealFor,
  features,
  seoTitle,
  seoDescription,
  imageAlt,
}) => ({
  id,
  title,
  brand,
  price: 0,
  priceOnRequest: true,
  image,
  category: 'Accessories',
  tags: [...new Set(['Commercial', 'Barista Equipment', brand, ...tags])],
  subtitle,
  description:
    description +
    ' Coffee Machines Hub supplies this commercial barista tool for cafés, restaurants, hotels and offices. Price on Request: message us on WhatsApp for a current written quote and availability. Free Delivery & Installation in Lahore and Islamabad.',
  specs: [{ label: 'Brand', value: brand }, ...specs, { label: 'Price', value: 'Price on Request' }],
  idealFor,
  features,
  seoTitle,
  seoDescription,
  imageAlts: [imageAlt],
});

export const BARISTA_TOOLS = [
  tool({
    id: 'puqpress-q2-automatic-tamper',
    title: 'PUQpress Q2 Automatic Tamper',
    brand: 'PUQpress',
    image: '/images/products/puqpress-q2-automatic-tamper.jpg',
    tags: ['Tamper', 'Tampers & Dosing', 'Barista Tools', 'Automatic Tamper'],
    subtitle: 'Compact PUQpress automatic tamper for consistent commercial espresso tamping.',
    description:
      'The PUQpress Q2 Automatic Tamper is a compact automatic tamper for commercial espresso bars. It applies the same tamping pressure on every shot so busy cafés can keep puck prep consistent across shifts.',
    specs: [
      { label: 'Type', value: 'Automatic tamper' },
      { label: 'Fit', value: 'Commercial 58mm portafilters. Confirm basket size on quote' },
      { label: 'Best suited for', value: 'Cafés and hotel bars that want repeatable tamping pressure' },
    ],
    idealFor: [
      'Cafés pulling a high daily shot count',
      'Bars that want the same tamp pressure on every shift',
      'Stations pairing a commercial grinder with a 58mm portafilter',
    ],
    features: [
      { title: 'Repeatable tamping', icon: 'settings', content: 'An automatic tamp keeps pressure consistent from the first shot of the morning to the last ticket of the night.' },
      { title: 'Commercial workflow', icon: 'cpu', content: 'Built for café counters where speed and puck consistency matter more than a manual tamp.' },
    ],
    seoTitle: 'PUQpress Q2 Automatic Tamper | Coffee Machines Hub',
    seoDescription: 'PUQpress Q2 automatic tamper for commercial espresso bars in Pakistan. Price on request from Coffee Machines Hub in Lahore and Islamabad.',
    imageAlt: 'PUQpress Q2 automatic tamper with a commercial portafilter at Coffee Machines Hub, Lahore',
  }),
  tool({
    id: 'puqpress-m2-automatic-tamper',
    title: 'PUQpress M2 Automatic Tamper',
    brand: 'PUQpress',
    image: '/images/products/puqpress-m2-automatic-tamper.jpg',
    tags: ['Tamper', 'Tampers & Dosing', 'Barista Tools', 'Automatic Tamper'],
    subtitle: 'PUQpress M2 automatic tamper for under-grinder commercial espresso stations.',
    description:
      'The PUQpress M2 Automatic Tamper is an automatic tamper designed to sit with a commercial grinder. Baristas dose, tamp and lock in with less wrist strain during peak service.',
    specs: [
      { label: 'Type', value: 'Automatic tamper' },
      { label: 'Fit', value: 'Commercial 58mm portafilters. Confirm grinder and basket size on quote' },
      { label: 'Best suited for', value: 'Busy cafés pairing a commercial grinder with an automatic tamp' },
    ],
    idealFor: [
      'High-volume café bars',
      'Stations that dose straight from a commercial grinder',
      'Teams that want uniform tamping with less manual effort',
    ],
    features: [
      { title: 'Under-grinder workflow', icon: 'settings', content: 'The M2 is built for stations where the portafilter moves from grinder to tamp without breaking pace.' },
      { title: 'Consistent pucks', icon: 'award', content: 'Automatic tamping helps every barista produce a level puck through a long commercial shift.' },
    ],
    seoTitle: 'PUQpress M2 Automatic Tamper | Coffee Machines Hub',
    seoDescription: 'PUQpress M2 automatic tamper for commercial grinders and espresso bars in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'PUQpress M2 automatic tamper for commercial espresso stations at Coffee Machines Hub',
  }),
  tool({
    id: 'puqpress-q1-automatic-tamper',
    title: 'PUQpress Q1 Automatic Tamper',
    brand: 'PUQpress',
    image: '/images/products/puqpress-q1-automatic-tamper.jpg',
    tags: ['Tamper', 'Tampers & Dosing', 'Barista Tools', 'Automatic Tamper'],
    subtitle: 'PUQpress Q1 automatic tamper for compact commercial espresso counters.',
    description:
      'The PUQpress Q1 Automatic Tamper is a compact automatic tamper for commercial espresso bars that need consistent tamping without taking over the counter.',
    specs: [
      { label: 'Type', value: 'Automatic tamper' },
      { label: 'Fit', value: 'Commercial 58mm portafilters. Confirm basket size on quote' },
      { label: 'Best suited for', value: 'Cafés, kiosks and hotel bars with limited counter space' },
    ],
    idealFor: [
      'Compact café counters',
      'Kiosks and hotel bars',
      'Teams adding automatic tamping to an existing espresso station',
    ],
    features: [
      { title: 'Compact footprint', icon: 'box', content: 'The Q1 suits counters where an automatic tamper must fit beside the grinder and espresso machine.' },
      { title: 'Even tamping', icon: 'settings', content: 'Automatic pressure helps keep espresso pucks consistent across baristas and shifts.' },
    ],
    seoTitle: 'PUQpress Q1 Automatic Tamper | Coffee Machines Hub',
    seoDescription: 'PUQpress Q1 automatic tamper for compact commercial espresso bars in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'PUQpress Q1 automatic tamper for compact commercial espresso bars at Coffee Machines Hub',
  }),
  tool({
    id: 'barista-tamper',
    title: 'Calibrated Spring-Loaded Espresso Tamper 58mm',
    image: '/images/products/barista-tamper.jpg',
    tags: ['Tamper', 'Tampers & Dosing', 'Barista Tools'],
    subtitle: 'Calibrated 58mm spring-loaded tamper for commercial espresso portafilters.',
    description:
      'This calibrated spring-loaded espresso tamper is sized for commercial 58mm baskets. The spring collar helps baristas apply the same tamping pressure on every shot during café service.',
    specs: [
      { label: 'Type', value: 'Calibrated spring-loaded espresso tamper' },
      { label: 'Diameter', value: '58mm commercial fit. Confirm basket size on quote' },
      { label: 'Best suited for', value: 'Cafés, restaurants and hotel bars using 58mm commercial portafilters' },
    ],
    idealFor: [
      'Commercial bars using 58mm portafilters',
      'Baristas who want a calibrated tamp on every shot',
      'Cafés standardising puck prep across the team',
    ],
    features: [
      { title: 'Calibrated pressure', icon: 'settings', content: 'The spring-loaded collar helps each barista stop at the same tamping pressure.' },
      { title: '58mm commercial fit', icon: 'award', content: 'Sized for the 58mm baskets used on most Italian commercial espresso machines.' },
    ],
    seoTitle: '58mm Calibrated Espresso Tamper | Coffee Machines Hub',
    seoDescription: 'Calibrated spring-loaded 58mm espresso tamper for commercial cafés in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'Calibrated spring-loaded 58mm espresso tamper for commercial cafés at Coffee Machines Hub',
  }),
  tool({
    id: 'tamping-mat',
    title: 'Commercial Silicone Tamping Mat',
    image: '/images/products/tamping-mat.jpg',
    tags: ['Barista Tools', 'Tamping Mat'],
    subtitle: 'Corner silicone tamping mat that protects portafilters and the café counter.',
    description:
      'This commercial silicone tamping mat gives baristas a stable corner station for seating the portafilter while tamping. It protects both the countertop and the portafilter spouts during busy service.',
    specs: [
      { label: 'Type', value: 'Commercial silicone tamping mat' },
      { label: 'Material', value: 'Food-grade silicone with a raised corner edge' },
      { label: 'Best suited for', value: 'Café, restaurant and hotel espresso counters' },
    ],
    idealFor: [
      'Espresso stations that tamp on the counter',
      'Bars protecting portafilter spouts and worktops',
      'Cafés setting up a dedicated puck-prep corner',
    ],
    features: [
      { title: 'Corner tamping station', icon: 'box', content: 'The raised edge holds the portafilter in place so baristas can tamp without chasing it across the counter.' },
      { title: 'Counter protection', icon: 'shield', content: 'Silicone cushions the portafilter and keeps daily tamping from marking the bar top.' },
    ],
    seoTitle: 'Commercial Silicone Tamping Mat | Coffee Machines Hub',
    seoDescription: 'Commercial silicone tamping mat for café espresso stations in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'Commercial silicone tamping mat for café espresso counters at Coffee Machines Hub',
  }),
  tool({
    id: 'stainless-steel-milk-pitcher',
    title: 'Stainless Steel Milk Pitcher 350ml / 600ml',
    image: '/images/products/stainless-steel-milk-pitcher.jpg',
    tags: ['Barista Tools', 'Milk Pitcher', 'Serveware'],
    subtitle: 'Commercial stainless steel milk frothing pitchers in 350ml and 600ml sizes.',
    description:
      'These stainless steel milk frothing pitchers are built for commercial steam wands. Keep 350ml pitchers for smaller milk drinks and 600ml pitchers for lattes and split pours.',
    specs: [
      { label: 'Type', value: 'Stainless steel milk frothing pitcher' },
      { label: 'Sizes', value: '350ml and 600ml. Confirm the size you need on quote' },
      { label: 'Best suited for', value: 'Café, restaurant and hotel milk-drink service' },
    ],
    idealFor: [
      'Cafés steaming milk throughout the day',
      'Bars that need separate pitchers for small and large drinks',
      'Hotel and restaurant espresso stations',
    ],
    features: [
      { title: 'Two commercial sizes', icon: 'box', content: '350ml pitchers suit cappuccinos and smaller drinks; 600ml pitchers suit lattes and split pours.' },
      { title: 'Latte art spout', icon: 'award', content: 'A pointed spout helps baristas pour clean milk texture during service.' },
    ],
    seoTitle: 'Stainless Steel Milk Pitcher | Coffee Machines Hub',
    seoDescription: 'Stainless steel milk frothing pitchers in 350ml and 600ml for cafés in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'Stainless steel 350ml and 600ml milk frothing pitchers for commercial cafés at Coffee Machines Hub',
  }),
  tool({
    id: 'under-counter-knock-box',
    title: 'Heavy-Duty Under-Counter Knock Box',
    image: '/images/products/under-counter-knock-box.jpg',
    tags: ['Barista Tools', 'Knock Box'],
    subtitle: 'Under-counter knock drawer for commercial espresso stations.',
    description:
      'This heavy-duty under-counter knock box keeps spent pucks off the worktop. The rubber knock bar takes daily portafilter knocks without denting commercial spouts.',
    specs: [
      { label: 'Type', value: 'Under-counter commercial knock box' },
      { label: 'Mounting', value: 'Under-counter drawer. Confirm counter cut-out on quote' },
      { label: 'Best suited for', value: 'Café bars that want a clear worktop during service' },
    ],
    idealFor: [
      'Cafés with limited counter space',
      'Bars that knock pucks throughout a long shift',
      'Stations that want spent pucks stored under the counter',
    ],
    features: [
      { title: 'Clear worktop', icon: 'box', content: 'An under-counter drawer keeps the espresso station tidy during peak service.' },
      { title: 'Replaceable knock bar', icon: 'shield', content: 'The rubber bar absorbs daily portafilter knocks on a commercial counter.' },
    ],
    seoTitle: 'Under-Counter Knock Box | Coffee Machines Hub',
    seoDescription: 'Heavy-duty under-counter knock box for commercial espresso bars in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'Heavy-duty under-counter knock box for commercial espresso bars at Coffee Machines Hub',
  }),
  tool({
    id: 'bench-knock-box',
    title: 'Heavy-Duty Bench Knock Box',
    image: '/images/products/bench-knock-box.jpg',
    tags: ['Barista Tools', 'Knock Box'],
    subtitle: 'Countertop commercial knock box with a rubber knock bar.',
    description:
      'This heavy-duty bench knock box sits on the café counter beside the espresso machine. Baristas can knock spent pucks quickly without leaving the station.',
    specs: [
      { label: 'Type', value: 'Countertop commercial knock box' },
      { label: 'Placement', value: 'Bench or counter beside the espresso machine' },
      { label: 'Best suited for', value: 'Cafés, restaurants and hotel bars' },
    ],
    idealFor: [
      'Espresso stations that need a knock box on the counter',
      'Bars without an under-counter drawer',
      'Cafés adding a second knock box for a second group',
    ],
    features: [
      { title: 'Countertop access', icon: 'box', content: 'A bench knock box keeps puck disposal within arm’s reach of the group heads.' },
      { title: 'Commercial knock bar', icon: 'shield', content: 'The rubber bar is built for repeated portafilter knocks through café service.' },
    ],
    seoTitle: 'Heavy-Duty Bench Knock Box | Coffee Machines Hub',
    seoDescription: 'Heavy-duty bench knock box for commercial espresso counters in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'Heavy-duty bench knock box for commercial espresso counters at Coffee Machines Hub',
  }),
  tool({
    id: 'espresso-machine-cleaning-tablets',
    title: 'Espresso Machine Cleaning Tablets',
    image: '/images/products/espresso-machine-cleaning-tablets.jpg',
    tags: ['Cleaning Supplies'],
    subtitle: 'Cleaning tablets for daily commercial espresso machine backflushing.',
    description:
      'These espresso machine cleaning tablets are used with a blind basket for chemical backflushing on commercial group heads. Keep a tub on the bar so closing cleaning is never skipped.',
    specs: [
      { label: 'Type', value: 'Cleaning tablets for commercial espresso machines' },
      { label: 'Use', value: 'Chemical backflush with a 58mm blind basket' },
      { label: 'Best suited for', value: 'Cafés running daily commercial espresso cleaning' },
    ],
    idealFor: [
      'Cafés backflushing group heads at close',
      'Bars that need a ready supply of espresso detergent',
      'Hotel and restaurant espresso stations',
    ],
    features: [
      { title: 'Daily backflush', icon: 'droplet', content: 'Use with a blind basket to clean commercial group heads at the end of service.' },
      { title: 'Bar staple', icon: 'box', content: 'Keep tablets beside the machine so closing cleaning stays consistent.' },
    ],
    seoTitle: 'Espresso Machine Cleaning Tablets | Coffee Machines Hub',
    seoDescription: 'Cleaning tablets for commercial espresso machine backflushing in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'Espresso machine cleaning tablets for commercial backflushing at Coffee Machines Hub',
  }),
  tool({
    id: 'espresso-machine-descaler',
    title: 'Espresso Machine Descaler',
    image: '/images/products/espresso-machine-descaler.jpg',
    tags: ['Cleaning Supplies'],
    subtitle: 'Descaling solution for commercial espresso machine boilers and water paths.',
    description:
      'This espresso machine descaler is used on commercial equipment when scale builds up in boilers and water paths. Ask us which product suits your machine.',
    specs: [
      { label: 'Type', value: 'Descaling solution for commercial espresso machines' },
      { label: 'Use', value: 'Confirm the correct descaler for your machine on WhatsApp' },
      { label: 'Best suited for', value: 'Cafés maintaining commercial espresso machines' },
    ],
    idealFor: [
      'Cafés following a monthly maintenance schedule',
      'Sites with hard water',
      'Bars protecting boilers, valves and heating elements',
    ],
    features: [
      { title: 'Scale control', icon: 'droplet', content: 'Descaling helps keep commercial boilers and water paths working as intended.' },
      { title: 'Matched advice', icon: 'settings', content: 'We confirm the right descaler for your machine model before you order.' },
    ],
    seoTitle: 'Espresso Machine Descaler | Coffee Machines Hub',
    seoDescription: 'Descaler for commercial espresso machines in Pakistan. Price on request from Coffee Machines Hub in Lahore and Islamabad.',
    imageAlt: 'Descaler for commercial espresso machines at Coffee Machines Hub',
  }),
  tool({
    id: 'espresso-distribution-tool',
    title: 'Espresso Distribution Tool',
    image: '/images/products/espresso-distribution-tool.jpg',
    tags: ['Tampers & Dosing', 'Barista Tools'],
    subtitle: '58mm espresso distribution and leveling tool for commercial portafilters.',
    description:
      'This espresso distribution tool levels grounds in a commercial 58mm basket before tamping. It helps baristas produce a more even puck during busy café service.',
    specs: [
      { label: 'Type', value: 'Espresso distribution and leveling tool' },
      { label: 'Diameter', value: '58mm commercial fit. Confirm basket size on quote' },
      { label: 'Best suited for', value: 'Cafés standardising puck prep on 58mm portafilters' },
    ],
    idealFor: [
      'Commercial bars using 58mm baskets',
      'Baristas who level grounds before tamping',
      'Stations pairing a distribution tool with a calibrated tamper',
    ],
    features: [
      { title: 'Level puck prep', icon: 'settings', content: 'A leveling tool helps spread grounds evenly before the tamp.' },
      { title: '58mm commercial fit', icon: 'award', content: 'Sized for the baskets used on most Italian commercial espresso machines.' },
    ],
    seoTitle: 'Espresso Distribution Tool | Coffee Machines Hub',
    seoDescription: '58mm espresso distribution and leveling tool for commercial cafés in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: '58mm espresso distribution and leveling tool for commercial cafés at Coffee Machines Hub',
  }),
  tool({
    id: 'digital-barista-scale-with-timer',
    title: 'Waterproof Digital Espresso Scale with Timer',
    image: '/images/products/digital-barista-scale-with-timer.jpg',
    tags: ['Barista Tools', 'Scale'],
    subtitle: 'Waterproof digital espresso scale with a built-in shot timer.',
    description:
      'This waterproof digital espresso scale sits under the cup so baristas can check dose and yield with a built-in shot timer. It is sized for commercial espresso stations.',
    specs: [
      { label: 'Type', value: 'Waterproof digital espresso scale with shot timer' },
      { label: 'Use', value: 'Dose and yield checks on a commercial espresso machine' },
      { label: 'Best suited for', value: 'Cafés, restaurants and hotel bars' },
    ],
    idealFor: [
      'Bars that weigh espresso in and out',
      'Cafés training baristas on recipe ratios',
      'Stations that need a timer beside the group head',
    ],
    features: [
      { title: 'Shot timer', icon: 'settings', content: 'The built-in timer lets baristas watch extraction time while the shot runs.' },
      { title: 'Waterproof body', icon: 'droplet', content: 'A waterproof scale is easier to keep clean on a busy espresso counter.' },
    ],
    seoTitle: 'Digital Espresso Scale with Timer | Coffee Machines Hub',
    seoDescription: 'Waterproof digital espresso scale with shot timer for cafés in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'Waterproof digital espresso scale with shot timer for commercial cafés at Coffee Machines Hub',
  }),
  tool({
    id: 'backflush-brush-and-blind-basket-kit',
    title: 'Group Head Brush & 58mm Blind Basket Kit',
    image: '/images/products/backflush-brush-and-blind-basket-kit.jpg',
    tags: ['Cleaning Supplies', 'Barista Tools'],
    subtitle: 'Group head cleaning brush and 58mm blind backflush basket kit.',
    description:
      'This kit pairs a group head cleaning brush with a 58mm blind backflush basket. Cafés use it for daily commercial espresso machine cleaning at close.',
    specs: [
      { label: 'Type', value: 'Group head cleaning brush and blind backflush basket kit' },
      { label: 'Fit', value: '58mm commercial group heads. Confirm basket size on quote' },
      { label: 'Best suited for', value: 'Cafés running daily commercial espresso cleaning' },
    ],
    idealFor: [
      'Cafés backflushing at the end of each shift',
      'Bars that brush group gaskets during service',
      'Hotel and restaurant espresso stations',
    ],
    features: [
      { title: 'Blind basket', icon: 'droplet', content: 'A 58mm blind basket is used with cleaning tablets for chemical backflushing.' },
      { title: 'Group head brush', icon: 'settings', content: 'The brush clears grounds from the group gasket and shower area during closing.' },
    ],
    seoTitle: 'Group Head Brush & Blind Basket Kit | Coffee Machines Hub',
    seoDescription: 'Group head cleaning brush and 58mm blind backflush basket kit for cafés in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'Group head cleaning brush and 58mm blind backflush basket kit at Coffee Machines Hub',
  }),
  tool({
    id: 'wdt-espresso-distribution-needle-tool',
    title: 'WDT Espresso Distribution Needle Tool',
    image: '/images/products/wdt-espresso-distribution-needle-tool.jpg',
    tags: ['Tampers & Dosing', 'Barista Tools', 'WDT'],
    subtitle: 'WDT needle tool for breaking clumps in a commercial espresso basket.',
    description:
      'This WDT espresso distribution needle tool stirs grounds in the portafilter basket to break clumps before tamping. It is a practical puck-prep tool for commercial café stations.',
    specs: [
      { label: 'Type', value: 'WDT espresso distribution needle tool' },
      { label: 'Use', value: 'Stir grounds in a 58mm commercial basket before tamping' },
      { label: 'Best suited for', value: 'Cafés that want more even espresso puck prep' },
    ],
    idealFor: [
      'Commercial bars using 58mm portafilters',
      'Baristas who stir grounds before the tamp',
      'Stations pairing WDT with a dosing funnel and tamper',
    ],
    features: [
      { title: 'Clump breaking', icon: 'settings', content: 'Fine needles stir the dose so clumps are less likely to cause uneven extraction.' },
      { title: 'Café puck prep', icon: 'award', content: 'A WDT tool sits beside the grinder as part of a repeatable commercial workflow.' },
    ],
    seoTitle: 'WDT Espresso Needle Tool | Coffee Machines Hub',
    seoDescription: 'WDT espresso distribution needle tool for commercial cafés in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'WDT espresso distribution needle tool for commercial cafés at Coffee Machines Hub',
  }),
  tool({
    id: 'magnetic-58mm-dosing-funnel',
    title: 'Magnetic 58mm Dosing Funnel',
    image: '/images/products/magnetic-58mm-dosing-funnel.jpg',
    tags: ['Tampers & Dosing', 'Barista Tools', 'Dosing Funnel'],
    subtitle: 'Magnetic 58mm dosing ring that keeps grounds in the portafilter basket.',
    description:
      'This magnetic 58mm dosing funnel sits on a commercial portafilter basket while the grinder doses. It keeps grounds in the basket and helps keep the café counter clean.',
    specs: [
      { label: 'Type', value: 'Magnetic 58mm dosing funnel / ring' },
      { label: 'Diameter', value: '58mm commercial fit. Confirm basket size on quote' },
      { label: 'Best suited for', value: 'Cafés dosing from a commercial grinder into 58mm baskets' },
    ],
    idealFor: [
      'Commercial grinder stations',
      'Bars that want less spill during dosing',
      'Cafés pairing a funnel with WDT and a tamper',
    ],
    features: [
      { title: 'Cleaner dosing', icon: 'box', content: 'The ring holds grounds in the basket while the grinder runs.' },
      { title: 'Magnetic 58mm fit', icon: 'settings', content: 'A magnetic collar stays seated on a commercial 58mm basket during dosing.' },
    ],
    seoTitle: 'Magnetic 58mm Dosing Funnel | Coffee Machines Hub',
    seoDescription: 'Magnetic 58mm dosing funnel for commercial espresso grinders in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'Magnetic 58mm dosing funnel for commercial espresso portafilters at Coffee Machines Hub',
  }),
  tool({
    id: '58mm-stainless-steel-puck-screen',
    title: '58mm Stainless Steel Puck Screen',
    image: '/images/products/58mm-stainless-steel-puck-screen.jpg',
    tags: ['Tampers & Dosing', 'Barista Tools', 'Parts & Spares'],
    subtitle: '58mm stainless steel puck screen for commercial espresso baskets.',
    description:
      'This 58mm stainless steel puck screen sits on top of the tamped puck in a commercial basket. It helps keep the shower screen cleaner and supports a more even water spread.',
    specs: [
      { label: 'Type', value: '58mm stainless steel espresso puck screen' },
      { label: 'Diameter', value: '58mm commercial fit. Confirm basket size on quote' },
      { label: 'Best suited for', value: 'Cafés using 58mm commercial portafilter baskets' },
    ],
    idealFor: [
      'Commercial bars using 58mm baskets',
      'Stations that want a cleaner group shower screen',
      'Cafés adding puck screens to daily puck prep',
    ],
    features: [
      { title: '58mm mesh disc', icon: 'layers', content: 'The stainless screen sits on the puck inside a commercial 58mm basket.' },
      { title: 'Cleaner group head', icon: 'droplet', content: 'A puck screen helps keep grounds off the shower screen during extraction.' },
    ],
    seoTitle: '58mm Stainless Steel Puck Screen | Coffee Machines Hub',
    seoDescription: '58mm stainless steel puck screen for commercial espresso machines in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: '58mm stainless steel puck screen for commercial espresso baskets at Coffee Machines Hub',
  }),
  tool({
    id: '58mm-bottomless-commercial-portafilter',
    title: '58mm Bottomless Commercial Portafilter',
    image: '/images/products/58mm-bottomless-commercial-portafilter.jpg',
    tags: ['Barista Tools', 'Parts & Spares', 'Portafilter'],
    subtitle: '58mm bottomless commercial portafilter for espresso extraction checks.',
    description:
      'This 58mm bottomless commercial portafilter lets baristas watch the espresso extraction from below. Cafés use it for training and for checking puck prep on a commercial machine.',
    specs: [
      { label: 'Type', value: '58mm bottomless commercial portafilter' },
      { label: 'Fit', value: 'Confirm machine brand and group head on WhatsApp' },
      { label: 'Best suited for', value: 'Cafés training baristas and checking espresso extraction' },
    ],
    idealFor: [
      'Barista training on commercial machines',
      'Cafés diagnosing uneven espresso extraction',
      'Stations that keep a naked portafilter for quality checks',
    ],
    features: [
      { title: 'Visible extraction', icon: 'award', content: 'A bottomless portafilter shows the shot as it leaves the basket.' },
      { title: 'Commercial 58mm fit', icon: 'settings', content: 'We confirm the group-head fit for your machine before you order.' },
    ],
    seoTitle: '58mm Bottomless Portafilter | Coffee Machines Hub',
    seoDescription: '58mm bottomless commercial portafilter for espresso bars in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: '58mm bottomless commercial portafilter for espresso extraction checks at Coffee Machines Hub',
  }),
  tool({
    id: 'espresso-dosing-cup-58mm',
    title: 'Espresso Dosing Cup 58mm',
    image: '/images/products/espresso-dosing-cup-58mm.jpg',
    tags: ['Tampers & Dosing', 'Barista Tools'],
    subtitle: '58mm stainless steel dosing cup for commercial espresso grinders.',
    description:
      'This 58mm espresso dosing cup catches grounds from a commercial grinder before they go into the portafilter. It is useful on stations that weigh the dose before filling the basket.',
    specs: [
      { label: 'Type', value: '58mm espresso dosing cup' },
      { label: 'Material', value: 'Stainless steel' },
      { label: 'Best suited for', value: 'Cafés that weigh espresso doses before filling the basket' },
    ],
    idealFor: [
      'Bars that grind into a cup and then transfer',
      'Stations pairing a dosing cup with a digital scale',
      'Cafés training baristas on dose weight',
    ],
    features: [
      { title: 'Grinder dosing', icon: 'box', content: 'The cup catches the dose from a commercial grinder for weighing or transfer.' },
      { title: 'Stainless steel', icon: 'shield', content: 'A steel dosing cup is easy to wipe clean between drinks.' },
    ],
    seoTitle: '58mm Espresso Dosing Cup | Coffee Machines Hub',
    seoDescription: '58mm stainless steel espresso dosing cup for commercial grinders in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: '58mm stainless steel espresso dosing cup for commercial grinders at Coffee Machines Hub',
  }),
  tool({
    id: 'double-spout-espresso-shot-glass',
    title: 'Double-Spout Espresso Shot Glass',
    image: '/images/products/double-spout-espresso-shot-glass.jpg',
    tags: ['Barista Tools', 'Serveware'],
    subtitle: 'Double-spout glass for splitting espresso shots on a commercial bar.',
    description:
      'This double-spout espresso shot glass lets baristas split a double shot into two cups. It is a practical measuring glass for commercial espresso stations and training.',
    specs: [
      { label: 'Type', value: 'Double-spout espresso shot glass' },
      { label: 'Use', value: 'Split a double espresso into two cups' },
      { label: 'Best suited for', value: 'Café, restaurant and hotel espresso bars' },
    ],
    idealFor: [
      'Bars pulling double shots into two cups',
      'Cafés training baristas on espresso yield',
      'Stations that keep a shot glass beside the group head',
    ],
    features: [
      { title: 'Two pouring spouts', icon: 'box', content: 'Dual spouts make it easier to split a double shot evenly.' },
      { title: 'Service and training', icon: 'award', content: 'A shot glass helps baristas check yield during service and training.' },
    ],
    seoTitle: 'Double-Spout Espresso Shot Glass | Coffee Machines Hub',
    seoDescription: 'Double-spout espresso shot glass for commercial café bars in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'Double-spout espresso shot glass for commercial café bars at Coffee Machines Hub',
  }),
  tool({
    id: 'milk-steaming-thermometer',
    title: 'Milk Steaming Thermometer',
    image: '/images/products/milk-steaming-thermometer.jpg',
    tags: ['Barista Tools'],
    subtitle: 'Clip-on milk steaming thermometer for commercial steam wands.',
    description:
      'This milk steaming thermometer clips to a pitcher so baristas can watch milk temperature on a commercial steam wand. It is useful for training and for consistent milk drinks.',
    specs: [
      { label: 'Type', value: 'Milk steaming thermometer with pitcher clip' },
      { label: 'Use', value: 'Monitor milk temperature while steaming' },
      { label: 'Best suited for', value: 'Cafés training baristas on commercial steam wands' },
    ],
    idealFor: [
      'Cafés training new baristas',
      'Bars that want consistent milk temperature',
      'Hotel and restaurant espresso stations',
    ],
    features: [
      { title: 'Pitcher clip', icon: 'thermometer', content: 'The clip holds the probe in the milk while the steam wand runs.' },
      { title: 'Training aid', icon: 'award', content: 'A thermometer helps new baristas learn a repeatable steaming temperature.' },
    ],
    seoTitle: 'Milk Steaming Thermometer | Coffee Machines Hub',
    seoDescription: 'Milk steaming thermometer for commercial café steam wands in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'Milk steaming thermometer with pitcher clip for commercial cafés at Coffee Machines Hub',
  }),
  tool({
    id: 'latte-art-etching-pen',
    title: 'Latte Art Etching Pen',
    image: '/images/products/latte-art-etching-pen.jpg',
    tags: ['Barista Tools'],
    subtitle: 'Stainless steel latte art etching pen for commercial milk drinks.',
    description:
      'This latte art etching pen is a fine stainless steel tool for drawing detail on milk drinks after the pour. Cafés use it for presentation on commercial espresso bars.',
    specs: [
      { label: 'Type', value: 'Latte art etching pen' },
      { label: 'Material', value: 'Stainless steel with a fine tip' },
      { label: 'Best suited for', value: 'Cafés serving latte art on commercial espresso machines' },
    ],
    idealFor: [
      'Cafés finishing milk drinks with latte art detail',
      'Bars that keep an etching pen beside the pitchers',
      'Hotel and restaurant espresso stations',
    ],
    features: [
      { title: 'Fine tip', icon: 'award', content: 'The needle tip is used to draw detail on the milk surface after pouring.' },
      { title: 'Bar tool', icon: 'box', content: 'A slim steel pen sits with the pitchers on a commercial espresso counter.' },
    ],
    seoTitle: 'Latte Art Etching Pen | Coffee Machines Hub',
    seoDescription: 'Latte art etching pen for commercial café milk drinks in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: 'Stainless steel latte art etching pen for commercial cafés at Coffee Machines Hub',
  }),
  tool({
    id: '58mm-commercial-double-filter-basket',
    title: '58mm Commercial Double Filter Basket',
    image: '/images/products/58mm-commercial-double-filter-basket.jpg',
    tags: ['Parts & Spares', 'Barista Tools'],
    subtitle: 'Spare 58mm double filter basket for commercial espresso portafilters.',
    description:
      'This 58mm commercial double filter basket is a spare for café portafilters. Keep at least one spare basket on site so a damaged basket does not stop service.',
    specs: [
      { label: 'Type', value: '58mm commercial double espresso filter basket' },
      { label: 'Fit', value: '58mm commercial portafilters. Confirm basket style on quote' },
      { label: 'Best suited for', value: 'Cafés keeping spare baskets for commercial portafilters' },
    ],
    idealFor: [
      'Cafés that need a spare double basket on the bar',
      'Stations replacing worn 58mm baskets',
      'Hotel and restaurant espresso machines',
    ],
    features: [
      { title: 'Spare on the bar', icon: 'box', content: 'A spare 58mm double basket keeps service moving if a basket is damaged.' },
      { title: 'Commercial fit', icon: 'settings', content: 'We confirm the basket style against your portafilter before you order.' },
    ],
    seoTitle: '58mm Commercial Double Basket | Coffee Machines Hub',
    seoDescription: '58mm commercial double filter basket for espresso portafilters in Pakistan. Price on request from Coffee Machines Hub.',
    imageAlt: '58mm commercial double filter basket for espresso portafilters at Coffee Machines Hub',
  }),
];
