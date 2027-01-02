// Per-route SEO copy shared by the React pages (useSeo) and the prerender script
// (scripts/generate-route-html.mjs). Keep titles <= ~65 chars and descriptions
// ~145-160 chars. Plain JS so Node can import it. index.html mirrors "home".
export const SEO_ROUTES = {
  "home": {
    "path": "/",
    "title": "Coffee Machines in Lahore & Islamabad | Coffee Machines Hub",
    "description": "Coffee machines in Lahore and Islamabad. Italian commercial espresso machines, free delivery and installation, WhatsApp +92 310 4811011 for a quote.",
    "h1": "Coffee Machines Hub: Italian Commercial Coffee Machines in Lahore & Islamabad",
    "intro": "For five years, Coffee Machines Hub has been a leading supplier of Italian commercial coffee machines in Lahore and Islamabad, and we have successfully delivered equipment to 300+ cafés and restaurants. We supply commercial espresso machines, automatic coffee grinders and barista equipment, with Free Delivery & Installation in Lahore and Islamabad and technical support across Pakistan."
  },
  "shop": {
    "path": "/shop",
    "title": "Shop Commercial Coffee Machines in Pakistan",
    "description": "Compare coffee machine prices in Pakistan: commercial espresso machines, grinders and barista tools. Free delivery & installation in Lahore and Islamabad.",
    "h1": "Commercial Coffee Machines & Automatic Grinders in Pakistan",
    "intro": "Shop commercial coffee machines, commercial espresso machines, automatic coffee grinders and barista equipment. Ask for current coffee machine prices on WhatsApp +923104811011."
  },
  "services": {
    "path": "/services",
    "title": "Coffee Machine Service | Lahore & Islamabad",
    "description": "Commercial coffee machine repair, servicing, installation and barista training in Lahore and Islamabad. Book a technician on WhatsApp +92 310 4811011.",
    "h1": "Commercial Coffee Machine Service, Repair & Training",
    "intro": "Free delivery and installation in Lahore and Islamabad, coffee machine servicing, descaling and repair, café equipment setup and barista training from Coffee Machines Hub."
  },
  "about": {
    "path": "/about",
    "title": "About Coffee Machines Hub | 300+ Cafés & Restaurants Supplied",
    "description": "Coffee Machines Hub: five years as a leading supplier of Italian commercial coffee machines in Lahore, with equipment delivered to 300+ cafés and restaurants.",
    "h1": "Coffee Machine Supplier in Lahore, Pakistan",
    "intro": "For five years, Coffee Machines Hub has been a leading supplier of Italian commercial coffee machines in Lahore, and we have successfully delivered equipment to 300+ cafés and restaurants. We supply commercial espresso machines, automatic coffee grinders, commercial blenders and barista equipment, plus pre-owned machines that are inspected, serviced and calibrated."
  },
  "blogs": {
    "path": "/blogs",
    "title": "Coffee Machine Buying Guides Pakistan | Coffee Machines Hub",
    "description": "Coffee machine buying guides for Pakistan: commercial espresso machine prices, café equipment, automatic grinders, blenders, descaling and installation.",
    "h1": "Coffee Machine Buying Guides & Café Equipment Advice for Pakistan",
    "intro": "Practical guides on commercial coffee machine prices, café equipment, automatic coffee grinders, descaling and maintenance in Pakistan."
  },
  "contact": {
    "path": "/contact",
    "title": "Contact Coffee Machines Hub | Lahore & Islamabad",
    "description": "Coffee Machines Hub showrooms: Lahore Model Town, Islamabad Lehtrar Road. Open daily 11:00 AM–11:00 PM. WhatsApp +92 310 4811011 for a commercial machine quote.",
    "h1": "Contact Our Coffee Machine Showrooms in Lahore & Islamabad",
    "intro": "Visit Coffee Machines Hub at our Lahore Showroom, 189/F, P Block, Model Town Extension, Lahore, or our Islamabad Showroom, Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Open daily 11 AM to 11 PM, or message +923104811011 on WhatsApp."
  }
};
