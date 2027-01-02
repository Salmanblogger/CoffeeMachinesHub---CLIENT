// Buyer-facing commercial equipment guides. Shared by React pages and
// scripts/generate-route-html.mjs so crawlers see the same tables.
// Commercial equipment only. Machine prices stay Price on Request.
// Verified grinder starting prices: manual from Rs 80,000, automatic from Rs 180,000.

export const GUIDE_PHONE = '+92 310 4811011';
export const GUIDE_WHATSAPP = '923104811011';

export const MACHINE_SIZING_GUIDE = {
  id: 'machine-sizing',
  eyebrow: 'Buyer matrix',
  title: 'Commercial Espresso Machine Sizing & Daily Capacity',
  intro:
    'Match group count, power and boiler design to peak-hour drinks, not the daily average. Coffee Machines Hub quotes every commercial espresso machine as Price on Request, with Free Delivery & Installation in Lahore and Islamabad.',
  table: {
    head: ['Machine class', 'Typical venue', 'Daily cups', 'Power', 'What to plan'],
    rows: [
      [
        '1-Group Commercial',
        'Offices, bakeries, boutique kiosks',
        'About 50–100 cups/day',
        '220V single-phase',
        'Compact counter footprint. One barista. Price on Request.',
      ],
      [
        '2-Group Commercial',
        'Standard cafés, specialty coffee bars, restaurants',
        'About 150–350 cups/day',
        '220V single-phase or 380V three-phase, depending on the boiler',
        'Rotary pump on most café bars. Heat-exchanger or multi-boiler. Price on Request.',
      ],
      [
        '3-Group High-Volume',
        'Flagship cafés, busy malls, hotels',
        '350–600+ cups/day',
        '380V three-phase',
        'Dual or multi-boiler stability for two or three baristas. Price on Request.',
      ],
      [
        'Commercial Super-Automatic',
        'Corporate offices, hotel lobbies, self-service counters',
        'Steady all-day service',
        'Confirm the rating plate; many office units run on 220V',
        'Push-button espresso with minimal barista training. Price on Request.',
      ],
    ],
  },
  notes: [
    {
      title: 'Heat exchanger (HX) vs multi-boiler',
      text: 'A heat-exchanger machine uses one boiler: steam stays ready while brew water is heated on demand. It suits busy milk-drink menus and a tighter budget. A multi-boiler machine keeps a dedicated brew boiler, so group temperature stays steadier through a long specialty service. Multi-boiler and larger steam boilers more often need 380V three-phase.',
    },
    {
      title: 'Rotary vs vibration pump',
      text: 'A vibration pump is compact and common on smaller 1-group machines. It is louder and less suited to all-day café volume. A rotary pump is quieter, holds brew pressure more evenly, and is the usual choice on 2-group and 3-group commercial bars. Confirm the pump type on the written quote.',
    },
  ],
  links: [
    { label: 'Shop commercial machines', path: '/category/commercial-coffee-machines' },
    { label: '1-group vs 2-group vs 3-group', path: '/blogs/1-group-vs-2-group-vs-3-group-espresso-machine' },
    { label: '2027 price guide', path: '/commercial-coffee-machine-prices-pakistan' },
  ],
};

export const GRINDER_BUYER_GUIDE = {
  id: 'grinder-guide',
  eyebrow: 'Grinder buyer guide',
  title: 'Commercial Grinder Comparison',
  intro:
    'The grinder sets shot consistency as much as the espresso machine. At Coffee Machines Hub, manual commercial grinders start from Rs 80,000 and automatic on-demand grinders start from Rs 180,000. Final price depends on burr size and dosing.',
  table: {
    head: ['Grinder type', 'Starting price', 'How it works', 'Best for'],
    rows: [
      [
        'Manual / doser grinder',
        'From Rs 80,000',
        'Ground coffee is stored in a doser chamber. The barista pulls a lever for each dose.',
        'Lower-volume bars, backup grinding, training stations',
      ],
      [
        'Automatic on-demand grinder',
        'From Rs 180,000',
        'Each dose is ground when the barista needs it, by time or by weight.',
        'Busy café espresso service where dose freshness and speed matter',
      ],
    ],
  },
  notes: [
    {
      title: 'Flat vs conical burrs',
      text: 'Flat burrs cut coffee between two parallel rings and are common on high-volume café grinders. Conical burrs use a cone inside a ring, often run cooler at moderate volume, and appear on many compact commercial grinders. Choose the burr set that matches your espresso recipe, then confirm it on the quote.',
    },
    {
      title: 'Burr size in commercial terms',
      text: 'About 64mm burrs suit moderate café volume and a single espresso grinder on a 1-group or quieter 2-group bar. 75mm to 83mm burrs grind faster and stay more consistent when two baristas pull shots through a rush, which is the usual pairing for a busy 2-group or 3-group machine.',
    },
  ],
  links: [
    { label: 'Shop commercial grinders', path: '/category/grinders' },
    { label: 'Grinder prices in Pakistan', path: '/commercial-coffee-grinders-pakistan' },
    { label: 'Café setup matcher', path: '/cafe-setup-matcher' },
    { label: 'Pair a grinder with your espresso machine', path: '/blogs/commercial-grinder-espresso-machine-pairing-pakistan' },
  ],
};

