import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import { PHASE1_PAGES, WARRANTY_FAQS, APPROVED_TERMS, PHONE_DISPLAY, HOURS, LAHORE_SHOWROOM, ISLAMABAD_SHOWROOM } from '../data/phase1Pages';
import Breadcrumbs from '../components/Breadcrumbs';
import { MessageCircle, Phone } from 'lucide-react';

const PAGE = PHASE1_PAGES.warranty;

const Warranty: React.FC = () => {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Warranty', path: PAGE.path }];
  useSeo({ title: PAGE.title, description: PAGE.description, path: PAGE.path, jsonLd: [breadcrumbLd(crumbs), faqLd(WARRANTY_FAQS)] });

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-32 pb-16 md:pt-40">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <Breadcrumbs items={crumbs} tone="dark" />
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">Approved commercial terms</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[0.95] mb-6">{PAGE.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{PAGE.intro}</p>
        </div>
      </div>
      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-16 space-y-12">
        <section className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
          <h2 className="font-serif text-3xl font-bold text-nomad-black mb-6">What commercial machine supply includes</h2>
          <ul className="space-y-4">
            {APPROVED_TERMS.map((term) => (
              <li key={term} className="flex gap-3 text-gray-700"><Check className="text-nomad-gold shrink-0 mt-1" size={18} /><span>{term}</span></li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-serif text-3xl font-bold text-nomad-black mb-4">Showrooms</h2>
          <p className="text-gray-600 leading-relaxed">Lahore Showroom: {LAHORE_SHOWROOM}. Islamabad Showroom: {ISLAMABAD_SHOWROOM}. {HOURS}.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://wa.me/923104811011" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
              <MessageCircle size={16} /> WhatsApp {PHONE_DISPLAY}
            </a>
            <a href="tel:+923104811011" className="inline-flex items-center gap-2 border border-nomad-black/20 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:border-nomad-gold">
              <Phone size={16} /> Call {PHONE_DISPLAY}
            </a>
          </div>
        </section>
        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          {WARRANTY_FAQS.map((f) => (
            <div key={f.question} className="border-b border-nomad-black/10 pb-5 mb-5">
              <h3 className="text-lg font-serif font-bold text-nomad-black mb-2">{f.question}</h3>
              <p className="text-gray-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
          <p className="text-gray-600">Book a technician on the <Link to="/coffee-machine-service-booking" className="text-nomad-gold underline">service booking page</Link> or review <Link to="/services" className="text-nomad-gold underline">all services</Link>.</p>
        </section>
      </div>
    </div>
  );
};

export default Warranty;
