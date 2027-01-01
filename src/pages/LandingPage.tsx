import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { landingByBrandSlug, landingByPath } from '../data/landingPages';
import { isDemoProduct } from '../data/productContent';
import { useSeo, breadcrumbLd, faqLd, whatsAppUrl } from '../utils/seo';
import { branchCityForLanding, branchStoreLd, SHOWROOM_BRANCHES } from '../data/branchJsonLd';
import NotFound from './NotFound';
import CommercialBuyerGuides from '../components/guides/CommercialBuyerGuides';
import Breadcrumbs from '../components/Breadcrumbs';

const LandingPage: React.FC = () => {
  const { pathname } = useLocation();
  const { slug } = useParams();
  const page = slug ? landingByBrandSlug(slug) : landingByPath(pathname);
  const { products, siteContent } = useStore();

  const crumbs = page
    ? [{ name: 'Home', path: '/' }, ...(page.path.startsWith('/brands/') ? [{ name: 'Shop', path: '/shop' }] : []), { name: page.h1, path: page.path }]
    : [];

  useSeo(page ? {
    title: page.title,
    description: page.description,
    path: page.path,
    image: page.image,
    jsonLd: [
      breadcrumbLd(crumbs),
      faqLd(page.faqs),
      ...((page.id === 'lahore' || page.id === 'islamabad') && branchStoreLd(page.id) ? [branchStoreLd(page.id)] : []),
      ...((page.id === 'repair-lahore' || page.id === 'repair-islamabad') ? [{
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: page.h1,
        url: 'https://www.coffeemachineshub.com' + page.path,
        serviceType: 'Commercial espresso machine repair and servicing',
        provider: { '@id': SHOWROOM_BRANCHES[branchCityForLanding(page.id) || 'lahore'].schemaId },
        areaServed: page.id === 'repair-islamabad' ? ['Islamabad', 'Rawalpindi'] : 'Lahore',
        telephone: '+923104811011',
      }] : []),
    ],
  } : { title: 'Page Not Found', noindex: true });

  if (!page) return <NotFound />;

  const matches = products.filter((p) => {
    if (!page.productFilter) return false;
    if (page.productFilter.brand && p.brand !== page.productFilter.brand) return false;
    if (page.productFilter.category && p.category !== page.productFilter.category && !(page.productFilter.category === 'Machines' && p.category === 'Pre-Owned')) return false;
    return true;
  });
  const realProducts = matches.filter((p) => !isDemoProduct(p)).slice(0, 6);
  const catalogNames = matches.filter((p) => isDemoProduct(p)).slice(0, 8);
  const wa = whatsAppUrl(siteContent.contact?.phone, page.whatsapp);

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-32 pb-12 md:pt-40 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-40 pattern-cubes" aria-hidden="true"></div>
        <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
          <Breadcrumbs items={crumbs} tone="dark" />
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">{page.eyebrow}</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[1.08] mb-6">{page.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{page.intro}</p>
          {page.summary && (
            <p className="text-white/80 text-base md:text-lg max-w-3xl leading-relaxed mt-4">{page.summary}</p>
          )}
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
              <MessageCircle size={16} /> {page.ctaLabel || 'WhatsApp quote'}
            </a>
            <Link to="/shop" className="inline-flex items-center border border-white/30 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:border-nomad-gold hover:text-nomad-gold">Browse shop</Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-10 md:py-20 space-y-10 md:space-y-14">
        {page.address && (
          <section className="bg-white rounded-2xl border border-gray-100 p-5 md:p-8">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-nomad-black mb-3">{branchCityForLanding(page.id) === 'lahore' ? 'Lahore Showroom' : branchCityForLanding(page.id) === 'islamabad' ? 'Islamabad Showroom' : 'Showroom'}</h2>
            <p className="text-gray-600 flex gap-2"><MapPin size={18} className="text-nomad-gold shrink-0 mt-1" />{page.address}</p>
            {(page.id === 'lahore' || page.id === 'islamabad' || page.id === 'repair-lahore' || page.id === 'repair-islamabad') && (
              <p className="text-gray-600 mt-3">Open daily 11:00 AM – 11:00 PM · WhatsApp +92 310 4811011</p>
            )}
            <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
              {page.mapUrl && (
                <a href={page.mapUrl} target="_blank" rel="noopener noreferrer" className="col-span-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-nomad-black px-5 py-2 text-sm font-semibold text-white hover:bg-nomad-gold hover:text-nomad-black transition-colors"><MapPin size={16} aria-hidden="true" /> Get directions</a>
              )}
              <a href="tel:+923104811011" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-nomad-black/15 px-5 py-2 text-sm font-semibold text-nomad-black hover:border-nomad-gold transition-colors"><Phone size={16} aria-hidden="true" /> Call showroom</a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-nomad-black/15 px-5 py-2 text-sm font-semibold text-nomad-black hover:border-nomad-gold transition-colors"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
            </div>
            {page.mapUrl && (
              <iframe
                title={page.h1 + ' map'}
                src={page.mapUrl.includes('Islamabad') ? 'https://maps.google.com/maps?q=Coffee%20Machines%20Hub%20Islamabad&z=16&output=embed' : 'https://maps.google.com/maps?q=Coffee%20Machines%20Hub%20Lahore&z=16&output=embed'}
                className="mt-6 w-full h-64 rounded-2xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </section>
        )}

        {(page.id === 'grinders-pakistan' || page.id === 'prices-2027' || page.id === 'repair-lahore' || page.id === 'repair-islamabad') && (
          <CommercialBuyerGuides page={page.id} tone="paper" embedded />
        )}

        {page.sections.map((section) => (
          <section key={section.h2}>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-4">{section.h2}</h2>
            {section.paragraphs?.map((p) => <p key={p} className="text-gray-600 leading-relaxed mb-4">{p}</p>)}
            {section.bullets && (
              <ul className="space-y-2 text-gray-600">
                {section.bullets.map((b) => <li key={b} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-nomad-gold shrink-0"></span><span>{b}</span></li>)}
              </ul>
            )}
            {section.links && (
              <p className="mt-4 flex flex-wrap gap-3">
                {section.links.map((link) => (
                  <Link key={link.path} to={link.path} className="px-4 py-2 rounded-full border border-nomad-black/10 text-sm hover:border-nomad-gold hover:text-nomad-gold">{link.label}</Link>
                ))}
              </p>
            )}
            {section.table && (
              <div className="overflow-x-auto mt-4">
                <table className="w-full text-left text-sm bg-white rounded-2xl overflow-hidden">
                  <thead className="bg-nomad-black text-nomad-paper">
                    <tr>{section.table.head.map((h) => <th key={h} className="px-4 py-3 font-bold">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row[0]} className="border-t border-gray-100">
                        {row.map((cell) => <td key={cell} className="px-4 py-3 text-gray-700">{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        {realProducts.length > 0 && (
          <section>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Available listings</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {realProducts.map((product) => (
                <div key={product.id} className="[&_.fade-up-init]:opacity-100 [&_.fade-up-init]:translate-y-0">
                  <ProductCard product={product} variant="poster" />
                </div>
              ))}
            </div>
          </section>
        )}

        {catalogNames.length > 0 && (
          <section>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-nomad-black mb-4">Models we can quote</h2>
            <p className="text-gray-600 mb-4">These catalog models are available to quote. Photos and full listings are added as stock is confirmed. Message WhatsApp for price and availability.</p>
            <ul className="grid sm:grid-cols-2 gap-2 text-gray-700">
              {catalogNames.map((p) => <li key={p.id}>{p.title}{p.category === 'Pre-Owned' ? ' · Pre-Owned' : ''}</li>)}
            </ul>
          </section>
        )}

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          <div className="space-y-6">
            {page.faqs.map((f) => (
              <div key={f.question} className="border-b border-nomad-black/10 pb-5">
                <h3 className="text-lg font-serif font-bold text-nomad-black mb-2">{f.question}</h3>
                <p className="text-gray-600 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-serif font-bold text-nomad-black mb-4">Related pages</h2>
          <div className="flex flex-wrap gap-3">
            {page.related.map((r) => (
              <Link key={r.path} to={r.path} className="px-4 py-2 rounded-full border border-nomad-black/10 text-sm hover:border-nomad-gold hover:text-nomad-gold">{r.label}</Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default LandingPage;