export const SITE_READINESS_GUIDE = {
  id: 'site-readiness',
  eyebrow: 'Before installation',
  title: 'Pakistan Café Site-Readiness & Installation Checklist',
  intro:
    'Prepare power, plumbing, the counter and ventilation before delivery day. Coffee Machines Hub includes Free Delivery & Installation in Lahore and Islamabad, and supports nationwide setup for cafés, restaurants, hotels and offices.',
  items: [
    {
      title: 'Dedicated breaker and voltage stabilization',
      text: 'Give the machine its own correctly rated breaker. Add a voltage stabilizer sized to the rating plate so load-shedding and generator switchovers do not damage heating elements or control boards. Confirm 220V single-phase or 380V three-phase before the machine is dispatched.',
    },
    {
      title: 'Plumbing water inlet and gravity drain',
      text: 'Run a dedicated water line to the bar with a shutoff valve. Provide a gravity drain within reach of the drip tray, sloped and free of kinks, so waste water leaves the counter without a pump.',
    },
    {
      title: 'Counter depth and load clearance',
      text: 'Measure counter depth, width and height for the machine, grinder and knock box. Leave service clearance behind and beside the machine. Confirm the counter can carry a commercial espresso machine, which commonly weighs 60 to 120 kg.',
    },
    {
      title: 'Ventilation and service clearance',
      text: 'Leave space around the machine for heat, steam and technician access. Keep the rear and side panels reachable so boilers, pumps and valves can be serviced without dismantling the counter.',
    },
  ],
  support:
    'Send photos of the electrical panel, water point and counter on WhatsApp ' +
    GUIDE_PHONE +
    ' for a pre-installation check. Showrooms: 189/F, P Block, Model Town Extension, Lahore, and Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Open daily 11:00 AM – 11:00 PM.',
  links: [
    { label: 'Installation services', path: '/services' },
    { label: 'Lahore showroom', path: '/commercial-coffee-machines-lahore' },
    { label: 'Islamabad showroom', path: '/commercial-coffee-machines-islamabad' },
    { label: 'Full installation guide', path: '/blogs/commercial-espresso-machine-installation-guide-pakistan' },
  ],
};

export const MAINTENANCE_GUIDE = {
  id: 'maintenance-schedule',
  eyebrow: 'Equipment care',
  title: 'Preventive Maintenance & Service Schedule',
  intro:
    'A written closing and service routine protects boiler pressure, steam power and shot quality. Coffee Machines Hub covers commercial machines with a 6-month service warranty and showroom technician support in Lahore and Islamabad.',
  table: {
    head: ['Interval', 'Tasks', 'Who'],
    rows: [
      [
        'Daily',
        'Group head backflush, steam wand purge and wipe, drip tray clean, portafilter and basket soak',
        'Closing barista',
      ],
      [
        'Weekly',
        'Shower screen and group gasket check, grinder hopper cleaning, drain and supply hose check',
        'Head barista or manager',
      ],
      [
        'Monthly',
        'Burr alignment, extraction pressure check and steam recovery check',
        'Manager, with technician support if readings drift',
      ],
      [
        'Every 6 months',
        'Professional technician inspection, boiler descaling, seals and safety valve check',
        'Coffee Machines Hub technician',
      ],
    ],
  },
  support:
    'Book a technician from the Lahore Showroom at 189/F, P Block, Model Town Extension, or the Islamabad Showroom at Street 2, Al Jannat Garden, Lehtrar Road. Open daily 11:00 AM – 11:00 PM. WhatsApp ' +
    GUIDE_PHONE +
    '.',
  links: [
    { label: 'Book service', path: '/coffee-machine-service-booking' },
    { label: 'Warranty terms', path: '/warranty' },
    { label: 'Lahore repair', path: '/espresso-machine-repair-lahore' },
    { label: 'Islamabad repair', path: '/espresso-machine-repair-islamabad' },
  ],
};

