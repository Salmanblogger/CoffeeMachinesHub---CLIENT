import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { useSeo, breadcrumbLd, whatsAppUrl } from '../utils/seo';
import { SEO_ROUTES } from '../data/seoRoutes';
import { BRANCH_MAPS } from '../data/branchMaps';
import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

const BRANDS = ['La Marzocco', 'Nuova Simonelli', 'Victoria Arduino', 'Faema', 'Sanremo', 'Rancilio', 'Mahlkönig', 'Fiorenzato', 'PUQpress'];

const WHAT_WE_DO = [
  { title: 'Supply', text: 'Commercial espresso machines, automatic coffee grinders, commercial blenders and barista equipment, plus pre-owned machines that are inspected, serviced and calibrated.' },
  { title: 'Install', text: 'Free Delivery & Installation in Lahore and Islamabad, so your equipment is set up and ready to use.' },
  { title: 'Train & calibrate', text: 'Barista training and machine calibration, so your team gets consistent results from day one.' },
  { title: 'Service', text: 'Technical support and servicing across Pakistan, including descaling and repairs.' },
];

const WHY = [
  { title: 'Five years of experience', text: 'Five years as a leading supplier of Italian commercial coffee machines in Lahore.' },
  { title: '300+ cafés and restaurants', text: 'We have successfully delivered equipment to 300+ cafés and restaurants.' },
  { title: 'Italian commercial brands', text: 'Commercial machines and grinders from brands such as La Marzocco, Sanremo, Nuova Simonelli, Victoria Arduino, Faema, Rancilio, Mahlkönig and Fiorenzato.' },
  { title: 'Support after the sale', text: 'Free Delivery & Installation in Lahore and Islamabad, with technical support and servicing across Pakistan.' },
];

