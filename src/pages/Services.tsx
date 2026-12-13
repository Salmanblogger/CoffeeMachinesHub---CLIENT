import React from 'react';
import { BRANCH_MAPS } from '../data/branchMaps';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Check } from 'lucide-react';
import { useSeo, breadcrumbLd, faqLd } from '../utils/seo';
import { SEO_ROUTES } from '../data/seoRoutes';

const SERVICE_FAQS = [
  { question: 'Do you offer free delivery and installation for coffee machines?', answer: 'Yes. Coffee Machines Hub offers free delivery and installation in Lahore and Islamabad. We also support customers across Pakistan, including Karachi, with delivery and technical guidance.' },
  { question: 'How often should I descale a commercial espresso machine in Pakistan?', answer: 'Pakistani tap water is often hard. Unless you use a filter or softener, untreated water can scale commercial machines within weeks, so fit a water filter and book regular technician descaling. Always follow your machine manual.' },
  { question: 'Can you help set up a commercial espresso machine for my café?', answer: 'Yes. We help you choose a machine and grinder for your daily volume, check power and plumbing, install the machine and train your baristas.' },
  { question: 'Do you provide barista training in Lahore?', answer: 'Yes. We train café and office teams on dosing, tamping, milk steaming and daily machine care so every drink is consistent.' },
];