export const PREOWNED_GUIDE = {
  id: 'preowned-inspection',
  eyebrow: 'Pre-owned buyer guide',
  title: 'Pre-Owned Commercial Equipment Inspection',
  intro:
    'A pre-owned commercial espresso machine is a used machine. Check condition in person or ask for a written report before you buy. Coffee Machines Hub inspects every pre-owned unit in-house and quotes it as Price on Request.',
  buyerChecks: [
    'Boiler pressure and heating stability once the machine is hot',
    'Pump noise, brew pressure and solenoid response on every group',
    'Steam and hot water valves: dry steam, no leaks at the wand or tap',
    'Group gaskets, shower screens, leaks under the drip tray and inside the panels',
    'Service history: last descaling, gasket refresh and technician notes',
    'Spare parts availability in Pakistan for that brand and model',
  ],
  hubChecks: [
    'Boiler pressure and heating stability test',
    'Pump and solenoid check on every group',
    'Steam and hot water valve inspection',
    'Full descaling and gasket refresh before handover',
    'Live demo at the Lahore Showroom or Islamabad Showroom',
    'Backed by a 6-month service warranty',
  ],
  support:
    'Ask for photos and a condition report on WhatsApp ' +
    GUIDE_PHONE +
    '. Live demos run at 189/F, P Block, Model Town Extension, Lahore, and Street 2, Al Jannat Garden, Lehtrar Road, Islamabad, daily 11:00 AM – 11:00 PM. Free Delivery & Installation in Lahore and Islamabad.',
  links: [
    { label: 'Shop pre-owned machines', path: '/category/pre-owned' },
    { label: 'Used machine buying checklist', path: '/blogs/used-commercial-coffee-machine-pakistan-buying-checklist' },
    { label: 'Book a showroom demo', path: '/book-showroom-demo' },
  ],
};

export const ACCESSORIES_GUIDE = {
  "id": "accessories-guide",
  "eyebrow": "Accessories buyer guide",
  "title": "Choosing Barista Accessories for a Commercial Café",
  "intro": "Set up your espresso station with the tools your baristas use during every shift. Coffee Machines Hub supplies commercial barista accessories for cafés, restaurants and hotels in Pakistan. Share your machine model on WhatsApp so we can check compatibility before sending a quote.",
  "table": {
    "head": [
      "Accessory",
      "What to check",
      "Where it is used"
    ],
    "rows": [
      [
        "Tampers and tamping mats",
        "Match the tamper to the basket diameter of your espresso machine",
        "Preparing each espresso dose"
      ],
      [
        "Milk pitchers and scales",
        "Choose sizes that suit your cups and measure for consistent recipes",
        "Single, double and larger milk drinks"
      ],
      [
        "Knock boxes",
        "Allow counter space or room underneath the bar",
        "Clearing used coffee during service"
      ],
      [
        "Parts and cleaning supplies",
        "Confirm the machine brand and model before ordering",
        "Daily cleaning and routine maintenance"
      ]
    ]
  },
  "support": "Ask Coffee Machines Hub for one written quote covering your accessory list and quantities. Free Delivery & Installation in Lahore and Islamabad.",
  "links": [
    {
      "label": "Commercial espresso machines",
      "path": "/category/commercial-coffee-machines"
    },
    {
      "label": "Barista tools checklist",
      "path": "/blogs/barista-tools-commercial-espresso-accessories-checklist-pakistan"
    },
    {
      "label": "Coffee machines in Lahore",
      "path": "/commercial-coffee-machines-lahore"
    },
    {
      "label": "Coffee machines in Islamabad",
      "path": "/commercial-coffee-machines-islamabad"
    },
    {
      "label": "Installation and servicing",
      "path": "/services"
    }
  ]
};

