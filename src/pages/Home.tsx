
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import SearchSuggest from '../components/SearchSuggest';
import WhyChooseUs from '../components/WhyChooseUs';
import GoogleReviews from '../components/GoogleReviews';
import Consultation from '../components/Consultation';
import { useStore } from '../context/StoreContext';
import { ArrowRight, Search, Quote } from 'lucide-react';
import { Product } from '../types';
import { useSeo, DEFAULT_TITLE, DEFAULT_DESCRIPTION, whatsAppUrl } from '../utils/seo';
import { isQuoteProduct } from '../data/defaultProducts';
import { productImageAlt } from '../data/productContent';
import { BEST_SELLER_IDS, ESSENTIALS_IDS, productsByIds } from '../data/homeCatalog';
import CommercialBuyerGuides from '../components/guides/CommercialBuyerGuides';
import CafePlanningTools from '../components/CafePlanningTools';

const Home: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
      return () => clearTimeout(timer);
    }
  }, [location.hash, location.key]);
  const navigate = useNavigate();
  const { products, siteContent, testimonials, categories, dataLoading, publishedBlogPosts } = useStore();

  useSeo({ title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: '/' });

  useEffect(() => {
    if (testimonials.length > 0) {
        const interval = setInterval(() => {
            setActiveTestimonial(prev => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(interval);
    }
  }, [testimonials]);

  // Handle Hero Visibility on Scroll to ensure Footer Reveal works
  useEffect(() => {
    const handleScroll = () => {
        const hero = document.getElementById('home-hero');
        if (hero) {
            // Hide hero when we scroll past 120% of viewport to ensure it doesn't block the footer (z-index conflict)
            if (window.scrollY > window.innerHeight * 1.2) {
                hero.style.opacity = '0';
                hero.style.visibility = 'hidden'; // Ensure it doesn't take clicks or block view
            } else {
                hero.style.opacity = '1';
                hero.style.visibility = 'visible';
            }
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial check
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const latestGuides = [...publishedBlogPosts]
    .sort((a, b) => {
      const aTime = Date.parse(a.isoDate || a.dateModified || a.date) || 0;
      const bTime = Date.parse(b.isoDate || b.dateModified || b.date) || 0;
      return bTime - aTime;
    })
    .slice(0, 4);
  const trendingTerms = siteContent.home.trendingTags || ['Espresso Machines', 'Commercial', 'Grinders', 'Accessories'];
  const marqueeText = siteContent.home.marqueeText || "Commercial Coffee Machines • Commercial Espresso Machines • Automatic Coffee Grinders • Barista Equipment • Technical Support Across Pakistan";
  const contactWhatsApp = whatsAppUrl(siteContent.contact?.phone, "Hi, I'm looking for a coffee machine. Can you help me choose?");
  
  // Best Sellers: explicit machine list. The previous filter used the Admin
  // category title, which is "Commercial Coffee Machines" on the live site,
  // while catalog machines use category "Machines".
  const machineProducts = productsByIds(products, BEST_SELLER_IDS);
  // Essentials: photographed Coffee Tools & Accessories only.
  const favoriteProducts = productsByIds(products, ESSENTIALS_IDS).filter(
    (p) => (p.category || '').trim().toLowerCase() === 'accessories'
  );
  
  const hero = siteContent?.hero;
  const homeText = siteContent?.home;

  return (
    <div className="w-full">
      
      {/* 1. HERO SECTION (Fixed Stagnant Background) */}
      <div className="relative w-full h-screen min-h-[600px]">
          <section 
            id="home-hero"
            className="fixed top-0 left-0 w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-nomad-black z-0 pointer-events-none md:pointer-events-auto transition-opacity duration-500"
          >
            {/* Same background as the category page header (/category/commercial-coffee-machines):
                dark brown with the subtle cube pattern and a soft gold glow. */}
            <div className="absolute inset-0 z-0 bg-nomad-black" aria-hidden="true">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-nomad-gold/20 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 container mx-auto px-4 md:px-6 text-center text-white h-full flex flex-col justify-center items-center pt-20 pb-32">
                <div className="w-full max-w-7xl mx-auto space-y-8 animate-slide-up">
                    <h1 className="font-serif font-bold leading-[1.1] tracking-tight drop-shadow-2xl">
                        <span className="block text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem]">{hero.title}</span>
                        <span className="block mt-4 font-sans text-sm sm:text-base md:text-xl font-bold uppercase tracking-[0.2em] text-white/90">Italian Commercial Coffee Machines in Lahore &amp; Islamabad</span>
                    </h1>
                    
                    <p className="text-base md:text-xl font-semibold text-nomad-gold tracking-wide max-w-3xl mx-auto">
                        Five years as a leading supplier of Italian commercial coffee machines in Lahore.
                    </p>
                    <p className="text-lg md:text-2xl font-light text-white/90 tracking-wide max-w-2xl mx-auto">
                        {hero.subtitle}
                    </p>

                    <div className="relative max-w-xl mx-auto group mt-8 z-50 pointer-events-auto">
                        <SearchSuggest variant="hero" />
                    </div>
                    
                    <div className="flex flex-wrap justify-center gap-3 pt-6 relative z-10 pointer-events-auto">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 w-full mb-2 block">Trending</span>
                        {trendingTerms.map(term => (
                            <button 
                                key={term}
                                onClick={() => navigate(`/shop?search=${encodeURIComponent(term)}`)}
                                className="px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-nomad-black transition-all cursor-pointer"
                            >
                                {term}
                            </button>
                        ))}
                        <a href="#book-consultation" onClick={(e) => { e.preventDefault(); document.getElementById('book-consultation')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="mt-2 inline-flex items-center px-6 py-2.5 bg-nomad-gold text-white rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-nomad-black transition-colors pointer-events-auto">Book a Consultation</a>
                    </div>
                </div>
            </div>
          </section>
      </div>

      {/* 2. MAIN CONTENT AREA */}
      <div className="relative z-10 bg-nomad-paper rounded-t-[3rem] md:rounded-t-[5rem] overflow-hidden -mt-16 shadow-[0_-20px_60px_rgba(0,0,0,0.3)]">
          {/* TEXT MARQUEE BANNER */}
          <div className="bg-nomad-gold text-white py-4 shadow-md overflow-hidden pt-10 pb-4">
             <div className="flex animate-marquee whitespace-nowrap">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="flex items-center px-8">
                        <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.25em]">{marqueeText}</span>
                        <span className="mx-8 opacity-50 text-xs">•</span>
                    </div>
                ))}
             </div>
          </div>

          {/* COLLECTIONS GRID */}
          <section className="py-20 md:py-32 container mx-auto px-6 md:px-12 relative">
              <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-8">
                <div className="max-w-2xl text-center md:text-left fade-up-init w-full md:w-auto">
                    <span className="text-nomad-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
                        {homeText.collectionTitle}
                    </span>
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-nomad-black leading-tight">
                        {homeText.collectionSubtitle}
                    </h2>
                </div>
                <Link to="/shop" className="hidden md:flex items-center text-xs font-bold uppercase tracking-widest hover:text-nomad-gold transition-colors pb-2 border-b border-nomad-gold/30">
                    Browse Full Catalog <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
                 {categories.slice(0, 5).map((cat, idx) => (
                    <div key={idx} className="fade-up-init" style={{ transitionDelay: `${idx * 0.1}s` }}>
                        <CategoryCard 
                            title={cat.title} 
                            image={cat.image} 
                            video={cat.video}
                        />
                    </div>
                 ))}
              </div>

              <div className="mt-12 flex justify-center md:hidden">
                  <Link to="/shop" className="inline-flex items-center text-[10px] font-bold uppercase tracking-[0.2em] border-b border-nomad-black pb-1">
                      View All Collections <ArrowRight size={14} className="ml-2" />
                  </Link>
              </div>
          </section>

          {/* FEATURED MACHINES (White BG, Rounded Cut) */}
          <section className="bg-white rounded-t-[3rem] md:rounded-t-[5rem] pt-20 pb-32 md:pt-32 md:pb-40 shadow-[0_-20px_40px_rgba(0,0,0,0.05)] relative z-10 -mt-10">
            <div className="container mx-auto px-6 md:px-12">
               <div className="flex items-center justify-between mb-12 md:mb-16 fade-up-init">
                 <div>
                    <span className="text-nomad-gold text-xs font-bold tracking-[0.2em] uppercase mb-3 block">Best Sellers</span>
                    <h2 className="text-3xl md:text-6xl font-serif font-bold text-nomad-black tracking-tight">{homeText.featuredTitle}</h2>
                 </div>
                 <Link to="/category/commercial-coffee-machines" className="text-[10px] md:text-xs font-bold uppercase tracking-widest border-b border-nomad-black pb-1 hover:text-nomad-gold transition-colors whitespace-nowrap ml-4">View All</Link>
               </div>
               
               <div className="flex overflow-x-auto gap-6 md:gap-12 pb-12 no-scrollbar snap-x scroll-pl-6 -mx-6 px-6 md:mx-0 md:px-0">
                  {machineProducts.map((product, idx) => (
                    <div key={product.id} className="min-w-[260px] md:min-w-[360px] snap-start fade-up-init" style={{ transitionDelay: `${idx * 0.1}s` }}>
                      <ProductCard product={product} variant="poster" />
                    </div>
                  ))}
                  {machineProducts.length === 0 && dataLoading && [0, 1, 2].map(i => (
                      <div key={i} className="min-w-[260px] md:min-w-[360px] animate-pulse" aria-hidden="true">
                          <div className="aspect-[4/5] rounded-2xl bg-gray-100 mb-5"></div>
                          <div className="h-4 w-2/3 bg-gray-100 rounded mb-2"></div>
                          <div className="h-3 w-1/3 bg-gray-100 rounded"></div>
                      </div>
                  ))}
                  {machineProducts.length === 0 && !dataLoading && (
                      <p className="text-gray-500">
                          New machines are being added. <Link to="/shop" className="underline hover:text-nomad-gold">Browse the full shop</Link> or <a href={contactWhatsApp} target="_blank" rel="noreferrer" className="underline hover:text-nomad-gold">ask us on WhatsApp</a>.
                      </p>
                  )}
               </div>
            </div>
          </section>

          {/* CURATED FAVORITES (Black BG, Rounded Cut) */}
          <section className="bg-nomad-black text-nomad-paper rounded-t-[3rem] md:rounded-t-[5rem] pt-20 pb-32 md:pt-32 md:pb-48 shadow-[0_-20px_40px_rgba(0,0,0,0.1)] relative z-20 -mt-20">
            <div className="container mx-auto px-6 md:px-12">
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 fade-up-init">
                    <span className="text-nomad-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">{homeText.favoritesTitle}</span>
                    <h2 className="text-3xl md:text-6xl font-serif font-bold mb-6">{homeText.favoritesSubtitle}</h2>
                    <div className="w-20 h-1 bg-nomad-gold/30 mx-auto"></div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-8 md:gap-y-16">
                    {favoriteProducts.map((product, idx) => (
                         <div key={product.id} className="fade-up-init" style={{ transitionDelay: `${idx * 0.1}s` }}>
                            <div className="group cursor-pointer">
                                <Link to={`/product/${product.id}`} className="block relative aspect-square rounded-2xl overflow-hidden bg-white/5 mb-4 md:mb-6">
                                    <img src={product.image} alt={productImageAlt(product)} className="w-full h-full object-cover opacity-90 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700" loading="lazy" />
                                    {product.soldOut && <div className="absolute top-4 left-4 bg-nomad-gold text-white text-[10px] font-bold px-2 py-1 uppercase rounded-sm">Sold Out</div>}
                                </Link>
                                <h3 className="text-sm md:text-lg font-bold font-serif mb-1 group-hover:text-nomad-gold transition-colors line-clamp-2">{product.title}</h3>
                                <p className="text-nomad-gold text-[10px] md:text-sm uppercase tracking-wider mb-2">{product.category}</p>
                                <div className="flex flex-wrap items-center gap-3">
                                  {isQuoteProduct(product) && (
                                    <Link to={`/product/${product.id}?tab=price`} className="inline-flex items-center bg-nomad-gold text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full hover:bg-white hover:text-nomad-black transition-colors">Get Price</Link>
                                  )}
                                  <Link to={`/product/${product.id}`} className="text-[10px] font-bold uppercase tracking-widest border-b border-nomad-gold/30 pb-1 hover:text-nomad-gold transition-colors">View Details</Link>
                                </div>
                            </div>
                         </div>
                    ))}
                    {favoriteProducts.length === 0 && dataLoading && [0, 1, 2, 3].map(i => (
                        <div key={i} className="animate-pulse" aria-hidden="true">
                            <div className="aspect-square rounded-2xl bg-white/5 mb-4"></div>
                            <div className="h-4 w-2/3 bg-white/10 rounded"></div>
                        </div>
                    ))}
                    {favoriteProducts.length === 0 && !dataLoading && (
                        <div className="col-span-full text-center text-nomad-paper/70 py-10">
                            Looking for a specific espresso machine, grinder or barista tool?{' '}
                            <Link to="/shop" className="underline hover:text-nomad-gold">Browse the shop</Link> or{' '}
                            <a href={contactWhatsApp} target="_blank" rel="noreferrer" className="underline hover:text-nomad-gold">message our team on WhatsApp</a>.
                        </div>
                    )}
                </div>
                
                 <div className="mt-16 md:mt-20 text-center">
                    <Link to="/category/accessories" className="inline-block px-8 py-3 md:px-10 md:py-4 border border-nomad-gold/30 text-nomad-gold rounded-full text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] hover:bg-nomad-gold hover:text-white transition-all">
                        View Full Collection
                    </Link>
                </div>
            </div>
          </section>

          <CafePlanningTools />

          <Consultation />

          <WhyChooseUs />

          <GoogleReviews />

          {/* TESTIMONIALS (Paper BG, Rounded Cut) */}
          <section className="bg-nomad-paper rounded-t-[3rem] md:rounded-t-[5rem] pt-20 pb-24 md:pt-32 md:pb-40 shadow-[0_-20px_40px_rgba(0,0,0,0.1)] relative z-30 -mt-20">
            <div className="container mx-auto px-6 text-center max-w-5xl fade-up-init">
                <div className="mb-12">
                     <Quote size={48} className="text-nomad-gold/20 mx-auto mb-6" />
                     <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-nomad-black/50">Community Stories</h2>
                </div>
                
                <div className="relative min-h-[250px] md:min-h-[200px] flex items-center justify-center">
                    {testimonials.map((t, idx) => (
                        <div 
                            key={idx}
                            className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                                idx === activeTestimonial ? 'opacity-100 translate-y-0 scale-100 blur-0' : 'opacity-0 translate-y-12 scale-95 blur-sm pointer-events-none'
                            }`}
                        >
                            <p className="text-xl md:text-5xl font-serif italic text-nomad-black mb-8 md:mb-10 leading-[1.4] md:leading-[1.3] px-4 md:px-12">
                                "{t.text}"
                            </p>
                            <div className="space-y-1">
                                <h4 className="text-sm md:text-base font-bold uppercase tracking-[0.3em] text-nomad-black">{t.name}</h4>
                                <p className="text-[10px] md:text-xs text-nomad-gold font-bold tracking-[0.2em] uppercase">{t.role}</p>
                            </div>
                        </div>
                    ))}
                    {testimonials.length === 0 && (
                         <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <p className="text-2xl md:text-5xl font-serif italic text-gray-400 mb-12 leading-[1.3] px-4 md:px-10">
                                "Expert advice, quality machines and reliable after-sales support."
                            </p>
                            <h4 className="text-sm md:text-base font-bold uppercase tracking-[0.3em] text-nomad-black">Coffee Machines Hub</h4>
                         </div>
                    )}
                </div>
                
                <div className="flex justify-center gap-3 mt-12 md:mt-16">
                    {testimonials.map((_, idx) => (
                        <button 
                            key={idx}
                            onClick={() => setActiveTestimonial(idx)}
                            className={`h-1.5 rounded-full transition-all duration-500 ${activeTestimonial === idx ? 'w-8 bg-nomad-gold' : 'w-2 bg-gray-300'}`}
                            aria-label={`Go to testimonial ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>
          </section>

          {/* SEO / BUYING GUIDE SECTION */}
          <section className="bg-white py-20 md:py-28 relative z-30">
            <div className="container mx-auto px-6 md:px-12 max-w-6xl">
              <div className="max-w-3xl mb-12 md:mb-16">
                <span className="text-nomad-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Buying Guide</span>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-nomad-black leading-tight mb-6">
                  Commercial Coffee Machine Price in Pakistan
                </h2>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  Whether you are opening a café in Lahore, equipping a restaurant or hotel, or setting up an office in Islamabad, Coffee Machines Hub helps you compare prices, brands and sizes, with free delivery and installation in Lahore and Islamabad and support across Pakistan.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-14">
                <div>
                  <Link to="/commercial-coffee-machine-prices-pakistan" className="relative block overflow-hidden rounded-[1.75rem] bg-nomad-cream aspect-[4/3] mb-5">
                    <img
                      src="/images/guides/buying-guide-machine.webp"
                      alt="La Marzocco GB5 X AV 2-group commercial espresso machine"
                      width={792}
                      height={524}
                      className="absolute inset-0 w-full h-full object-contain object-center px-6 pt-6 pb-20"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-nomad-black/90 via-nomad-black/35 to-transparent"></div>
                    <h3 className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-xl md:text-2xl font-serif font-bold text-white leading-snug drop-shadow-lg">
                      Commercial coffee machines for cafés &amp; restaurants
                    </h3>
                  </Link>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Single, double and three-group commercial espresso machines from La Marzocco, Nuova Simonelli, Victoria Arduino, Faema, Sanremo and Rancilio, with Mahlkönig and Fiorenzato grinders and PUQpress tamping.
                  </p>
                  <Link to="/commercial-coffee-machine-prices-pakistan" className="text-xs font-bold uppercase tracking-widest text-nomad-gold border-b border-nomad-gold/40 pb-1">2026 commercial coffee machine prices</Link>
                </div>
                <div>
                  <Link to="/commercial-coffee-grinders-pakistan" className="relative block overflow-hidden rounded-[1.75rem] bg-nomad-cream aspect-[4/3] mb-5">
                    <img
                      src="/images/guides/buying-guide-grinder.webp"
                      alt="Fiorenzato F64E on-demand commercial coffee grinder"
                      width={600}
                      height={693}
                      className="absolute inset-0 w-full h-full object-contain object-center px-6 pt-6 pb-20"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-nomad-black/90 via-nomad-black/35 to-transparent"></div>
                    <h3 className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-xl md:text-2xl font-serif font-bold text-white leading-snug drop-shadow-lg">
                      Automatic coffee grinders &amp; barista equipment
                    </h3>
                  </Link>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Commercial automatic coffee grinders from Mahlkönig and Fiorenzato, PUQpress automatic tampers and barista tools, plus installation, descaling and repair support in Lahore and Islamabad.
                  </p>
                  <Link to="/commercial-coffee-grinders-pakistan" className="text-xs font-bold uppercase tracking-widest text-nomad-gold border-b border-nomad-gold/40 pb-1">Commercial coffee grinders in Pakistan</Link>
                </div>
              </div>
              <div className="border-t border-nomad-black/10 pt-10">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-nomad-black/60">Latest coffee machine guides</h3>
                  <Link to="/blogs" className="text-xs font-bold uppercase tracking-widest text-nomad-gold border-b border-nomad-gold/40 pb-1 self-start sm:self-auto">View all guides</Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                  {latestGuides.map(post => (
                    <Link key={post.id} to={'/blogs/' + post.id} className="group block">
                      <div className="overflow-hidden rounded-2xl bg-nomad-cream aspect-[4/3] mb-3">
                        <img
                          src={post.image}
                          alt={post.title}
                          width={640}
                          height={480}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-nomad-gold mb-2">{post.date}</p>
                      <h4 className="font-serif text-lg text-nomad-black leading-snug group-hover:text-nomad-gold transition-colors line-clamp-3">{post.title}</h4>
                    </Link>
                  ))}
                </div>
                <p className="mt-8 text-gray-600">
                  Need a coffee machine repair, installation or barista training? See our <Link to="/services" className="text-nomad-gold underline">services</Link>, <Link to="/espresso-machine-repair-lahore" className="text-nomad-gold underline">Lahore repair</Link>, <Link to="/espresso-machine-repair-islamabad" className="text-nomad-gold underline">Islamabad repair</Link>, <Link to="/cafe-setup-bundles-pakistan" className="text-nomad-gold underline">café setup bundles</Link>, <Link to="/office-coffee-machines-pakistan" className="text-nomad-gold underline">office coffee machines</Link>, <Link to="/coffee-academy-pakistan" className="text-nomad-gold underline">Coffee Academy Pakistan</Link>, <Link to="/cafe-setup-matcher" className="text-nomad-gold underline">café setup matcher</Link>, <Link to="/cafe-roi-calculator" className="text-nomad-gold underline">ROI calculator</Link> or <Link to="/book-showroom-demo" className="text-nomad-gold underline">book a showroom demo</Link>, or message us on <a href={contactWhatsApp} target="_blank" rel="noreferrer" className="text-nomad-gold underline">WhatsApp +923104811011</a>.
                </p>
              </div>
            </div>
          </section>

          <CommercialBuyerGuides page="home" tone="paper" />
      </div>
    </div>
  );
};

export default Home;
