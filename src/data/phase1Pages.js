// Phase 1 SEO pages: ROI calculator, demo booking, setup matcher, service booking,
// warranty and café setup packages. Shared by React pages and the prerender script.

export const PHONE_DISPLAY = '+92 310 4811011';
export const WHATSAPP_NUMBER = '923104811011';
export const EMAIL = 'coffeemachineshub@gmail.com';
export const HOURS = 'Daily 11:00 AM – 11:00 PM';
export const LAHORE_SHOWROOM = '189/F, P Block, Model Town Extension, Lahore';
export const ISLAMABAD_SHOWROOM = 'Street 2, Al Jannat Garden, Lehtrar Road, Islamabad';
export const SHOWROOM_BADGE = 'Available at Lahore & Islamabad Showrooms';
export const PRICE_BADGE = 'Price on Request';

export const APPROVED_TERMS = [
  '6 months service warranty for commercial machines',
  'Free delivery and installation in Lahore and Islamabad. Delivery and installation charges apply for other cities across Pakistan.',
  'Basic operational guidance plus 1 staff training session included.',
];

export const PHASE1_PAGES = {
  roi: {
    path: '/cafe-roi-calculator',
    file: 'cafe-roi-calculator.html',
    title: 'Café ROI Calculator Pakistan | Setup Cost PKR',
    description: 'Estimate coffee shop setup cost and espresso machine ROI in PKR. Edit cups, price and budget, then book a Lahore or Islamabad showroom demo.',
    h1: 'Café ROI Calculator for Coffee Shop Setup Cost in Pakistan',
    intro: 'Use this café ROI calculator to estimate monthly revenue, gross profit and equipment payback in PKR. Figures are planning estimates only, not a Coffee Machines Hub promise. Confirm machine and grinder quotes on WhatsApp +92 310 4811011.',
  },
  demo: {
    path: '/book-showroom-demo',
    file: 'book-showroom-demo.html',
    title: 'Book a Coffee Machine Demo | Lahore Islamabad',
    description: 'See commercial espresso machines at the Lahore or Islamabad showroom. Open daily 11:00 AM–11:00 PM. Book on WhatsApp +92 310 4811011.',
    h1: 'Book a Commercial Coffee Machine Demo at Our Showrooms',
    intro: 'See commercial espresso machines and grinders at the Lahore Showroom or Islamabad Showroom. Choose a day, time, café type and equipment, then send a pre-filled WhatsApp request to +92 310 4811011.',
  },
  matcher: {
    path: '/cafe-setup-matcher',
    file: 'cafe-setup-matcher.html',
    title: 'Café Setup Matcher Pakistan | Machine Pairing',
    description: 'Match a commercial espresso machine and grinder to café volume, format and burr size. Catalog pairings with a WhatsApp quote from Lahore.',
    h1: 'Café Setup Matcher for Commercial Machines and Grinders',
    intro: 'Answer four short questions and get a machine and grinder pairing from the live Coffee Machines Hub catalog, including pre-owned espresso machines and 73mm or 83mm commercial grinders. Every pairing is Price on Request.',
  },
  booking: {
    path: '/coffee-machine-service-booking',
    file: 'coffee-machine-service-booking.html',
    title: 'Book Coffee Machine Repair | Lahore Islamabad',
    description: 'Book commercial coffee machine repair or servicing in Lahore, Islamabad or Pakistan. Send machine details on WhatsApp +92 310 4811011.',
    h1: 'Book Commercial Coffee Machine Service or Repair',
    intro: 'Tell us the machine brand, model, group count, issue, city and preferred day. The form opens a pre-filled WhatsApp message to +92 310 4811011 so a technician can confirm the visit.',
  },
  warranty: {
    path: '/warranty',
    file: 'warranty.html',
    title: 'Coffee Machine Warranty Lahore & Islamabad',
    description: '6 months service warranty, free delivery and installation in Lahore and Islamabad, plus 1 staff training session on commercial machines.',
    h1: 'Warranty, Delivery and Training for Commercial Machines',
    intro: 'These are the approved commercial terms from Coffee Machines Hub. They cover the 6 months service warranty, delivery and installation, and the included staff training session.',
  },
  packages: {
    path: '/cafe-setup-packages',
    file: 'cafe-setup-packages.html',
    title: 'Café Setup Packages Pakistan | Turnkey Bars',
    description: 'Turnkey café setup packages for kiosks, mid-size cafés and high-volume bars in Pakistan. Real machines and grinders, Price on Request.',
    h1: 'Turnkey Café Setup Packages for Pakistan',
    intro: 'Three turnkey café setup packages pair real commercial espresso machines and grinders from the current catalog with the approved Coffee Machines Hub terms. Every package is Price on Request.',
  },
};