const About: React.FC = () => {
  const { siteContent } = useStore();
  const content = siteContent.about;
  const wa = whatsAppUrl(siteContent.contact?.phone, "Hi, I'd like to know more about Coffee Machines Hub.");

  useSeo({
    title: SEO_ROUTES.about.title,
    description: SEO_ROUTES.about.description,
    path: '/about',
    jsonLd: breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]),
  });

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="pt-32 md:pt-40 pb-16 md:pb-24 container mx-auto px-6 md:px-12 max-w-7xl">

        <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]} />
        {/* HERO */}
        <div className="text-center mb-12 md:mb-20 fade-up">
          <h1 className="font-serif font-bold mb-6 md:mb-8 text-nomad-black">
            <span className="block font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4 md:mb-6">About Coffee Machines Hub</span>
            <span className="block text-4xl md:text-6xl lg:text-7xl leading-[0.95]">Coffee Machine Supplier in Lahore, Pakistan</span>
          </h1>
          <div className="w-16 md:w-24 h-1 bg-nomad-gold mx-auto mb-6 md:mb-8 opacity-50"></div>
          <p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            For five years, Coffee Machines Hub has been a leading supplier of Italian commercial coffee machines in Lahore. We have successfully delivered equipment to 300+ cafés and restaurants.
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-24">
          {[
            { v: '5 Years', l: 'Leading supplier of Italian commercial coffee machines in Lahore' },
            { v: '300+', l: 'Cafés & restaurants supplied with equipment' },
            { v: '2 Showrooms', l: 'Lahore & Islamabad' },
            { v: 'Free', l: 'Delivery & installation in Lahore and Islamabad' },
          ].map((s) => (
            <div key={s.v} className="bg-nomad-black text-nomad-paper rounded-2xl md:rounded-3xl p-5 md:p-8 text-center border border-nomad-gold/20">
              <p className="font-serif text-3xl md:text-5xl text-nomad-gold font-bold mb-2 leading-none">{s.v}</p>
              <p className="text-xs md:text-sm text-nomad-paper/80">{s.l}</p>
            </div>
          ))}
        </div>

        {/* FEATURE IMAGE */}
        <div className="w-full aspect-video md:h-[60vh] overflow-hidden rounded-[2rem] md:rounded-[3rem] mb-16 md:mb-24 shadow-2xl">
          <img src={content.heroImage} alt="Commercial espresso machines and barista equipment at Coffee Machines Hub" className="w-full h-full object-cover" loading="lazy" />
        </div>

        {/* STORY */}
        <section className="max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Our Story</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-nomad-black leading-tight">Five years supplying Italian commercial coffee machines</h2>
          <div className="text-gray-600 leading-relaxed space-y-4 text-base md:text-lg">
            <p>Coffee Machines Hub is a Lahore-based supplier of commercial coffee equipment. For five years, we have been a leading supplier of Italian commercial coffee machines in Lahore.</p>
            <p>We have successfully delivered equipment to 300+ cafés and restaurants. Today we serve customers from two showrooms, in Model Town Extension, Lahore and on Lehtrar Road, Islamabad, with technical support and servicing across Pakistan.</p>
          </div>
        </section>

        {/* WHAT WE DO */}
        <section className="mb-16 md:mb-24">
          <div className="text-center mb-10">
            <span className="text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-3 block">What We Do</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-nomad-black">Supply, install, train and service</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHAT_WE_DO.map((w, i) => (
              <div key={w.title} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                <span className="text-nomad-gold/40 font-serif text-4xl font-bold">0{i + 1}</span>
                <h3 className="font-bold text-nomad-black text-lg mt-3 mb-2">{w.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{w.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* WHO WE SERVE + BRANDS */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 md:mb-24">
          <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-gray-100 shadow-sm">
            <span className="text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-3 block">Who We Serve</span>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-4">Cafés, restaurants, hotels and offices</h2>
            <p className="text-gray-600 leading-relaxed mb-6">We equip cafés, restaurants, hotels and offices with commercial coffee machines, grinders, blenders and barista equipment matched to their daily volume.</p>
            <ul className="flex flex-wrap gap-2">
              {['Cafés', 'Restaurants', 'Hotels', 'Offices'].map((w) => (
                <li key={w} className="px-4 py-2 rounded-full bg-nomad-paper text-nomad-black text-xs font-bold uppercase tracking-widest">{w}</li>
              ))}
            </ul>
          </div>
          <div className="bg-nomad-black text-nomad-paper p-8 md:p-12 rounded-[2rem]">
            <span className="text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-3 block">Brands We Supply</span>
            <h2 className="text-2xl md:text-4xl font-serif font-bold mb-6">Commercial brands you can rely on</h2>
            <ul className="flex flex-wrap gap-2">
              {BRANDS.map((b) => {
                const href = b === 'La Marzocco' ? '/brands/la-marzocco' : b === 'Nuova Simonelli' ? '/brands/nuova-simonelli' : b === 'Rancilio' ? '/brands/rancilio' : '';
                return (
                  <li key={b} className="px-4 py-2 rounded-full border border-nomad-gold/40 text-sm">
                    {href ? <Link to={href} className="hover:text-nomad-gold">{b}</Link> : b}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="mb-16 md:mb-24">
          <div className="text-center mb-10">
            <span className="text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-3 block">Why Choose Us</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-nomad-black">Why Coffee Machines Hub</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY.map((w) => (
              <div key={w.title} className="flex gap-4 bg-white p-6 rounded-2xl border border-gray-100">
                <span className="w-2 rounded-full bg-nomad-gold flex-shrink-0"></span>
                <div>
                  <h3 className="font-bold text-nomad-black mb-1">{w.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{w.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BRANCHES */}
        <section className="mb-16 md:mb-24">
          <div className="text-center mb-10">
            <span className="text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-3 block">Visit Us</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-nomad-black">Our showrooms</h2>
            <p className="text-gray-500 mt-3 text-sm">Open daily 11:00 AM – 11:00 PM</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {BRANCH_MAPS.map((b) => (
              <div key={b.name} className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="font-serif font-bold text-xl text-nomad-black mb-2">{b.name}</h3>
                <p className="text-gray-600 text-sm mb-4 flex gap-2"><MapPin size={16} className="text-nomad-gold flex-shrink-0 mt-0.5" />{b.address}</p>
                <a href={b.mapUrl} target="_blank" rel="noreferrer" className="text-xs font-bold uppercase tracking-widest text-nomad-gold hover:underline">View on Google Maps</a>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-nomad-black text-nomad-paper rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-nomad-gold/20 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 relative">Find the right equipment for your business</h2>
          <p className="text-nomad-paper/70 max-w-2xl mx-auto mb-8 relative">Browse our commercial coffee machines, grinders, blenders and barista equipment, or message us on WhatsApp for a quote.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative">
            <Link to="/shop" className="inline-flex items-center justify-center bg-nomad-gold text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-nomad-black transition-colors">Shop equipment <ArrowRight size={16} className="ml-2" /></Link>
            <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center border border-white/30 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:border-nomad-gold hover:text-nomad-gold transition-colors"><MessageCircle size={16} className="mr-2" />WhatsApp +923104811011</a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
