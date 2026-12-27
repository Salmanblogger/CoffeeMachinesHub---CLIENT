import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import { BUNDLES_PAGE, CAFE_BUNDLES, BUNDLE_FAQS } from '../data/growthPages';

const PAGE = BUNDLES_PAGE;

const CafeSetupBundles: React.FC = () => {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Café setup bundles', path: PAGE.path },
  ];
  useSeo({
    title: PAGE.title,
    description: PAGE.description,
    path: PAGE.path,
    jsonLd: [breadcrumbLd(crumbs), faqLd(BUNDLE_FAQS)],
  });

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-32 pb-16 md:pt-40">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">{PAGE.eyebrow}</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[0.95] mb-6">{PAGE.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{PAGE.intro}</p>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-16 space-y-12">
        <p className="text-gray-600">
          Manual commercial grinders start from <strong>Rs 80,000</strong>. Automatic grinders start from <strong>Rs 180,000</strong>. Every bundle below is <strong>Price on Request</strong>.
        </p>
        <section className="grid gap-8">
          {CAFE_BUNDLES.map((bundle) => {
            const wa =
              'https://wa.me/923104811011?text=' +
              encodeURIComponent(`Hello Coffee Machines Hub, I would like a quote for the ${bundle.name}.\n\nRef: cafe-setup-bundles | ${bundle.id}`);
            return (
              <article key={bundle.id} className="bg-white rounded-[2rem] border border-gray-100 p-6 md:p-8">
                <h2 className="font-serif text-3xl font-bold text-nomad-black mb-3">{bundle.name}</h2>
                <p className="text-gray-600 mb-2">{bundle.summary}</p>
                <p className="text-sm text-gray-500 mb-4">{bundle.fit} Price on Request.</p>
                <ul className="text-sm text-gray-600 space-y-1 mb-6">
                  {bundle.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
                  <MessageCircle size={16} /> WhatsApp quote
                </a>
              </article>
            );
          })}
        </section>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          {BUNDLE_FAQS.map((f) => (
            <div key={f.question} className="border-b border-nomad-black/10 pb-5 mb-5">
              <h3 className="text-lg font-serif font-bold text-nomad-black mb-2">{f.question}</h3>
              <p className="text-gray-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </section>

        <p className="text-gray-600">
          Compare catalog packages on <Link to="/cafe-setup-packages" className="text-nomad-gold underline">café setup packages</Link>, browse the{' '}
          <Link to="/shop" className="text-nomad-gold underline">shop</Link>, or read the{' '}
          <Link to="/commercial-coffee-machine-prices-pakistan" className="text-nomad-gold underline">2026 price guide</Link>.
        </p>
      </div>
    </div>
  );
};

export default CafeSetupBundles;