export const ROI_FAQS = [
  { question: 'What does coffee shop setup cost in Pakistan include?', answer: 'A practical setup budget usually covers the commercial espresso machine, grinder, blender if you sell cold drinks, barista tools, power protection and installation. Coffee Machines Hub quotes machines as Price on Request. Use this calculator to test cup volume and selling price in PKR before you request a written quote.' },
  { question: 'How is commercial espresso machine ROI calculated?', answer: 'Monthly revenue is daily cups × average cup price × 30. Gross profit subtracts ingredient and milk cost. Payback months equal the equipment budget divided by monthly gross profit. Edit every input; the result is an estimate, not a guaranteed return.' },
  { question: 'Can I see machines before I buy?', answer: 'Yes. Book a demo at the Lahore Showroom, 189/F, P Block, Model Town Extension, Lahore, or the Islamabad Showroom, Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Both are open daily 11:00 AM – 11:00 PM.' },
];

export const DEMO_FAQS = [
  { question: 'Where can I book a commercial espresso machine demo?', answer: 'Book a showroom demo at the Lahore Showroom, 189/F, P Block, Model Town Extension, Lahore, or the Islamabad Showroom, Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Open daily 11:00 AM – 11:00 PM.' },
  { question: 'What should I bring to a showroom demo?', answer: 'Bring your expected daily cups, menu style and any machine or grinder you already shortlisted. The team can walk you through group size, steam power and grinder pairing.' },
  { question: 'How do I confirm the demo time?', answer: 'Submit the form to open WhatsApp +92 310 4811011 with your showroom, day, time, café type and equipment of interest. The team confirms availability on WhatsApp.' },
];

export const MATCHER_FAQS = [
  { question: 'Which coffee machine is right for a small café in Pakistan?', answer: 'A kiosk or office often fits a 1-group commercial espresso machine. Most neighbourhood cafés use a 2-group machine. High-volume specialty bars usually need a 3-group machine plus a faster 83mm grinder.' },
  { question: 'Should I pair a 73mm or 83mm grinder?', answer: 'A 73mm on-demand grinder suits many 2-group café bars. An 83mm grinder is the usual pairing when daily volume is high or two baristas work the machine at peak. Confirm the exact model on the quote.' },
  { question: 'Are the recommended machines new or pre-owned?', answer: 'The matcher can recommend current catalog machines, including inspected pre-owned commercial espresso machines. Pre-owned listings are never described as brand new. Every recommendation is Price on Request.' },
];

export const BOOKING_FAQS = [
  { question: 'How do I book coffee machine servicing in Pakistan?', answer: 'Use this form to send the machine brand, model, group count, issue, city and preferred day on WhatsApp +92 310 4811011. Coffee Machines Hub services commercial espresso machines from the Lahore and Islamabad showrooms, with technician support across Pakistan.' },
  { question: 'Do you repair machines in Islamabad and Rawalpindi?', answer: 'Yes. Book Islamabad and Rawalpindi repair through this form or the Islamabad repair page. The Islamabad Showroom is at Street 2, Al Jannat Garden, Lehtrar Road, Islamabad, open daily 11:00 AM – 11:00 PM.' },
  { question: 'Is there a service warranty?', answer: 'Coffee Machines Hub provides a 6 months service warranty for commercial machines. Technicians diagnose first and quote before work starts.' },
];

export const WARRANTY_FAQS = [
  { question: 'What warranty comes with a commercial coffee machine?', answer: 'Coffee Machines Hub provides a 6 months service warranty for commercial machines. Ask the team to confirm the covered work on your invoice or service report.' },
  { question: 'Is delivery and installation free?', answer: 'Free delivery and installation apply in Lahore and Islamabad. Delivery and installation charges apply for other cities across Pakistan, including Karachi.' },
  { question: 'Is staff training included?', answer: 'Yes. Basic operational guidance plus 1 staff training session is included with commercial machine supply.' },
];

export const PACKAGE_FAQS = [
  { question: 'What is included in a café setup package?', answer: 'Each package pairs a commercial espresso machine and a commercial grinder from the current catalog, plus the approved terms: 6 months service warranty for commercial machines, free delivery and installation in Lahore and Islamabad, and basic operational guidance plus 1 staff training session.' },
  { question: 'Are package prices listed?', answer: 'No. Every package is Price on Request so the quote matches current stock, condition and configuration. Send the package name on WhatsApp +92 310 4811011 for a written quote.' },
  { question: 'Can I change the machine or grinder in a package?', answer: 'Yes. Use the café setup matcher or book a showroom demo, then ask for a tailored quote with a different group size, pre-owned machine or 73mm / 83mm grinder.' },
];

