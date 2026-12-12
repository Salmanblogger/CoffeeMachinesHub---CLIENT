// Per-route SEO copy shared by the React pages (useSeo) and the prerender script
// (scripts/generate-route-html.mjs). Keep titles <= ~65 chars and descriptions
// ~145-160 chars. Plain JS so Node can import it. index.html mirrors "home".
export const SEO_ROUTES = {
  "home": {
    "path": "/",
    "title": "Coffee Machine Price in Pakistan | Coffee Machines Hub",
    "description": "Commercial & home espresso machines in Pakistan: La Marzocco, Nuova Simonelli, Breville, De'Longhi, Gaggia. Free delivery & installation in Lahore, Islamabad.",
    "h1": "Commercial & Home Espresso Machines in Pakistan",
    "intro": "Coffee Machines Hub in Lahore supplies commercial coffee machines, home espresso machines, coffee grinders and barista equipment, with free delivery and installation in Lahore and Islamabad, plus repair and technical support across Pakistan."
  },
  "shop": {
    "path": "/shop",
    "title": "Espresso Machine Price in Pakistan | Coffee Machines Hub",
    "description": "Compare espresso machine prices in Pakistan: commercial & home machines and grinders. Free delivery & installation in Lahore and Islamabad. Ask on WhatsApp.",
    "h1": "Espresso, Commercial & Home Coffee Machines in Pakistan",
    "intro": "Shop commercial espresso machines, home coffee machines, coffee grinders and barista accessories. Ask for current coffee machine prices on WhatsApp +923104811011."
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
    "title": "Coffee Machine Supplier in Lahore, Pakistan | Coffee Machines Hub",
    "description": "Lahore coffee machine supplier on Model Town Link Road: commercial and home espresso machines, grinders and barista equipment, supplied across Pakistan.",
    "h1": "Coffee Machine Supplier in Lahore, Pakistan",
    "intro": "Coffee Machines Hub supplies commercial and domestic espresso machines, grinders and barista equipment from our Model Town Link Road showroom in Lahore."
  },
  "blogs": {
    "path": "/blogs",
    "title": "Coffee Machine Buying Guides Pakistan | Coffee Machines Hub",
    "description": "Coffee machine buying guides for Pakistan: commercial coffee machine price, best home espresso machines, grinders, descaling and café equipment advice.",
    "h1": "Coffee Machine Buying Guides & Café Equipment Advice for Pakistan",
    "intro": "Practical guides on commercial coffee machine prices, home espresso machines, grinders, water filtration and maintenance in Pakistan."
  },
  "contact": {
    "path": "/contact",
    "title": "Contact Coffee Machines Hub | Model Town Link Rd, Lahore",
    "description": "Visit our coffee machine showroom at G-22, City Star Shopping Centre, Model Town Link Rd, Lahore, open daily 11 AM-11 PM, or WhatsApp +923104811011 for prices.",
    "h1": "Contact Our Coffee Machine Shop in Lahore",
    "intro": "Visit Coffee Machines Hub at G-22, City Star Shopping Centre, Model Town Link Rd, Lahore, open daily 11 AM to 11 PM, or message +923104811011 on WhatsApp."
  }
};