const Services: React.FC = () => {
  const { siteContent } = useStore();
  const content = siteContent.services;
  
  // Fallback if list is empty in DB
  const points = content.section1List || ["Free Delivery & Installation in Lahore and Islamabad", "Machine Selection & Setup", "Volume Pricing for Businesses"];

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
        serviceType: 'Coffee machine installation, servicing and barista training',
        provider: { '@type': 'Store', name: 'Coffee Machines Hub', url: 'https://www.coffeemachineshub.com/' },
        areaServed: { '@type': 'Country', name: 'Pakistan' },
      },
    ],
  });

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      
      {/* 1. HERO SECTION */}
      <div className="pt-32 md:pt-40 pb-12 md:pb-20 container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="text-center mb-16 md:mb-32 fade-up">
            <h1 className="font-serif font-bold mb-6 md:mb-8 text-nomad-black">
                <span className="block font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4 md:mb-6">Coffee Machine Repair, Installation &amp; Barista Training in Lahore</span>
                <span className="block text-4xl md:text-7xl lg:text-8xl whitespace-pre-line leading-[0.9]">{content.heroTitle}</span>
            </h1>
            <p className="text-base md:text-2xl font-serif italic text-gray-500 max-w-2xl mx-auto leading-relaxed px-4">
                {content.heroSubtitle}
            </p>
        </div>

        {/* Feature Image */}
        <div className="w-full aspect-video md:h-[70vh] overflow-hidden rounded-[2rem] md:rounded-[4rem] mb-20 md:mb-32 shadow-2xl fade-up relative group">
           <img 
             src={content.heroImage} 
             alt="Barista using a commercial espresso machine installed by Coffee Machines Hub" 
             className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
           />
           <div className="absolute inset-0 bg-black/10"></div>
        </div>

        {/* 2. WHOLESALE (Left Image, Right Text) */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 mb-24 md:mb-48 fade-up">
           <div className="w-full lg:w-1/2 relative">
             <div className="aspect-[4/5] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-xl relative z-10">
                <img src={content.section1Image} alt="Commercial coffee machine and grinder setup for a café" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
             </div>
             {/* Decorative Element */}
             <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-nomad-gold/10 rounded-full blur-2xl -z-10"></div>
           </div>
           
           <div className="w-full lg:w-1/2">
             <span className="text-nomad-gold text-5xl md:text-8xl font-serif font-bold opacity-20 block mb-4 md:mb-6 select-none">01</span>
             <h2 className="text-3xl md:text-5xl font-serif font-bold text-nomad-black mb-4 md:mb-6 leading-tight">
                {content.section1Title}
             </h2>
             <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8 md:mb-10">
               {content.section1Text}
             </p>
             
             <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10">
                {points.map((point, idx) => (
                    <li key={idx} className="flex items-center text-xs md:text-sm font-bold uppercase tracking-wider text-nomad-black">
                        <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-nomad-gold flex items-center justify-center mr-3 md:mr-4 text-white shrink-0">
                            <Check size={10} strokeWidth={4} />
                        </div>
                        {point}
                    </li>
                ))}
             </ul>
             
             <Link to="/contact" className="inline-flex items-center text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] border-b-2 border-nomad-black pb-2 hover:text-nomad-gold hover:border-nomad-gold transition-colors">
               Get a Café Equipment Quote
             </Link>
           </div>
        </div>

        {/* 3. TRAINING (Right Image, Left Text) */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-24 mb-24 md:mb-48 fade-up">
           <div className="w-full lg:w-1/2 relative">
             <div className="aspect-[4/5] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-xl relative z-10">
                <img src={content.section2Image} alt="Barista training on an espresso machine in Lahore" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
             </div>
           </div>
           
           <div className="w-full lg:w-1/2">
             <span className="text-nomad-black text-5xl md:text-8xl font-serif font-bold opacity-10 block mb-4 md:mb-6 select-none">02</span>
             <h2 className="text-3xl md:text-5xl font-serif font-bold text-nomad-black mb-4 md:mb-6 leading-tight">
                {content.section2Title}
             </h2>
             <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8 md:mb-10">
               {content.section2Text}
             </p>
             <Link to="/contact" className="bg-nomad-black text-white px-8 py-4 md:px-10 md:py-4 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] hover:bg-nomad-gold transition-all shadow-lg hover:shadow-xl">
               Schedule Training
             </Link>
           </div>
        </div>

        {/* 4. TECH SUPPORT CARD */}
        <div className="bg-white rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 lg:p-20 shadow-sm border border-gray-100 fade-up relative overflow-hidden">
           <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-nomad-gold/5 rounded-full blur-[100px] pointer-events-none"></div>
           
           <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-20 relative z-10">
               <div className="w-full lg:w-1/2 order-2 lg:order-1">
                   <span className="text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Peace of Mind</span>
                   <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 md:mb-6 text-nomad-black">
                       {content.section3Title || "Equipment Sourcing & Tech Support"}
                   </h2>
                   <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8 md:mb-10">
                       {content.section3Text || "Your machine is the heart of your operation. We help you choose the right equipment and our technicians support installation, servicing and repairs to keep downtime to a minimum."}
                   </p>
                   <Link to="/category/commercial-coffee-machines" className="text-[10px] md:text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 hover:text-nomad-gold hover:border-nomad-gold transition-colors">
                       View Equipment Catalog
                   </Link>
               </div>
               <div className="w-full lg:w-1/2 order-1 lg:order-2">
                   <div className="relative">
                        <img 
                            src={content.section3Image || "https://images.unsplash.com/photo-1522923985141-860e65383563?auto=format&fit=crop&q=80&w=800"} 
                            alt="Technician servicing an espresso machine" 
                            className="rounded-[1.5rem] md:rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700 w-full object-cover aspect-[4/3]" 
                        />
                   </div>
               </div>
           </div>
        </div>

      </div>

      {/* FAQ: service and maintenance questions */}
      <section className="container mx-auto px-6 md:px-12 max-w-4xl pb-24 md:pb-32">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-nomad-black mb-8 md:mb-12">Coffee Machine Service &amp; Installation FAQs</h2>
        <div className="space-y-6">
          {SERVICE_FAQS.map(f => (
            <div key={f.question} className="border-b border-nomad-black/10 pb-6">
              <h3 className="text-lg md:text-xl font-serif font-bold text-nomad-black mb-2">{f.question}</h3>
              <p className="text-gray-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-gray-600">
          Read our guide to <Link to="/blogs/espresso-machine-water-filtration-descaling-pakistan" className="text-nomad-gold underline">descaling and water filtration for espresso machines in Pakistan</Link>, or <Link to="/contact" className="text-nomad-gold underline">contact us</Link> to book a technician.
        </p>
        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {BRANCH_MAPS.map(b => (
            <div key={b.name} className="bg-white border border-nomad-black/10 rounded-2xl p-6">
              <h3 className="font-serif font-bold text-xl text-nomad-black mb-2">{b.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{b.address} · Open daily 11:00 AM – 11:00 PM</p>
              <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-nomad-gold hover:text-nomad-black border-b border-nomad-gold pb-1 hover:border-nomad-black transition-colors">Get directions on Google Maps</a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;