export const CAFE_PACKAGES = [
  {
    id: 'kiosk',
    name: 'Kiosk / Takeaway Setup',
    summary: 'A compact 1-group commercial espresso machine with an on-demand grinder for takeaway counters, kiosks and office pantries.',
    machineId: 'nuova-simonelli-appia-life-1-group-black',
    grinderId: 'fiorenzato-f64e',
    fit: 'Best for lower daily volume and a short counter.',
  },
  {
    id: 'mid',
    name: 'Mid-Size Café Setup',
    summary: 'A 2-group commercial espresso machine with a 73mm on-demand grinder for neighbourhood cafés and restaurants.',
    machineId: 'nuova-simonelli-appia-life-2-group-black',
    grinderId: 'anfim-73mm-on-demand',
    fit: 'Best for steady café traffic with one or two baristas.',
  },
  {
    id: 'high',
    name: 'High-Volume Specialty Café Setup',
    summary: 'A 3-group commercial espresso machine with an 83mm on-demand grinder for busy specialty bars, hotels and flagship cafés.',
    machineId: 'nuova-simonelli-appia-life-3-group-black',
    grinderId: 'mazzer-83mm-on-demand',
    fit: 'Best for high daily cups and peak-hour milk drinks.',
  },
];

export const MATCHER_OVERVIEW = [
  { title: 'Kiosk or office, under 80 cups a day', text: 'A 1-group commercial espresso machine plus a compact on-demand grinder keeps the counter short and the workflow simple.' },
  { title: 'Café or restaurant, about 80 to 250 cups a day', text: 'A 2-group commercial espresso machine with a 73mm grinder is the usual pairing for neighbourhood cafés in Pakistan.' },
  { title: 'High-volume specialty café, 250+ cups a day', text: 'A 3-group machine with an 83mm grinder keeps two baristas moving at peak. Pre-owned 2-group and 3-group machines are available when the budget is tighter.' },
];

const groupCount = (p) => {
  const blob = [p.title, p.subtitle, ...(p.tags || []), ...((p.specs || []).map((s) => s.value))].join(' ').toLowerCase();
  if (/\b3[-\s]?group\b/.test(blob)) return 3;
  if (/\b1[-\s]?group\b/.test(blob)) return 1;
  if (/\b2[-\s]?group\b/.test(blob)) return 2;
  return 0;
};

const burrSize = (p) => {
  const spec = (p.specs || []).find((s) => /burr/i.test(s.label));
  const blob = [spec && spec.value, p.title, p.subtitle, ...(p.tags || [])].join(' ');
  if (/83\s*mm/i.test(blob)) return 83;
  if (/73\s*mm/i.test(blob)) return 73;
  if (/64\s*mm/i.test(blob)) return 64;
  return 0;
};

const isMachine = (p) => p.category === 'Machines' || p.category === 'Pre-Owned';
const isGrinder = (p) => p.category === 'Grinders' && !/tamper/i.test(p.title);

export const findProduct = (products, id) => products.find((p) => p.id === id) || null;

export const matchCafeSetup = (products, answers) => {
  const volume = answers.volume || 'mid';
  const format = answers.format || 'cafe';
  const condition = answers.condition || 'either';
  const grinderPref = answers.grinder || 'any';

  let groups = volume === 'low' ? 1 : volume === 'high' ? 3 : 2;
  if (format === 'kiosk' || format === 'office') groups = Math.min(groups, volume === 'high' ? 2 : 1);
  if (format === 'cafe' && volume === 'low') groups = 1;
  if (format === 'restaurant' && volume === 'high') groups = 3;

  const wantBurr = grinderPref === '73' ? 73 : grinderPref === '83' ? 83 : (volume === 'high' || groups === 3 ? 83 : volume === 'low' ? 64 : 73);

  const machines = products.filter((p) => {
    if (!isMachine(p) || p.isDemo) return false;
    if (condition === 'new' && p.category === 'Pre-Owned') return false;
    if (condition === 'preowned' && p.category !== 'Pre-Owned') return false;
    const g = groupCount(p);
    return g === groups || (groups === 1 && g === 0 && /super-automatic|1-group/i.test(p.title));
  });

  const grinders = products.filter((p) => {
    if (!isGrinder(p) || p.isDemo) return false;
    const b = burrSize(p);
    if (wantBurr === 64) return b === 64 || b === 0 || /f64/i.test(p.title);
    return b === wantBurr || (wantBurr === 73 && b === 0);
  });

  const machine = machines.find((p) => p.isFeatured) || machines[0] || products.find((p) => isMachine(p) && !p.isDemo);
  const grinder = grinders.find((p) => p.isFeatured) || grinders[0] || products.find((p) => isGrinder(p) && !p.isDemo);

  return {
    groups,
    wantBurr,
    machine,
    grinder,
    machineAlts: machines.filter((p) => machine && p.id !== machine.id).slice(0, 3),
    grinderAlts: grinders.filter((p) => grinder && p.id !== grinder.id).slice(0, 3),
  };
};

export const productBadge = (p) => {
  if (!p) return PRICE_BADGE;
  return SHOWROOM_BADGE + ' · ' + PRICE_BADGE;
};