export const BLENDERS_GUIDE = {
  "id": "blenders-guide",
  "eyebrow": "Blender buyer guide",
  "title": "Choosing a Commercial Blender for Your Café Menu",
  "intro": "The right commercial blender depends on the drinks you serve and how often you prepare them. Share your menu with Coffee Machines Hub and we will recommend a model and prepare a written quote.",
  "table": {
    "head": [
      "What to compare",
      "Why it matters"
    ],
    "rows": [
      [
        "Drinks and ingredients",
        "Check that the blender supports the ice, frozen fruit and other ingredients on your menu"
      ],
      [
        "Jug capacity",
        "Match jug size to single servings or larger orders"
      ],
      [
        "Noise and counter space",
        "Consider customers nearby and allow height to remove the jug"
      ],
      [
        "Cleaning and replacement parts",
        "Ask about daily cleaning and the availability of compatible jugs and blades"
      ]
    ]
  },
  "support": "Commercial blenders are quoted as Price on Request. Free Delivery & Installation in Lahore and Islamabad.",
  "links": [
    {
      "label": "Commercial cold bar equipment guide 2027",
      "path": "/blogs/commercial-cold-bar-equipment-guide-pakistan-2027"
    },
    {
      "label": "Commercial espresso machines",
      "path": "/category/commercial-coffee-machines"
    },
    {
      "label": "Coffee machines in Lahore",
      "path": "/commercial-coffee-machines-lahore"
    },
    {
      "label": "Coffee machines in Islamabad",
      "path": "/commercial-coffee-machines-islamabad"
    }
  ]
};

export const GUIDES_BY_PAGE = {
  home: ['machine-sizing', 'site-readiness'],
  shop: ['machine-sizing', 'grinder-guide', 'site-readiness'],
  'commercial-coffee-machines': ['machine-sizing', 'site-readiness'],
  grinders: ['grinder-guide'],
  accessories: ['accessories-guide'],
  blenders: ['blenders-guide'],
  'pre-owned': ['preowned-inspection'],
  services: ['maintenance-schedule', 'site-readiness'],
  'grinders-pakistan': ['grinder-guide'],
  'prices-2027': ['machine-sizing', 'grinder-guide'],
  'repair-lahore': ['maintenance-schedule'],
  'repair-islamabad': ['maintenance-schedule'],
};

const GUIDES = {
  'machine-sizing': MACHINE_SIZING_GUIDE,
  'grinder-guide': GRINDER_BUYER_GUIDE,
  'site-readiness': SITE_READINESS_GUIDE,
  'maintenance-schedule': MAINTENANCE_GUIDE,
  'preowned-inspection': PREOWNED_GUIDE,
  'accessories-guide': ACCESSORIES_GUIDE,
  'blenders-guide': BLENDERS_GUIDE,
};

export const guideById = (id) => GUIDES[id] || null;

export const guidesForPage = (pageKey) =>
  (GUIDES_BY_PAGE[pageKey] || []).map((id) => GUIDES[id]).filter(Boolean);

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const tableHtml = (table) => {
  if (!table) return '';
  return (
    '<div style="overflow-x:auto"><table><thead><tr>' +
    table.head.map((h) => '<th>' + esc(h) + '</th>').join('') +
    '</tr></thead><tbody>' +
    table.rows.map((row) => '<tr>' + row.map((cell) => '<td>' + esc(cell) + '</td>').join('') + '</tr>').join('') +
    '</tbody></table></div>'
  );
};

const linksHtml = (links) =>
  links && links.length
    ? '<p>' + links.map((l) => '<a href="' + esc(l.path) + '">' + esc(l.label) + '</a>').join(' · ') + '</p>'
    : '';

export const prerenderGuideHtml = (pageKey) =>
  guidesForPage(pageKey)
    .map((guide) => {
      let html = '<h2>' + esc(guide.title) + '</h2><p>' + esc(guide.intro) + '</p>';
      html += tableHtml(guide.table);
      (guide.notes || []).forEach((note) => {
        html += '<h3>' + esc(note.title) + '</h3><p>' + esc(note.text) + '</p>';
      });
      if (guide.items) {
        html +=
          '<ul>' +
          guide.items.map((item) => '<li><strong>' + esc(item.title) + ':</strong> ' + esc(item.text) + '</li>').join('') +
          '</ul>';
      }
      if (guide.buyerChecks) {
        html += '<h3>What buyers should check</h3><ul>' + guide.buyerChecks.map((item) => '<li>' + esc(item) + '</li>').join('') + '</ul>';
      }
      if (guide.hubChecks) {
        html +=
          '<h3>How Coffee Machines Hub tests every pre-owned unit</h3><ul>' +
          guide.hubChecks.map((item) => '<li>' + esc(item) + '</li>').join('') +
          '</ul>';
      }
      if (guide.support) html += '<p>' + esc(guide.support) + '</p>';
      html += linksHtml(guide.links);
      return html;
    })
    .join('');
