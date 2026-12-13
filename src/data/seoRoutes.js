// Per-route SEO copy shared by the React pages (useSeo) and the prerender script
// (scripts/generate-route-html.mjs). Keep titles <= ~65 chars and descriptions
// ~145-160 chars. Plain JS so Node can import it. index.html mirrors "home".
export const SEO_ROUTES = {
  "home": {
    "path": "/",
    "title": "Coffee Machine Price in Pakistan | Coffee Machines Hub",
    "description": "Five years as a leading supplier of Italian commercial coffee machines in Lahore. La Marzocco, Sanremo and grinders, with free installation in Lahore and Islamabad.",
    "h1": "Coffee Machines Hub: Italian Commercial Coffee Machines in Lahore",
    "intro": "For five years, Coffee Machines Hub has been a leading supplier of Italian commercial coffee machines in Lahore. We supply commercial espresso machines, automatic coffee grinders and barista equipment, with Free Delivery & Installation in Lahore and Islamabad and technical support across Pakistan."
  },
  "shop": {
    "path": "/shop",
    "title": "Espresso Machine Price in Pakistan | Coffee Machines Hub",
    "description": "Compare commercial coffee machine prices in Pakistan: espresso machines, automatic coffee grinders and barista equipment. Free delivery & installation in Lahore, Islamabad.",
    "h1": "Commercial Coffee Machines & Automatic Grinders in Pakistan",
    "intro": "Shop commercial coffee machines, commercial espresso machines, automatic coffee grinders and barista equipment. Ask for current coffee machine prices on WhatsApp +923104811011."
  },
  "services": {
    "path": "/services",
    "title": "Coffee Machine Repair & Installation Lahore | Coffee Machines Hub",
    "description": "Coffee machine repair, descaling, installation and barista training in Lahore and Islamabad. Commercial espresso machine technician and support across Pakistan.",
    "h1": "Coffee Machine Repair, Installation & Barista Training in Lahore",
    "intro": "Free delivery and installation in Lahore and Islamabad, coffee machine servicing, descaling and repair, café equipment setup and barista training from Coffee Machines Hub."
  },
  "about": {
    "path": "/about",
    "title": "About Coffee Machines Hub | 300+ Cafés & Restaurants Supplied",
    "description": "About Coffee Machines Hub: five years as a leading supplier of Italian commercial coffee machines in Lahore, with equipment delivered to 300+ cafés and restaurants.",
    "h1": "Coffee Machine Supplier in Lahore, Pakistan",
    "intro": "For five years, Coffee Machines Hub has been a leading supplier of Italian commercial coffee machines in Lahore, and we have successfully delivered equipment to 300+ cafés and restaurants. We supply commercial espresso machines, automatic coffee grinders, commercial blenders and barista equipment, plus pre-owned machines that are inspected, serviced and calibrated."
  },
  "blogs": {
    "path": "/blogs",
    "title": "Coffee Machine Buying Guides Pakistan | Coffee Machines Hub",
    "description": "Coffee machine buying guides for Pakistan: commercial coffee machine price, café equipment planning, automatic coffee grinders, descaling and installation advice.",
    "h1": "Coffee Machine Buying Guides & Café Equipment Advice for Pakistan",
    "intro": "Practical guides on commercial coffee machine prices, café equipment, automatic coffee grinders, water filtration and maintenance in Pakistan."
  },
  "contact": {
    "path": "/contact",
    "title": "Contact Coffee Machines Hub | Lahore & Islamabad Branches",
    "description": "Visit our Lahore Branch in Model Town Extension or Islamabad Branch on Lehtrar Road, open daily 11 AM-11 PM, or WhatsApp +923104811011 for prices.",
    "h1": "Contact Our Coffee Machine Shop in Lahore",
    "intro": "Visit Coffee Machines Hub at our Lahore Branch, 189/F, P Block, Model Town Extension, Lahore, or our Islamabad Branch, Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Open daily 11 AM to 11 PM, or message +923104811011 on WhatsApp."
  }
};
