// Honest policy pages. They only restate approved commercial terms and contact
// facts. Do not invent return windows, shipping SLAs or legal boilerplate.

export const POLICY_PAGES = {
  shipping: {
    path: '/shipping-policy',
    file: 'shipping-policy.html',
    title: 'Shipping & Installation | Coffee Machines Hub',
    description: 'Free delivery and installation in Lahore and Islamabad. Nationwide delivery for other cities. WhatsApp +92 310 4811011 to confirm timing.',
    h1: 'Shipping, Delivery & Installation',
    intro: 'Coffee Machines Hub delivers commercial coffee machines, grinders, blenders and barista equipment across Pakistan. Free Delivery & Installation applies in Lahore and Islamabad.',
    sections: [
      {
        heading: 'Lahore and Islamabad',
        body: 'Free Delivery & Installation in Lahore and Islamabad. Our team delivers the equipment and installs it so the machine is ready for service. Showrooms are open daily 11:00 AM – 11:00 PM.',
      },
      {
        heading: 'Other cities',
        body: 'We deliver nationwide, including Karachi. Delivery and installation charges apply outside Lahore and Islamabad. Message WhatsApp +92 310 4811011 with the model and city for timing and a written quote.',
      },
      {
        heading: 'Before delivery day',
        body: 'Commercial machines need a dedicated power supply, a water inlet and a drain. Send photos of the electrical panel, water point and counter on WhatsApp so we can check the site before dispatch.',
      },
    ],
  },
  returns: {
    path: '/returns-exchange',
    file: 'returns-exchange.html',
    title: 'Returns & Exchange | Coffee Machines Hub',
    description: 'Ask Coffee Machines Hub about returns or exchange for commercial coffee equipment. WhatsApp +92 310 4811011 with the model, invoice and photos.',
    h1: 'Returns & Exchange',
    intro: 'Commercial equipment is quoted and supplied to order. If you need to discuss a return or exchange, contact the showroom team with the model, invoice and photos before sending anything back.',
    sections: [
      {
        heading: 'How to ask',
        body: 'WhatsApp or call +92 310 4811011, or visit the Lahore or Islamabad showroom. Include the product name, invoice or quote reference, and a short description of the issue.',
      },
      {
        heading: 'Pre-owned machines',
        body: 'Pre-owned machines are inspected, serviced, descaled and calibrated before handover. Ask for a condition report and photos before you buy. Condition questions after delivery are handled case by case with the technician team.',
      },
      {
        heading: 'Warranty work',
        body: 'Commercial machines include a 6 months service warranty. Warranty diagnosis and repair are booked separately from a return request. See the warranty page or book a technician.',
      },
    ],
  },
  privacy: {
    path: '/privacy-policy',
    file: 'privacy-policy.html',
    title: 'Privacy Policy | Coffee Machines Hub',
    description: 'How Coffee Machines Hub uses enquiry details from the contact form, WhatsApp and showroom bookings. Questions: +92 310 4811011.',
    h1: 'Privacy Policy',
    intro: 'Coffee Machines Hub uses the details you send so we can reply about commercial coffee equipment, quotes, demos and service.',
    sections: [
      {
        heading: 'What we collect',
        body: 'The contact form asks for your name, email and message. Demo, service and quote forms collect the details needed to reply, such as city, machine model and preferred time. WhatsApp messages stay on WhatsApp.',
      },
      {
        heading: 'How we use it',
        body: 'We use enquiry details to answer questions, prepare quotes, book showroom demos and arrange service. We do not sell customer lists.',
      },
      {
        heading: 'Questions',
        body: 'To ask what we hold about an enquiry, email coffeemachineshub@gmail.com or WhatsApp +92 310 4811011.',
      },
    ],
  },
  terms: {
    path: '/terms-of-service',
    file: 'terms-of-service.html',
    title: 'Terms of Service | Coffee Machines Hub',
    description: 'Commercial equipment terms: Price on Request quotes, 6 months service warranty, and free delivery and installation in Lahore and Islamabad.',
    h1: 'Terms of Service',
    intro: 'Coffee Machines Hub supplies commercial coffee machines, grinders, blenders and barista equipment for cafés, restaurants, hotels and offices. Home machines are not sold on this site.',
    sections: [
      {
        heading: 'Quotes and prices',
        body: 'Catalog machines and most equipment are Price on Request. A written WhatsApp quote confirms the model, finish, condition and current price. Do not treat a website listing as a fixed checkout price.',
      },
      {
        heading: 'Approved commercial terms',
        body: '6 months service warranty for commercial machines. Free Delivery & Installation in Lahore and Islamabad. Delivery and installation charges apply for other cities. Basic operational guidance plus 1 staff training session is included with commercial machine supply.',
      },
      {
        heading: 'Pre-owned equipment',
        body: 'Pre-owned machines are labelled Pre-Owned. They are inspected, serviced, descaled and calibrated before handover. They are not described as brand new.',
      },
    ],
  },
};

export const POLICY_PAGE_LIST = Object.values(POLICY_PAGES);
