import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { POLICY_PAGE_LIST } from '../data/policyPages';
import { PHONE_DISPLAY, WHATSAPP_NUMBER } from '../data/phase1Pages';
import { useSeo, breadcrumbLd } from '../utils/seo';
import NotFound from './NotFound';

const PolicyPage: React.FC = () => {
  const { pathname } = useLocation();
  const page = POLICY_PAGE_LIST.find((item) => item.path === pathname);
  const crumbs = page
    ? [{ name: 'Home', path: '/' }, { name: page.h1, path: page.path }]
    : [];

  useSeo(
    page
      ? {
          title: page.title,
          description: page.description,
          path: page.path,
          jsonLd: breadcrumbLd(crumbs),
        }
      : { title: 'Page Not Found', noindex: true }
  );

  if (!page) return <NotFound />;

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-32 pb-16 md:pt-40">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <Breadcrumbs items={crumbs} tone="dark" />
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">Coffee Machines Hub</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[0.95] mb-6">{page.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{page.intro}</p>
        </div>
      </div>
      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-16 space-y-10">
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-serif text-3xl font-bold text-nomad-black mb-4">{section.heading}</h2>
            <p className="text-gray-600 leading-relaxed">{section.body}</p>
          </section>
        ))}
        <section className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 flex flex-col sm:flex-row gap-4">
          <a
            href={'https://wa.me/' + WHATSAPP_NUMBER}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase"
          >
            <MessageCircle size={18} /> WhatsApp {PHONE_DISPLAY}
          </a>
          <a
            href="tel:+923104811011"
            className="inline-flex items-center justify-center gap-2 border border-nomad-black/20 px-8 py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase hover:border-nomad-gold"
          >
            <Phone size={18} /> Call {PHONE_DISPLAY}
          </a>
          <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 text-xs font-bold tracking-[0.15em] uppercase text-nomad-gold">
            Contact showrooms
          </Link>
        </section>
      </div>
    </div>
  );
};

export default PolicyPage;
