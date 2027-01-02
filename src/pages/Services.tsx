import React from 'react';
import { BRANCH_MAPS } from '../data/branchMaps';
import { Link } from 'react-router-dom';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import { SEO_ROUTES } from '../data/seoRoutes';
import { PHONE_DISPLAY, HOURS } from '../data/phase1Pages';
import Breadcrumbs from '../components/Breadcrumbs';
import { MessageCircle, Phone } from 'lucide-react';
import { whatsAppUrl } from '../utils/seo';
import CommercialBuyerGuides from '../components/guides/CommercialBuyerGuides';
import { AMC_SECTION, AMC_FAQS } from '../data/growthPages';

const SERVICE_FAQS = [
  { question: 'Do you offer free delivery and installation for coffee machines?', answer: 'Yes. Coffee Machines Hub offers free delivery and installation in Lahore and Islamabad. Delivery and installation charges apply for other cities across Pakistan, including Karachi.' },
  { question: 'Where can I book commercial espresso machine repair?', answer: 'Book Lahore repair, Islamabad and Rawalpindi repair, or use the coffee machine service booking form. WhatsApp +92 310 4811011. Showrooms are open daily 11:00 AM – 11:00 PM.' },
  { question: 'What warranty comes with commercial machines?', answer: 'Coffee Machines Hub provides a 6 months service warranty for commercial machines, plus basic operational guidance and 1 staff training session.' },
  { question: 'Can you help set up a commercial espresso machine for my café?', answer: 'Yes. We help you choose a machine and grinder for your daily volume, install the equipment in Lahore and Islamabad, and train your team.' },
  ...AMC_FAQS,
];

const HUB_LINKS = [
  { title: 'Lahore repair', path: '/espresso-machine-repair-lahore', text: 'Workshop and café support from the Lahore Showroom.' },
  { title: 'Islamabad repair', path: '/espresso-machine-repair-islamabad', text: 'Commercial espresso machine repair for Islamabad and Rawalpindi.' },
  { title: 'Service booking', path: '/coffee-machine-service-booking', text: 'Send machine details and open a WhatsApp technician request.' },
  { title: 'Warranty', path: '/warranty', text: 'Approved 6 months service warranty, delivery and training terms.' },
  { title: 'Showroom demo', path: '/book-showroom-demo', text: 'See machines at the Lahore or Islamabad showroom.' },
  { title: 'Café setup packages', path: '/cafe-setup-packages', text: 'Turnkey machine and grinder bundles, Price on Request.' },
  { title: 'Café setup bundles', path: '/cafe-setup-bundles-pakistan', text: 'Kiosk, matcha cold-bar and pre-owned café bundles, Price on Request.' },
  { title: 'Office coffee machines', path: '/office-coffee-machines-pakistan', text: 'Super-automatic and compact setups for offices, clinics and lounges.' },
  { title: 'Coffee Academy Pakistan', path: '/coffee-academy-pakistan', text: 'Hands-on barista training in Lahore. Coffee Basic Course, Rs 25,000.' },
];

const Services: React.FC = () => {
  useSeo({
    title: SEO_ROUTES.services.title,
    description: SEO_ROUTES.services.description,
    path: '/services',
    jsonLd: [
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]),
      faqLd(SERVICE_FAQS),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: 'Coffee machine installation, servicing, repair and barista training',
        provider: { '@type': 'Store', name: 'Coffee Machines Hub', url: 'https://www.coffeemachineshub.com/' },
        areaServed: { '@type': 'Country', name: 'Pakistan' },
        telephone: '+923104811011',
      },
    ],
  });

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-24 pb-10 md:pt-40 md:pb-16">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]} tone="dark" />
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">Lahore and Islamabad service hub</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[0.95] mb-6">{SEO_ROUTES.services.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{SEO_ROUTES.services.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whatsAppUrl('+923104811011', 'Hello Coffee Machines Hub, I need commercial coffee machine service or installation.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
              <MessageCircle size={16} /> WhatsApp service
            </a>
            <a href="tel:+923104811011" className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:border-nomad-gold">
              <Phone size={16} /> Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-10 md:py-16 space-y-10 md:space-y-14">
        <section>
          <h2 className="text-3xl font-serif font-bold text-nomad-black mb-4">Repair, maintenance and installation</h2>
          <p className="text-gray-600 leading-relaxed mb-4">Coffee Machines Hub services commercial espresso machines for cafés, restaurants, hotels and offices. Work includes preventive maintenance, descaling, calibration, spare parts and installation. Free delivery and installation apply in Lahore and Islamabad. Delivery and installation charges apply for other cities across Pakistan.</p>
          <p className="text-gray-600 leading-relaxed">Read the <Link to="/blogs/espresso-machine-descaling-pakistan" className="text-nomad-gold underline">descaling and servicing guide</Link>, then book a technician on <a href="https://wa.me/923104811011" target="_blank" rel="noopener noreferrer" className="text-nomad-gold underline">WhatsApp {PHONE_DISPLAY}</a> or <a href="tel:+923104811011" className="text-nomad-gold underline">call {PHONE_DISPLAY}</a>.</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            <Link to="/blogs/commercial-coffee-machine-maintenance-schedule-pakistan" className="text-nomad-black underline decoration-nomad-gold underline-offset-4">Maintenance schedule</Link>
            <Link to="/blogs/relocating-commercial-coffee-machine-new-cafe-2027" className="text-nomad-black underline decoration-nomad-gold underline-offset-4">Relocating a commercial coffee machine</Link>
            <Link to="/category/accessories" className="text-nomad-black underline decoration-nomad-gold underline-offset-4">Barista accessories and spare parts</Link>
            <Link to="/category/commercial-coffee-machines" className="text-nomad-black underline decoration-nomad-gold underline-offset-4">Commercial espresso machines</Link>
          </div>
        </section>

        <section className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {HUB_LINKS.map((item) => (
            <Link key={item.path} to={item.path} className="bg-white rounded-2xl border border-gray-100 p-4 md:p-6 hover:border-nomad-gold transition-colors">
              <h2 className="font-serif font-bold text-xl md:text-2xl text-nomad-black mb-2">{item.title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
            </Link>
          ))}
        </section>

        <section id="amc">
          <h2 className="text-3xl font-serif font-bold text-nomad-black mb-4">{AMC_SECTION.h2}</h2>
          <p className="text-gray-600 leading-relaxed mb-4">{AMC_SECTION.intro}</p>
          <ul className="space-y-2 text-gray-600">
            {AMC_SECTION.bullets.map((item) => (
              <li key={item} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-nomad-gold shrink-0" /><span>{item}</span></li>
            ))}
          </ul>
        </section>

        <section className="grid sm:grid-cols-2 gap-6">
          {BRANCH_MAPS.map((b) => (
            <div key={b.name} className="bg-white border border-nomad-black/10 rounded-2xl p-6">
              <h3 className="font-serif font-bold text-xl text-nomad-black mb-2">{b.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{b.address} · {HOURS}</p>
              <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-nomad-gold border-b border-nomad-gold pb-1">Get directions on Google Maps</a>
            </div>
          ))}
        </section>

        <CommercialBuyerGuides page="services" tone="paper" embedded />

        <section>
          <h2 className="text-3xl font-serif font-bold text-nomad-black mb-8">Coffee Machine Service FAQs</h2>
          <div className="space-y-6">
            {SERVICE_FAQS.map((f) => (
              <div key={f.question} className="border-b border-nomad-black/10 pb-6">
                <h3 className="text-lg font-serif font-bold text-nomad-black mb-2">{f.question}</h3>
                <p className="text-gray-600 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
