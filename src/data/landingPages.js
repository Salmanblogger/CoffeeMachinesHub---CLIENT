// Dedicated SEO landing pages (price guide, brands, cities, grinders, Lahore repair).
// Shared by the React landing page and scripts/generate-route-html.mjs. Plain JS.
// Prices are either owner-verified starting prices or indicative ranges already
// published on this site. Machine listings in the catalog are Price on Request.

import { AMC_SECTION, CITY_MARKET } from './growthPages.js';

export const PRICE_NOTE =
  'Indicative PKR starting ranges are approximate and subject to configuration, brand, condition and the exchange rate. Confirm a written quote on WhatsApp +923104811011.';

export const LANDING_PAGES = [
  {
    id: 'prices-2027',
    path: '/commercial-coffee-machine-prices-pakistan',
    dateModified: '2027-01-02',
    file: 'commercial-coffee-machine-prices-pakistan.html',
    title: 'Coffee Machine Price in Pakistan 2027 | Commercial',
    description: 'Commercial espresso machine prices in Pakistan: 1-group from Rs 375,000, 2-group from about Rs 560,000. Lahore & Islamabad. WhatsApp for a quote.',
    h1: 'Commercial Coffee Machine Prices in Pakistan 2027',
    eyebrow: 'Pakistan price guide',
    intro: 'Use this 2027 guide to budget a commercial espresso machine, grinder and café setup in Pakistan. Coffee Machines Hub quotes every machine as Price on Request, with Free Delivery & Installation in Lahore and Islamabad.',
    image: '/images/hero-machines.jpg',
    whatsapp: 'Hello Coffee Machines Hub, I would like a 2027 quote for a commercial coffee machine in Pakistan.\n\nRef: prices-2027 | Quote',
    productFilter: { category: 'Machines' },
    sections: [
      {
        h2: 'How to read these prices',
        paragraphs: [
          'Catalog machines on this site are listed as Price on Request so each quote matches current stock, group count and configuration. The ranges below reuse the indicative figures already published in our commercial price guides, plus owner-verified starting prices for commercial grinders.',
          PRICE_NOTE,
        ],
      },
      {
        h2: 'Indicative commercial espresso machine ranges',
        table: {
          head: ['Machine tier', 'Approximate starting range', 'Typical buyer'],
          rows: [
            ['1-group commercial espresso machine', 'Rs 375,000 – Rs 600,000', 'Kiosks, small cafés, office pantries'],
            ['2-group commercial espresso machine (value brands)', 'From about Rs 560,000', 'New cafés with moderate traffic'],
            ['Premium Italian 2-group machine', 'Rs 1.07 – 1.2 million+', 'Busy cafés, hotels and restaurants'],
            ['3-group commercial espresso machine', 'Quoted per configuration', 'High-volume bars and flagship cafés'],
            ['Commercial super-automatic machine', 'Price on Request', 'Offices, hotel buffets, restaurants without a full-time barista'],
          ],
        },
      },
      {
        h2: 'Commercial coffee grinder starting prices',
        paragraphs: [
          'Owner-verified starting prices at Coffee Machines Hub: manual commercial grinders from PKR 80,000 and automatic commercial grinders from PKR 180,000.',
        ],
        table: {
          head: ['Grinder type', 'Verified starting price', 'Notes'],
          rows: [
            ['Manual commercial grinder', 'From PKR 80,000', 'Entry-level, low-volume or backup use'],
            ['Automatic commercial grinder', 'From PKR 180,000', 'On-demand café grinders; final price depends on burr size and dosing'],
          ],
        },
      },
      {
        "h2": "Pre-owned commercial coffee machine prices in Pakistan",
        "paragraphs": [
          "Used and pre-owned commercial espresso machines are quoted individually as Price on Request. The quote depends on the model, group count, boiler design and condition of the specific machine. When comparing quotes, ask what is included and check whether your existing counter, electrical supply and water connections suit the machine."
        ],
        "links": [
          {
            "label": "Used and pre-owned commercial espresso machines",
            "path": "/category/pre-owned"
          },
          {
            "label": "New vs pre-owned: full cost comparison",
            "path": "/blogs/new-vs-preowned-commercial-coffee-machine-total-cost-pakistan"
          },
          {
            "label": "Heat exchanger vs multi-boiler",
            "path": "/blogs/heat-exchanger-vs-multi-boiler-commercial-espresso-machine-pakistan"
          }
        ]
      },
      {
        h2: 'What else to budget',
        bullets: [
          'Automatic or manual commercial grinder matched to daily volume',
          'Dedicated water inlet, shutoff valve and gravity drain',
          'Voltage stabilizer, dedicated circuit and plumbing',
          'Barista tools, tampers and cleaning supplies',
          'Free Delivery & Installation in Lahore and Islamabad',
        ],
      },
    ],
    faqs: [
      { question: 'What is the commercial coffee machine price in Pakistan in 2027?', answer: 'As an indicative 2027 range already published by Coffee Machines Hub, 1-group commercial espresso machines start around Rs 375,000, value 2-group machines from about Rs 560,000 and premium Italian 2-group machines from roughly Rs 1.07 million. 3-group and super-automatic machines are quoted per configuration. Confirm a current quote on WhatsApp +923104811011.' },
      { question: 'Are these PKR prices final?', answer: 'No. Indicative PKR ranges are approximate starting ranges and can change with configuration, brand, new or pre-owned condition and the exchange rate. Coffee Machines Hub confirms a written quote on WhatsApp.' },
      { question: 'How much do commercial coffee grinders cost?', answer: 'At Coffee Machines Hub, manual commercial grinders start from PKR 80,000 and automatic commercial grinders start from PKR 180,000. Ask for a written quote for the model that matches your espresso machine.' },
      { question: 'Do you offer free delivery and installation?', answer: 'Yes. Coffee Machines Hub offers Free Delivery & Installation in Lahore and Islamabad, with showrooms in Model Town Extension, Lahore and on Lehtrar Road, Islamabad.' },
    ],
    related: [
      { label: "Equipping multiple café branches (2027)", path: "/blogs/multi-branch-commercial-coffee-equipment-pakistan-2027" },
      { label: 'How to compare commercial coffee machine quotes', path: '/blogs/compare-commercial-coffee-machine-quotes-pakistan-2027' },
      { label: 'Commercial coffee machines', path: '/category/commercial-coffee-machines' },
      { label: 'Shop equipment', path: '/shop' },
      { label: 'La Marzocco in Pakistan', path: '/brands/la-marzocco' },
      { label: 'Nuova Simonelli in Pakistan', path: '/brands/nuova-simonelli' },
      { label: 'Rancilio in Pakistan', path: '/brands/rancilio' },
      { label: 'Commercial coffee grinders in Pakistan', path: '/commercial-coffee-grinders-pakistan' },
      { label: 'Price guide article', path: '/blogs/commercial-coffee-machine-price-in-pakistan' },
      { label: 'Café setup bundles', path: '/cafe-setup-bundles-pakistan' },
      { label: 'Office coffee machines', path: '/office-coffee-machines-pakistan' },
    ],
  },
  {
    id: 'brand-la-marzocco',
    path: '/brands/la-marzocco',
    file: 'brands/la-marzocco.html',
    title: 'La Marzocco Price in Pakistan | Coffee Machines Hub',
    description: 'La Marzocco commercial espresso machines in Pakistan. Ask for price, specs and availability. Lahore & Islamabad showrooms. Free delivery & installation.',
    h1: 'La Marzocco Commercial Espresso Machines in Pakistan',
    eyebrow: 'La Marzocco',
    intro: 'Coffee Machines Hub supplies La Marzocco commercial espresso machines for specialty cafés, hotels and high-volume bars in Pakistan. Ask for current price and configuration, with Free Delivery & Installation in Lahore and Islamabad.',
    image: '/images/products/la-marzocco-strada-ee-3-group.jpg',
    whatsapp: 'Hello Coffee Machines Hub, I would like a La Marzocco commercial espresso machine quote in Pakistan.\n\nRef: brand-la-marzocco | Quote',
    productFilter: { brand: 'La Marzocco' },
    sections: [
      {
        h2: 'Why cafés choose La Marzocco',
        paragraphs: [
          'La Marzocco is known for saturated group heads and dual or multi-boiler stability, which helps specialty cafés hold brew temperature through a long service. Coffee Machines Hub has supplied Italian commercial coffee machines in Pakistan for 5+ years and has equipped 300+ cafés and restaurants.',
        ],
      },
      {
        h2: 'Typical use cases',
        bullets: [
          'Specialty cafés that want stable group temperature and barista control',
          'Hotels and flagship bars running two or three groups at peak',
          'Buyers comparing new La Marzocco configurations with inspected pre-owned machines',
        ],
      },
      {
        h2: 'Price guidance in Pakistan',
        paragraphs: [
          'La Marzocco machines are quoted as Price on Request. As an indicative market range already published on this site, premium Italian double-group commercial espresso machines start around Rs 1.07 – 1.2 million+, subject to configuration and exchange rate. 3-group machines are quoted per configuration.',
          PRICE_NOTE,
        ],
      },
    ],
    faqs: [
      { question: 'What is the La Marzocco price in Pakistan?', answer: 'La Marzocco commercial espresso machines at Coffee Machines Hub are Price on Request. Premium Italian double-group machines are indicatively Rs 1.07 – 1.2 million+ depending on model and configuration. Message WhatsApp +923104811011 for a written quote.' },
      { question: 'Can I see a La Marzocco machine in Lahore or Islamabad?', answer: 'Yes. Visit the Lahore showroom at 189/F, P Block, Model Town Extension, Lahore, or the Islamabad showroom at Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Both are open daily 11:00 AM – 11:00 PM.' },
      { question: 'Do you install La Marzocco machines?', answer: 'Yes. Free Delivery & Installation is included in Lahore and Islamabad. Our technicians connect water and power and calibrate the machine on site.' },
    ],
    related: [
      { label: 'Commercial coffee machines', path: '/category/commercial-coffee-machines' },
      { label: '2027 Pakistan price guide', path: '/commercial-coffee-machine-prices-pakistan' },
      { label: 'Pre-owned commercial machines', path: '/category/pre-owned' },
      { label: 'Nuova Simonelli', path: '/brands/nuova-simonelli' },
      { label: 'Rancilio', path: '/brands/rancilio' },
    ],
  },
  {
    id: 'brand-nuova-simonelli',
    path: '/brands/nuova-simonelli',
    file: 'brands/nuova-simonelli.html',
    title: 'Nuova Simonelli Price Pakistan | Coffee Machines Hub',
    description: 'Nuova Simonelli commercial espresso machines in Pakistan for high-volume cafés. Price on request. Lahore & Islamabad showrooms, free delivery & install.',
    h1: 'Nuova Simonelli Commercial Espresso Machines in Pakistan',
    eyebrow: 'Nuova Simonelli',
    intro: 'Nuova Simonelli commercial espresso machines are a practical choice for high-volume cafés that need ergonomic bars and efficient heat-exchanger performance. Coffee Machines Hub quotes current availability for Pakistan, with Free Delivery & Installation in Lahore and Islamabad.',
    image: '/images/hero-machines.jpg',
    whatsapp: 'Hello Coffee Machines Hub, I would like a Nuova Simonelli commercial espresso machine quote in Pakistan.\n\nRef: brand-nuova-simonelli | Quote',
    productFilter: { brand: 'Nuova Simonelli' },
    sections: [
      {
        h2: 'Where Nuova Simonelli fits',
        paragraphs: [
          'On this site, Nuova Simonelli is positioned for ergonomics and efficient heat-exchanger machines in high-volume cafés. We help you match group count to peak-hour drinks, then pair the machine with a commercial grinder.',
        ],
      },
      {
        h2: 'Use cases',
        bullets: [
          'Busy neighbourhood cafés serving milk drinks through a long day',
          'Restaurants that need a durable 2-group or 3-group bar',
          'Buyers comparing Appia, Aurelia and other commercial Simonelli lines',
        ],
      },
      {
        h2: 'Price guidance in Pakistan',
        paragraphs: [
          'Nuova Simonelli machines are Price on Request. Use the 2027 Pakistan price guide for indicative 1-group, 2-group and 3-group starting ranges, then ask for a written quote for the exact model and finish.',
          PRICE_NOTE,
        ],
      },
    ],
    faqs: [
      { question: 'What is the Nuova Simonelli price in Pakistan?', answer: 'Nuova Simonelli commercial espresso machines are quoted as Price on Request. Indicative commercial ranges on this site start around Rs 375,000 for 1-group machines and about Rs 560,000 for value 2-group machines, depending on brand and configuration. WhatsApp +923104811011 for a current quote.' },
      { question: 'Do you supply Nuova Simonelli grinders as well?', answer: 'Coffee Machines Hub supplies commercial coffee grinders alongside espresso machines. Manual commercial grinders start from PKR 80,000 and automatic commercial grinders from PKR 180,000.' },
      { question: 'Is installation included?', answer: 'Free Delivery & Installation is included in Lahore and Islamabad. Showrooms: 189/F, P Block, Model Town Extension, Lahore and Street 2, Al Jannat Garden, Lehtrar Road, Islamabad.' },
    ],
    related: [
      { label: 'Commercial coffee machines', path: '/category/commercial-coffee-machines' },
      { label: '2027 Pakistan price guide', path: '/commercial-coffee-machine-prices-pakistan' },
      { label: 'La Marzocco', path: '/brands/la-marzocco' },
      { label: 'Rancilio', path: '/brands/rancilio' },
      { label: 'Commercial grinders', path: '/commercial-coffee-grinders-pakistan' },
    ],
  },
  {
    id: 'brand-rancilio',
    path: '/brands/rancilio',
    file: 'brands/rancilio.html',
    title: 'Rancilio Espresso Machines Pakistan | Coffee Machines Hub',
    description: 'Rancilio commercial espresso machines in Pakistan for first cafés and training bars. Price on request. Lahore & Islamabad showrooms, free installation.',
    h1: 'Rancilio Commercial Espresso Machines in Pakistan',
    eyebrow: 'Rancilio',
    intro: 'Rancilio commercial espresso machines are known as durable, straightforward machines for first cafés and training bars. Coffee Machines Hub supplies Rancilio Classe models in Pakistan, with Free Delivery & Installation in Lahore and Islamabad.',
    image: '/images/categories/machines.jpg',
    whatsapp: 'Hello Coffee Machines Hub, I would like a Rancilio commercial espresso machine quote in Pakistan.\n\nRef: brand-rancilio | Quote',
    productFilter: { brand: 'Rancilio' },
    sections: [
      {
        h2: 'Why buyers shortlist Rancilio',
        paragraphs: [
          'Rancilio is listed on this site as durable and simple to maintain, which suits first cafés, bakeries and training bars that need commercial steam and reliable daily service without unnecessary complexity.',
        ],
      },
      {
        h2: 'Use cases',
        bullets: [
          'First cafés that want a commercial 2-group machine',
          'Training bars and bakeries with a steady coffee menu',
          'Restaurants stepping up from a compact 1-group setup',
        ],
      },
      {
        h2: 'Price guidance in Pakistan',
        paragraphs: [
          'Rancilio Classe machines are Price on Request. Compare indicative 2-group and 3-group starting ranges in the 2027 Pakistan price guide, then request a written quote for Classe 5, Classe 8 or Classe 9 USB configurations.',
          PRICE_NOTE,
        ],
      },
    ],
    faqs: [
      { question: 'What is the Rancilio price in Pakistan?', answer: 'Rancilio commercial espresso machines at Coffee Machines Hub are Price on Request. Ask on WhatsApp +923104811011 for the current Classe model, group count and a written PKR quote.' },
      { question: 'Is Rancilio suitable for a first café in Pakistan?', answer: 'Yes. Rancilio is a common shortlist for first cafés and training bars because the machines are durable and straightforward to maintain. Pair the machine with a commercial grinder and a dedicated water inlet.' },
      { question: 'Where can I see Rancilio machines?', answer: 'Visit Coffee Machines Hub in Lahore at 189/F, P Block, Model Town Extension, or in Islamabad at Street 2, Al Jannat Garden, Lehtrar Road. Free Delivery & Installation is available in both cities.' },
    ],
    related: [
      { label: 'Commercial coffee machines', path: '/category/commercial-coffee-machines' },
      { label: '2027 Pakistan price guide', path: '/commercial-coffee-machine-prices-pakistan' },
      { label: 'La Marzocco', path: '/brands/la-marzocco' },
      { label: 'Nuova Simonelli', path: '/brands/nuova-simonelli' },
      { label: 'Café equipment planning guide', path: '/blogs/how-to-choose-coffee-machine-for-cafe-in-pakistan' },
    ],
  },
  {
    id: 'lahore',
    dateModified: '2027-01-02',
    path: '/commercial-coffee-machines-lahore',
    file: 'commercial-coffee-machines-lahore.html',
    title: 'Coffee Machines in Lahore | Commercial Showroom, Model Town',
    description: 'Commercial coffee machines in Lahore, Model Town. Compare espresso machines and grinders. Free delivery & installation. Open daily 11 AM–11 PM.',
    h1: 'Commercial Coffee Machines in Lahore',
    eyebrow: 'Lahore showroom',
    intro: 'Coffee Machines Hub supplies Italian commercial espresso machines, commercial grinders and barista equipment from our Lahore showroom at 189/F, P Block, Model Town Extension, Lahore. Free Delivery & Installation in Lahore and Islamabad.',
    summary: 'Open daily 11:00 AM – 11:00 PM. Call or WhatsApp +92 310 4811011. 6-month service warranty on commercial machines.',
    image: '/images/about-showroom.jpg',
    whatsapp: 'Hello Coffee Machines Hub, I am looking for a commercial coffee machine in Lahore.\n\nRef: lahore | Quote',
    productFilter: { category: 'Machines' },
    mapUrl: 'https://www.google.com/maps/place/Coffee+Machines+Hub/@31.4715847,74.3094049,17z/data=!4m15!1m8!3m7!1s0x391904003640a861:0x1aa1d6872b037ac7!2s189F,+Model+Town+Extension+Block+P+Road,+Lahore,+54700,+Pakistan!3b1!8m2!3d31.4715802!4d74.3142758!16s%2Fg%2F11pysc75c9!3m5!1s0x391907000f725d23:0xac5ce7dc76d9a8b4!8m2!3d31.4712783!4d74.3143421!16s%2Fg%2F11xyjk0dgv?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
    address: '189/F, P Block, Model Town Extension, Lahore',
    sections: [
      {
        "h2": "Choose a commercial coffee machine for your Lahore café",
        "paragraphs": [
          "Bring your menu, expected daily cups and counter measurements to the Model Town showroom. Compare 1-group, 2-group and 3-group commercial espresso machines with a matching grinder, and ask for a written quote covering your complete setup.",
          "Coffee Machines Hub has spent 5+ years supplying Italian commercial coffee machines in Pakistan and has equipped 300+ cafés and restaurants."
        ],
        "links": [
          {
            "label": "Commercial coffee grinders",
            "path": "/category/grinders"
          },
          {
            "label": "Pre-owned commercial machines",
            "path": "/category/pre-owned"
          },
          {
            "label": "Barista accessories",
            "path": "/category/accessories"
          },
          {
            "label": "Compare coffee machine quotes (2027)",
            "path": "/blogs/compare-commercial-coffee-machine-quotes-pakistan-2027"
          }
        ]
      },
      {
        h2: 'What Lahore cafés can order',
        bullets: [
          'Commercial espresso machines from Italian brands including La Marzocco, Nuova Simonelli and Rancilio',
          'Commercial coffee grinders: manual from PKR 80,000, automatic from PKR 180,000',
          'Commercial blenders, barista equipment and inspected pre-owned machines',
          'Free delivery and installation across Lahore',
        ],
      },
      {
        h2: 'Service after installation',
        paragraphs: [
          'Lahore cafés can book espresso machine repair and servicing, including maintenance, descaling, calibration and spare parts, with a 6-month service warranty for commercial machines.',
        ],
        links: [{"label":"Installation, repair and maintenance services","path":"/services"},{"label":"Relocating a commercial coffee machine","path":"/blogs/relocating-commercial-coffee-machine-new-cafe-2027"}],
      },
      CITY_MARKET.lahore,
    ],
    faqs: [
      { question: 'Where is the Coffee Machines Hub showroom in Lahore?', answer: 'The Lahore showroom is at 189/F, P Block, Model Town Extension, Lahore. Open daily 11:00 AM – 11:00 PM. WhatsApp +92 310 4811011.' },
      { question: 'Do you offer free delivery and installation in Lahore?', answer: 'Yes. Coffee Machines Hub offers Free Delivery & Installation in Lahore and Islamabad for commercial coffee machines and related café equipment.' },
      { question: 'Can I get a commercial coffee machine quote in Lahore?', answer: 'Yes. Message WhatsApp +923104811011 with your venue type, daily volume and preferred brand. Machines are quoted as Price on Request.' },
    ],
    related: [
      { label: "Equipping multiple café branches (2027)", path: "/blogs/multi-branch-commercial-coffee-equipment-pakistan-2027" },
      { label: 'Commercial coffee machines', path: '/category/commercial-coffee-machines' },
      { label: 'Islamabad commercial machines', path: '/commercial-coffee-machines-islamabad' },
      { label: 'Espresso machine repair in Lahore', path: '/espresso-machine-repair-lahore' },
      { label: 'Lahore 2027 buying guide', path: '/blogs/commercial-coffee-machine-lahore-buying-guide-2027' },
      { label: 'Coffee Academy Pakistan', path: '/coffee-academy-pakistan' },
      { label: 'Café setup bundles', path: '/cafe-setup-bundles-pakistan' },
      { label: '2027 Pakistan price guide', path: '/commercial-coffee-machine-prices-pakistan' },
      { label: 'Contact and maps', path: '/contact' },
    ],
  },
  {
    id: 'islamabad',
    dateModified: '2027-01-02',
    path: '/commercial-coffee-machines-islamabad',
    file: 'commercial-coffee-machines-islamabad.html',
    title: 'Coffee Machines in Islamabad | Commercial Showroom',
    description: 'Coffee machines in Islamabad and Rawalpindi: commercial espresso machines and grinders. Free delivery & installation in Islamabad. Open daily 11 AM–11 PM.',
    h1: 'Commercial Coffee Machines in Islamabad',
    eyebrow: 'Islamabad showroom',
    intro: 'Coffee Machines Hub supplies Italian commercial espresso machines, grinders and barista equipment from our Islamabad showroom at Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Free Delivery & Installation in Lahore and Islamabad.',
    summary: 'Open daily 11:00 AM – 11:00 PM. Call or WhatsApp +92 310 4811011. Serving Islamabad and Rawalpindi, with a 6-month service warranty on commercial machines.',
    image: '/images/hero-machines.jpg',
    whatsapp: 'Hello Coffee Machines Hub, I am looking for a commercial coffee machine in Islamabad.\n\nRef: islamabad | Quote',
    productFilter: { category: 'Machines' },
    mapUrl: 'https://www.google.com/maps/place/Coffee+Machines+Hub+-+Islamabad/@33.630503,73.1243376,17z/data=!3m1!4b1!4m6!3m5!1s0x38dfeb004256610b:0xf5df3a4843859b9f!8m2!3d33.6304986!4d73.1269125!16s%2Fg%2F11zck361kh?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
    address: 'Street 2, Al Jannat Garden, Lehtrar Road, Islamabad',
    sections: [
      {
        "h2": "Choose a commercial coffee machine for Islamabad or Rawalpindi",
        "paragraphs": [
          "Cafés, restaurants, hotels and offices in Islamabad and Rawalpindi can compare commercial equipment at our Lehtrar Road showroom before ordering. Bring your menu, expected daily cups and counter measurements so we can suggest a commercial espresso machine and a matching grinder.",
          "If your menu includes iced drinks, frappés or smoothies, plan the cold bar alongside the espresso station. Ask for one written quote listing the commercial coffee machine, grinder, blender and barista accessories."
        ],
        "links": [
          {
            "label": "Commercial coffee grinders",
            "path": "/category/grinders"
          },
          {
            "label": "Commercial blenders",
            "path": "/category/blenders"
          },
          {
            "label": "Pre-owned commercial machines",
            "path": "/category/pre-owned"
          },
          {
            "label": "Barista accessories",
            "path": "/category/accessories"
          },
          {
            "label": "Compare coffee machine quotes (2027)",
            "path": "/blogs/compare-commercial-coffee-machine-quotes-pakistan-2027"
          }
        ]
      },
      {
        h2: 'What Islamabad venues can order',
        bullets: [
          '1-group, 2-group and 3-group commercial espresso machines',
          'Commercial super-automatic machines for offices and hotel service',
          'Commercial grinders from PKR 80,000 manual and PKR 180,000 automatic',
          'Free delivery and installation in Islamabad',
        ],
      },
      {
        "h2": "Installation and servicing in Islamabad",
        "paragraphs": [
          "Coffee Machines Hub offers Free Delivery & Installation in Lahore and Islamabad. After installation, regular cleaning and scheduled maintenance help keep a commercial espresso machine ready for daily service. Contact us to arrange repair or maintenance, or to discuss moving an existing machine to another location."
        ],
        "links": [
          {
            "label": "Installation, repair and maintenance services",
            "path": "/services"
          },
          {
            "label": "Espresso machine repair in Islamabad",
            "path": "/espresso-machine-repair-islamabad"
          },
          {
            "label": "Relocating a commercial coffee machine",
            "path": "/blogs/relocating-commercial-coffee-machine-new-cafe-2027"
          }
        ]
      },
      CITY_MARKET.islamabad,
    ],
    faqs: [
      { question: 'Where is the Coffee Machines Hub showroom in Islamabad?', answer: 'The Islamabad showroom is at Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Open daily 11:00 AM – 11:00 PM. WhatsApp +92 310 4811011.' },
      { question: 'Do you install commercial coffee machines in Islamabad?', answer: 'Yes. Free Delivery & Installation is available in Islamabad and Lahore. Our technicians connect water and power on site.' },
      { question: 'Do you also serve Rawalpindi?', answer: 'Yes. Buyers in Islamabad and Rawalpindi can visit the Lehtrar Road showroom or message WhatsApp +923104811011 for a commercial equipment quote.' },
    ],
    related: [
      { label: "Commercial cold bar equipment guide (2027)", path: "/blogs/commercial-cold-bar-equipment-guide-pakistan-2027" },
      { label: 'Commercial coffee machines', path: '/category/commercial-coffee-machines' },
      { label: 'Lahore commercial machines', path: '/commercial-coffee-machines-lahore' },
      { label: 'Islamabad buying guide', path: '/blogs/commercial-coffee-machine-islamabad-buying-guide' },
      { label: 'Islamabad showroom visit guide', path: '/blogs/commercial-coffee-machines-islamabad-showroom-guide' },
      { label: 'Best commercial espresso machines 2027', path: '/blogs/best-commercial-espresso-machines-for-cafes-pakistan-2027' },
      { label: 'Café setup bundles', path: '/cafe-setup-bundles-pakistan' },
      { label: 'Office coffee machines', path: '/office-coffee-machines-pakistan' },
      { label: '2027 Pakistan price guide', path: '/commercial-coffee-machine-prices-pakistan' },
      { label: 'Contact and maps', path: '/contact' },
    ],
  },
  {
    id: 'grinders-pakistan',
    dateModified: '2027-01-02',
    path: '/commercial-coffee-grinders-pakistan',
    file: 'commercial-coffee-grinders-pakistan.html',
    title: 'Commercial Coffee Grinders Pakistan | Coffee Machines Hub',
    description: 'Commercial coffee grinders in Pakistan: manual from PKR 80,000, automatic from PKR 180,000. Pair with your espresso machine. Free install in Lahore.',
    h1: 'Commercial Coffee Grinders in Pakistan',
    eyebrow: 'Grinder price and buying guide',
    intro: 'This page covers commercial coffee grinder prices, types and café use in Pakistan. Browse current grinder listings in the shop category, then ask for a written quote. Manual commercial grinders start from PKR 80,000 and automatic commercial grinders from PKR 180,000.',
    image: '/images/commercial-grinder.jpg',
    whatsapp: 'Hello Coffee Machines Hub, I would like a commercial coffee grinder quote in Pakistan.\n\nRef: grinders-pakistan | Quote',
    productFilter: { category: 'Grinders' },
    sections: [
      {
        h2: 'Find the right commercial grinder for your café',
        paragraphs: [
          'Tell Coffee Machines Hub which espresso machine you use and how many drinks you prepare during your busiest hour. We will recommend a commercial coffee grinder and share a written quote. Compare individual models in our commercial grinder shop.',
        ],
        links: [
          { label: 'Browse commercial coffee grinders', path: '/category/grinders' },
          { label: 'Pair a grinder with your espresso machine', path: '/blogs/commercial-grinder-espresso-machine-pairing-pakistan' },
        ],
      },
      {
        h2: 'Verified starting prices',
        table: {
          head: ['Grinder type', 'Starting price', 'Best for'],
          rows: [
            ['Manual commercial grinder', 'From PKR 80,000', 'Low-volume bars, backup grinding, training'],
            ['Automatic commercial grinder', 'From PKR 180,000', 'On-demand espresso service in cafés and restaurants'],
          ],
        },
        paragraphs: [PRICE_NOTE],
      },
      {
        h2: 'How to choose a commercial grinder',
        bullets: [
          'Match burr size and motor to peak-hour drinks, not the daily average',
          'Prefer on-demand dosing for commercial espresso',
          'Plan a second grinder for decaf or a second recipe on busy bars',
          'Budget spare burrs, a stabilizer and weekly chamber cleaning',
        ],
      },
    ],
    faqs: [
      { question: 'What is the commercial coffee grinder price in Pakistan?', answer: 'At Coffee Machines Hub, manual commercial grinders start from PKR 80,000 and automatic commercial grinders start from PKR 180,000. Final price depends on model, burr size and dosing. WhatsApp +923104811011 for a quote.' },
      { question: 'Where can I see commercial coffee grinders before buying?', answer: 'Browse commercial grinder models in our shop or visit the Coffee Machines Hub showrooms in Lahore and Islamabad. We are open daily from 11:00 AM to 11:00 PM.' },
      { question: 'Do you install commercial grinders?', answer: 'Yes. Free Delivery & Installation in Lahore and Islamabad covers commercial grinders supplied with your café setup. Showrooms are in Model Town Extension, Lahore and on Lehtrar Road, Islamabad.' },
    ],
    related: [
      { label: 'Shop commercial grinders', path: '/category/grinders' },
      { label: 'Grinder price article', path: '/blogs/commercial-coffee-grinder-price-in-pakistan' },
      { label: 'Commercial coffee machines', path: '/category/commercial-coffee-machines' },
      { label: '2027 Pakistan price guide', path: '/commercial-coffee-machine-prices-pakistan' },
      { label: 'Shop equipment', path: '/shop' },
    ],
  },
  {
    id: 'repair-lahore',
    dateModified: '2027-01-02',
    path: '/espresso-machine-repair-lahore',
    file: 'espresso-machine-repair-lahore.html',
    title: 'Espresso Machine Repair Lahore | Coffee Machines Hub',
    description: 'Espresso machine repair and servicing in Lahore: maintenance, descaling, calibration and spare parts. 6 months service warranty. WhatsApp to book.',
    h1: 'Espresso Machine Repair and Servicing in Lahore',
    eyebrow: 'Lahore workshop',
    intro: 'Coffee Machines Hub repairs and services commercial espresso machines in Lahore from our showroom and workshop at 189/F, P Block, Model Town Extension. Book maintenance, descaling, calibration, spare parts or emergency café support on WhatsApp.',
    image: '/images/services-tech.jpg',
    whatsapp: 'Hello Coffee Machines Hub, I need espresso machine repair or servicing in Lahore.\n\nRef: repair-lahore | Service',
    ctaLabel: 'WhatsApp to book',
    productFilter: null,
    mapUrl: 'https://www.google.com/maps/place/Coffee+Machines+Hub/@31.4715847,74.3094049,17z/data=!4m15!1m8!3m7!1s0x391904003640a861:0x1aa1d6872b037ac7!2s189F,+Model+Town+Extension+Block+P+Road,+Lahore,+54700,+Pakistan!3b1!8m2!3d31.4715802!4d74.3142758!16s%2Fg%2F11pysc75c9!3m5!1s0x391907000f725d23:0xac5ce7dc76d9a8b4!8m2!3d31.4712783!4d74.3143421!16s%2Fg%2F11xyjk0dgv?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
    address: '189/F, P Block, Model Town Extension, Lahore',
    sections: [
      {
        h2: 'Espresso machine repair for Lahore cafés',
        paragraphs: [
          'Bring your commercial espresso machine to our Lahore workshop or contact us about emergency café support. Coffee Machines Hub also provides installation, maintenance and barista training across Pakistan.',
        ],
      },
      {
        h2: 'Lahore repair and servicing',
        bullets: [
          'Preventive maintenance for commercial espresso machines',
          'Descaling and water-system checks for hard Lahore water',
          'Pressure, temperature and dose calibration',
          'Spare parts such as gaskets, shower screens and related wear items',
          'Emergency café support when the bar cannot serve',
        ],
      },
      {
        h2: 'Workshop and booking',
        paragraphs: [
          'Lahore showroom and workshop: 189/F, P Block, Model Town Extension, Lahore. Open daily 11:00 AM – 11:00 PM. Send the machine brand, model, group count and symptoms on WhatsApp or call +92 310 4811011.',
          'Commercial machines include a 6 months service warranty. We diagnose first and quote before work starts.',
        ],
      },
      { h2: AMC_SECTION.h2, paragraphs: [AMC_SECTION.intro], bullets: AMC_SECTION.bullets },
    ],
    faqs: [
      { question: 'Do you repair commercial espresso machines in Lahore?', answer: 'Yes. Coffee Machines Hub repairs and services commercial espresso machines in Lahore, including maintenance, descaling, calibration and spare parts. Book on WhatsApp +923104811011.' },
      { question: 'Is there a service warranty?', answer: 'Yes. Coffee Machines Hub provides a 6 months service warranty for commercial machines. Ask our technicians to confirm the covered work on your service report.' },
      { question: 'Where is the Lahore workshop?', answer: 'The Lahore showroom and workshop is at 189/F, P Block, Model Town Extension, Lahore. Open daily 11:00 AM – 11:00 PM.' },
      { question: 'What should I send before booking a repair in Lahore?', answer: 'Send the machine brand, model and group count, along with a description of the fault or any displayed error. Photos or a short video can help our team understand the problem before the machine reaches the workshop.' },
    ],
    related: [
      { label: 'All services', path: '/services' },
      { label: 'Lahore commercial machines', path: '/commercial-coffee-machines-lahore' },
      { label: 'Repair and servicing guide', path: '/blogs/coffee-machine-repair-servicing-lahore' },
      { label: 'Descaling and servicing', path: '/blogs/espresso-machine-descaling-pakistan' },
      { label: 'Contact', path: '/contact' },
      { label: 'Islamabad repair', path: '/espresso-machine-repair-islamabad' },
      { label: 'Book a technician', path: '/coffee-machine-service-booking' },
    ],
  },
  {
    id: 'repair-islamabad',
    path: '/espresso-machine-repair-islamabad',
    file: 'espresso-machine-repair-islamabad.html',
    title: 'Espresso Machine Repair Islamabad | Book Service',
    description: 'Book commercial espresso machine repair in Islamabad and Rawalpindi. Lehtrar Road showroom, daily 11:00–23:00. WhatsApp +92 310 4811011.',
    h1: 'Espresso Machine Repair and Servicing in Islamabad',
    eyebrow: 'Islamabad workshop',
    intro: 'Coffee Machines Hub repairs and services commercial espresso machines in Islamabad and Rawalpindi from our Islamabad Showroom at Street 2, Al Jannat Garden, Lehtrar Road. Book maintenance, descaling, calibration or emergency café support on WhatsApp +92 310 4811011.',
    image: '/images/services-tech.jpg',
    whatsapp: 'Hello Coffee Machines Hub, I need espresso machine repair or servicing in Islamabad or Rawalpindi.\n\nRef: repair-islamabad | Service',
    ctaLabel: 'WhatsApp to book',
    productFilter: null,
    mapUrl: 'https://www.google.com/maps/place/Coffee+Machines+Hub+-+Islamabad/@33.630503,73.1243376,17z/data=!3m1!4b1!4m6!3m5!1s0x38dfeb004256610b:0xf5df3a4843859b9f!8m2!3d33.6304986!4d73.1269125!16s%2Fg%2F11zck361kh?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
    address: 'Street 2, Al Jannat Garden, Lehtrar Road, Islamabad',
    sections: [
      {
        h2: 'Islamabad and Rawalpindi repair desk',
        paragraphs: [
          'This page is the Islamabad repair and servicing desk for commercial espresso machines. The Services hub covers installation, training and nationwide support. Completed commercial machine work includes a 6 months service warranty.',
        ],
      },
      {
        h2: 'What we service in the twin cities',
        bullets: [
          'Preventive maintenance for commercial espresso machines',
          'Descaling and water-system checks for Islamabad and Rawalpindi sites',
          'Pressure, temperature and dose calibration',
          'Spare parts such as gaskets, shower screens and related wear items',
          'Emergency café support when the bar cannot serve',
        ],
      },
      {
        h2: 'Showroom and booking',
        paragraphs: [
          'Islamabad Showroom: Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Open daily 11:00 AM – 11:00 PM. Send the machine brand, model, group count and symptoms on WhatsApp or call +92 310 4811011.',
          'You can also use the coffee machine service booking form. We diagnose first and quote before work starts.',
        ],
      },
      { h2: AMC_SECTION.h2, paragraphs: [AMC_SECTION.intro], bullets: AMC_SECTION.bullets },
    ],
    faqs: [
      { question: 'Do you repair commercial espresso machines in Islamabad?', answer: 'Yes. Coffee Machines Hub repairs and services commercial espresso machines in Islamabad and Rawalpindi, including maintenance, descaling, calibration and spare parts. Book on WhatsApp +92 310 4811011.' },
      { question: 'Where is the Islamabad Showroom?', answer: 'The Islamabad Showroom is at Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Open daily 11:00 AM – 11:00 PM.' },
      { question: 'Do you also serve Rawalpindi?', answer: 'Yes. Cafés, restaurants and offices in Rawalpindi can book Islamabad Showroom servicing or a technician visit. Message WhatsApp +92 310 4811011 with the machine details.' },
      { question: 'Is there a service warranty?', answer: 'Yes. Coffee Machines Hub provides a 6 months service warranty for commercial machines.' },
    ],
    related: [
      { label: 'All services', path: '/services' },
      { label: 'Lahore repair', path: '/espresso-machine-repair-lahore' },
      { label: 'Service booking', path: '/coffee-machine-service-booking' },
      { label: 'Islamabad commercial machines', path: '/commercial-coffee-machines-islamabad' },
      { label: 'Warranty', path: '/warranty' },
    ],
  },
  {
    id: 'karachi',
    dateModified: '2027-01-02',
    path: '/commercial-coffee-machines-karachi',
    file: 'commercial-coffee-machines-karachi.html',
    title: 'Commercial Coffee Machines Karachi | 2027 Guide',
    description: 'Commercial coffee machines for Karachi cafés, restaurants and offices. Nationwide delivery from Lahore and Islamabad showrooms. WhatsApp for a quote.',
    h1: 'Commercial Coffee Machines for Karachi Cafés and Offices',
    eyebrow: 'Karachi and nationwide delivery',
    intro: 'Coffee Machines Hub supplies commercial espresso machines, grinders and barista equipment to Karachi cafés, restaurants, hotels and offices. Equipment ships from the Lahore and Islamabad showrooms. Free delivery and installation apply in Lahore and Islamabad; delivery and installation charges apply for Karachi and other cities across Pakistan.',
    image: '/images/hero-machines.jpg',
    whatsapp: 'Hello Coffee Machines Hub, I am looking for a commercial coffee machine for a Karachi café, restaurant or office.\n\nRef: karachi | Quote',
    productFilter: { category: 'Machines' },
    sections: [
      {
        h2: 'How Karachi buyers order',
        paragraphs: [
          'Visit or book a demo at the Lahore Showroom or Islamabad Showroom, or start with a WhatsApp quote. We confirm current stock, Price on Request figures, and delivery plus installation charges for Karachi before you order.',
          'Coffee Machines Hub has supplied Italian commercial coffee machines in Pakistan for 5+ years and has equipped 300+ cafés and restaurants.',
        ],
      },
      {
        h2: 'What Karachi venues can order',
        bullets: [
          '1-group, 2-group and 3-group commercial espresso machines',
          'Commercial coffee grinders, including 73mm and 83mm on-demand models',
          'Inspected pre-owned commercial espresso machines',
          'Nationwide delivery from Lahore and Islamabad, with delivery and installation charges for Karachi',
        ],
      },
      {
        h2: 'Support after delivery',
        paragraphs: [
          'Karachi buyers receive basic operational guidance plus 1 staff training session with commercial machine supply, and a 6 months service warranty for commercial machines. Technician dispatch across Pakistan is confirmed on the written quote.',
        ],
      },
      {
        "h2": "Plan your Karachi café equipment for 2027",
        "paragraphs": [
          "Before ordering, measure your counter and confirm the electrical supply, water inlet and drainage at your Karachi venue. Compare written quotes with the same machine, grinder and accessory list, and include the delivery and installation charges for Karachi."
        ],
        "links": [
          {
            "label": "Compare coffee machine quotes (2027)",
            "path": "/blogs/compare-commercial-coffee-machine-quotes-pakistan-2027"
          },
          {
            "label": "Commercial coffee grinders",
            "path": "/category/grinders"
          },
          {
            "label": "Pre-owned commercial machines",
            "path": "/category/pre-owned"
          },
          {
            "label": "Commercial coffee machine services",
            "path": "/services"
          }
        ]
      },
      CITY_MARKET.karachi,
    ],
    faqs: [
      { question: 'Do you supply commercial coffee machines to Karachi?', answer: 'Yes. Coffee Machines Hub supplies commercial espresso machines, grinders and barista equipment to Karachi from the Lahore and Islamabad showrooms. Message WhatsApp +92 310 4811011 for a quote.' },
      { question: 'Is delivery free in Karachi?', answer: 'Free delivery and installation apply in Lahore and Islamabad. Delivery and installation charges apply for Karachi and other cities across Pakistan.' },
      { question: 'Can I see machines before ordering for Karachi?', answer: 'Yes. Book a showroom demo in Lahore or Islamabad, or ask for photos, a condition report on pre-owned machines, and a written quote on WhatsApp.' },
    ],
    related: [
      { label: "Equipping multiple café branches (2027)", path: "/blogs/multi-branch-commercial-coffee-equipment-pakistan-2027" },
      { label: 'Commercial coffee machines', path: '/category/commercial-coffee-machines' },
      { label: 'Karachi buying guide', path: '/blogs/commercial-coffee-machine-karachi-buying-guide' },
      { label: 'Café setup packages', path: '/cafe-setup-packages' },
      { label: 'Café setup bundles', path: '/cafe-setup-bundles-pakistan' },
      { label: '2027 price guide', path: '/commercial-coffee-machine-prices-pakistan' },
      { label: 'Book a showroom demo', path: '/book-showroom-demo' },
    ],
  },
];

export const landingByPath = (path) => LANDING_PAGES.find((p) => p.path === path) || null;
export const landingByBrandSlug = (slug) => LANDING_PAGES.find((p) => p.path === '/brands/' + slug) || null;
