import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import { OFFICE_PAGE, OFFICE_POINTS, OFFICE_FAQS } from '../data/growthPages';

const PAGE = OFFICE_PAGE;
const WA =
  'https://wa.me/923104811011?text=' +
  encodeURIComponent(
    'Hello Coffee Machines Hub, I would like an office or corporate coffee machine setup quote.\n\nRef: office-coffee-machines-pakistan | Quote'
  );

const OfficeCoffeeMachines: React.FC = () => {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Office coffee machines', path: PAGE.path },
  ];
  useSeo({
    title: PAGE.title,
    description: PAGE.description,
    path: PAGE.path,
    jsonLd: [
      breadcrumbLd(crumbs),
      faqLd(OFFICE_FAQS),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: PAGE.h1,
        serviceType: 'Office and corporate commercial coffee machine setup',
        provider: { '@type': 'Store', name: 'Coffee Machines Hub', url: 'https://www.coffeemachineshub.com/' },
        areaServed: { '@type': 'Country', name: 'Pakistan' },
        telephone: '+923104811011',
      },
    ],
  });

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-32 pb-16 md:pt-40">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">{PAGE.eyebrow}</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[0.95] mb-6">{PAGE.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{PAGE.intro}</p>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
            <MessageCircle size={16} /> WhatsApp consultation
          </a>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-16 space-y-14">
        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">What office setups include</h2>
          <ul className="space-y-3 text-gray-600">
            {OFFICE_POINTS.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-nomad-gold shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
          <h2 className="text-2xl font-serif font-bold text-nomad-black mb-3">Showrooms and consultation</h2>
          <p className="text-gray-600 leading-relaxed">
            Visit the Lahore Showroom at 189/F, P Block, Model Town Extension, Lahore, or the Islamabad Showroom at Street 2, Al Jannat Garden, Lehtrar Road, Islamabad. Both are open daily 11:00 AM – 11:00 PM. Commercial machines are Price on Request.
          </p>
        </section>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          {OFFICE_FAQS.map((f) => (
            <div key={f.question} className="border-b border-nomad-black/10 pb-5 mb-5">
              <h3 className="text-lg font-serif font-bold text-nomad-black mb-2">{f.question}</h3>
              <p className="text-gray-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </section>

        <p className="text-gray-600">
          See <Link to="/services" className="text-nomad-gold underline">services</Link>,{' '}
          <Link to="/cafe-setup-bundles-pakistan" className="text-nomad-gold underline">café setup bundles</Link> and{' '}
          <Link to="/commercial-coffee-machines-lahore" className="text-nomad-gold underline">Lahore commercial machines</Link>.
        </p>
      </div>
    </div>
  );
};

export default OfficeCoffeeMachines;
