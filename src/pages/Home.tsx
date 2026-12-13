
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import { useStore } from '../context/StoreContext';
import { ArrowRight, Search, Quote } from 'lucide-react';
import { Product } from '../types';
import { useSeo, DEFAULT_TITLE, DEFAULT_DESCRIPTION, isPlayableVideo, whatsAppUrl } from '../utils/seo';
import { DEFAULT_BLOG_POSTS } from '../data/defaultBlogs';
import { isQuoteProduct } from '../data/defaultProducts';
import { productImageAlt } from '../data/productContent';

const Home: React.FC = () => {
  const [heroSearch, setHeroSearch] = useState('');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const navigate = useNavigate();
  const { products, siteContent, testimonials, categories, dataLoading } = useStore();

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

  // Search Suggestions Logic
  useEffect(() => {
      if (heroSearch.trim().length > 1) {
          const lower = heroSearch.toLowerCase();
          const matches = products.filter(p => 
              p.title.toLowerCase().includes(lower) || 
              p.category?.toLowerCase().includes(lower) ||
              p.tags?.some(t => t.toLowerCase().includes(lower))
          ).slice(0, 5);
          setSuggestions(matches);
      } else {
          setSuggestions([]);
      }
  }, [heroSearch, products]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      navigate(`/shop?search=${encodeURIComponent(heroSearch)}`);
    }
  };

  const trendingTerms = siteContent.home.trendingTags || ['Espresso Machines', 'Commercial', 'Grinders', 'Accessories'];
  const marqueeText = siteContent.home.marqueeText || "Commercial Coffee Machines • Commercial Espresso Machines • Automatic Coffee Grinders • Barista Equipment • Technical Support Across Pakistan";
  const contactWhatsApp = whatsAppUrl(siteContent.contact?.phone, "Hi, I'm looking for a coffee machine. Can you help me choose?");
  
  // Categorization
  const mainCategory = categories.find(c => c.title.toLowerCase().includes('machine')) || categories[0] || { title: 'Machines' };
  const machineProducts = products.filter(p => p.category === mainCategory.title).slice(0, 6);
  // Favorites logic: items marked as featured
  const favoriteProducts = products.filter(p => p.isFeatured).slice(0, 4);
  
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
            <div className="absolute inset-0 z-0">
                {isPlayableVideo(hero.videoUrl) ? (
                    <video 
                        autoPlay muted loop playsInline
                        className="w-full h-full object-cover brightness-[0.65]"
                        poster="/images/hero-machines.jpg"
                    >
                        <source src={hero.videoUrl} type="video/mp4" />
                    </video>
                ) : (
                    <img
                        src="/images/hero-machines.jpg"
                        alt="Commercial espresso machine and grinder at Coffee Machines Hub, Lahore"
                        className="w-full h-full object-cover brightness-[0.65]"
                    />
                )}
                <div className="absolute inset-0 bg-black/20"></div>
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
                        <form onSubmit={handleHeroSearch} className="relative z-20">
                            <input 
                                type="text"
                                value={heroSearch}
                                onChange={(e) => setHeroSearch(e.target.value)}
                                placeholder="Search espresso machines, grinders..."
                                aria-label="Search coffee machines"
                                className="w-full bg-white/10 backdrop-blur-xl border border-white/30 rounded-full py-4 px-6 md:py-5 md:px-12 text-white placeholder:text-white/70 focus:outline-none focus:bg-white/20 focus:border-white transition-all text-base md:text-lg shadow-2xl"
                            />
                            <button 
                                type="submit" 
                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-nomad-gold text-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center hover:scale-105 transition-transform active:scale-95 shadow-lg cursor-pointer"
                                aria-label="Search"
                            >
                                <Search size={20} className="md:w-5 md:h-5" />
                            </button>
                        </form>

                        {/* Search Suggestions Dropdown */}
                        {suggestions.length > 0 && (
                            <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-down text-left border border-gray-100 text-nomad-black">
                                {suggestions.map((p) => (
                                    <Link 
                                        key={p.id} 
                                        to={`/product/${p.id}`}
                                        className="flex items-center gap-4 p-4 hover:bg-gray-50 border-b border-gray-100 last:border-0 transition-colors"
                                    >
                                        <img src={p.image} alt={p.title} className="w-10 h-10 rounded-md object-cover bg-gray-100" />
                                        <div>
                                            <h4 className="font-bold text-sm text-nomad-black">{p.title}</h4>
                                            <p className="text-[10px] text-gray-500 uppercase tracking-wide">{p.category}</p>
                                        </div>
                                    </Link>
                                ))}
                                <Link 
                                    to={`/shop?search=${encodeURIComponent(heroSearch)}`}
                                    className="block p-3 text-center text-xs font-bold uppercase tracking-widest text-nomad-gold hover:bg-gray-50 transition-colors"
                                >
                                    View All Results
                                </Link>
                            </div>
                        )}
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
                    <Link to="/shop" className="inline-block px-8 py-3 md:px-10 md:py-4 border border-nomad-gold/30 text-nomad-gold rounded-full text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] hover:bg-nomad-gold hover:text-white transition-all">
                        View Full Collection
                    </Link>
                </div>
            </div>
          </section>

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
                  <h3 className="text-xl md:text-2xl font-serif font-bold text-nomad-black mb-3">Commercial coffee machines for cafés &amp; restaurants</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Single, double and three-group commercial espresso machines from La Marzocco, Nuova Simonelli, Victoria Arduino, Faema, Sanremo and Rancilio, with Mahlkönig and Fiorenzato grinders and PUQpress tamping.
                  </p>
                  <Link to="/blogs/commercial-coffee-machine-price-in-pakistan" className="text-xs font-bold uppercase tracking-widest text-nomad-gold border-b border-nomad-gold/40 pb-1">Commercial coffee machine price guide</Link>
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-serif font-bold text-nomad-black mb-3">Automatic coffee grinders &amp; barista equipment</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Commercial automatic coffee grinders from Mahlkönig and Fiorenzato, PUQpress automatic tampers and barista tools, plus installation, descaling and repair support in Lahore and Islamabad.
                  </p>
                  <Link to="/category/grinders" className="text-xs font-bold uppercase tracking-widest text-nomad-gold border-b border-nomad-gold/40 pb-1">Shop automatic coffee grinders</Link>
                </div>
              </div>
              <div className="border-t border-nomad-black/10 pt-10">
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-nomad-black/60 mb-5">Latest coffee machine guides</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3">
                  {DEFAULT_BLOG_POSTS.map(p => (
                    <li key={p.id}><Link to={'/blogs/' + p.id} className="text-nomad-black hover:text-nomad-gold transition-colors font-serif text-lg">{p.title}</Link></li>
                  ))}
                </ul>
                <p className="mt-8 text-gray-600">
                  Need a coffee machine repair, installation or barista training in Lahore? See our <Link to="/services" className="text-nomad-gold underline">services</Link> or message us on <a href={contactWhatsApp} target="_blank" rel="noreferrer" className="text-nomad-gold underline">WhatsApp +923104811011</a>.
                </p>
              </div>
            </div>
          </section>
      </div>
    </div>
  );
};

export default Home;
