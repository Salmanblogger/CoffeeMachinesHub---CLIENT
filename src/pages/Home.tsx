import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import SearchSuggest from '../components/SearchSuggest';
import WhyChooseUs from '../components/WhyChooseUs';
import GoogleReviews from '../components/GoogleReviews';
import Consultation from '../components/Consultation';
import { useStore } from '../context/StoreContext';
import { ArrowRight } from 'lucide-react';
import { useSeo, DEFAULT_TITLE, DEFAULT_DESCRIPTION, whatsAppUrl } from '../utils/seo';
import { BEST_SELLER_IDS, ESSENTIALS_IDS, productsByIds } from '../data/homeCatalog';
import CafePlanningTools from '../components/CafePlanningTools';

const Home: React.FC = () => {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
      return () => clearTimeout(timer);
    }
  }, [location.hash, location.key]);
  const { products, siteContent, categories, dataLoading, publishedBlogPosts } = useStore();

  useSeo({ title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: '/' });

  const latestGuides = [...publishedBlogPosts]
    .sort((a, b) => {
      const aTime = Date.parse(a.isoDate || a.dateModified || a.date) || 0;
      const bTime = Date.parse(b.isoDate || b.dateModified || b.date) || 0;
      return bTime - aTime;
    })
    .slice(0, 4);
  const contactWhatsApp = whatsAppUrl(siteContent.contact?.phone, "Hi, I'm looking for a coffee machine. Can you help me choose?");

  const machineProducts = productsByIds(products, BEST_SELLER_IDS);
  const favoriteProducts = productsByIds(products, ESSENTIALS_IDS).filter(
    (p) => (p.category || '').trim().toLowerCase() === 'accessories'
  );

  const hero = siteContent?.hero;
  const homeText = siteContent?.home;

  return (
    <div className="w-full bg-nomad-paper">
      <section
        id="home-hero"
        className="relative w-full min-h-[78vh] md:min-h-[84vh] flex items-end overflow-hidden bg-nomad-black"
      >
        <img
          src="/images/hero-machines.jpg"
          alt="Commercial espresso machine and grinder at Coffee Machines Hub, Lahore"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-nomad-black via-nomad-black/70 to-nomad-black/35"></div>

        <div className="relative z-10 container mx-auto px-6 md:px-12 pt-32 pb-16 md:pt-40 md:pb-20 text-white">
          <h1 className="font-serif font-bold leading-[1.05] tracking-tight max-w-4xl">
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">{hero.title}</span>
            <span className="block mt-3 text-xl sm:text-2xl md:text-3xl font-medium text-white/90">Commercial Coffee Machines in Lahore &amp; Islamabad</span>
          </h1>
          <p className="mt-4 text-base md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Italian espresso machines, commercial grinders and barista equipment. Free Delivery &amp; Installation in Lahore and Islamabad.
          </p>
          <p className="mt-3 text-sm md:text-base text-white/70 max-w-2xl">
            {hero.subtitle}
          </p>

          <div className="relative max-w-xl mt-8 z-20">
            <SearchSuggest variant="hero" />
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            <Link to="/shop" className="inline-flex items-center px-6 py-3 bg-nomad-gold text-white rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-nomad-black transition-colors">
              Shop equipment
            </Link>
            <a href={contactWhatsApp} target="_blank" rel="noreferrer" className="inline-flex items-center px-6 py-3 border border-white/30 text-white rounded-full text-[11px] font-bold uppercase tracking-widest hover:border-nomad-gold hover:text-nomad-gold transition-colors">
              WhatsApp quote
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/85">
            <span className="text-white/70">Visit a showroom:</span>
            <Link to="/commercial-coffee-machines-lahore" className="py-1 underline underline-offset-4 decoration-white/40 hover:text-nomad-gold">Lahore</Link>
            <span aria-hidden="true" className="text-white/40">·</span>
            <Link to="/commercial-coffee-machines-islamabad" className="py-1 underline underline-offset-4 decoration-white/40 hover:text-nomad-gold">Islamabad</Link>
          </div>
        </div>
      </section>

      <section id="shop-by-category" className="py-16 md:py-20 container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div className="max-w-2xl">
            <span className="text-nomad-gold text-xs font-bold tracking-[0.28em] uppercase mb-3 block">
              {homeText.collectionTitle}
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-nomad-black leading-tight">
              Shop Coffee Machines by Category
            </h2>
          </div>
          <Link to="/shop" className="inline-flex shrink-0 items-center text-xs font-bold uppercase tracking-widest hover:text-nomad-gold transition-colors pb-1 border-b border-nomad-gold/30">
            Browse full catalog <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
          {categories.slice(0, 5).map((cat) => (
            <CategoryCard
              key={cat.title}
              title={cat.title}
              image={cat.image}
              video={cat.video}
            />
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-nomad-gold text-xs font-bold tracking-[0.22em] uppercase mb-3 block">Best Sellers</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-nomad-black tracking-tight">{homeText.featuredTitle}</h2>
            </div>
            <Link to="/category/commercial-coffee-machines" className="text-[10px] md:text-xs font-bold uppercase tracking-widest border-b border-nomad-black pb-1 hover:text-nomad-gold transition-colors text-right">View all commercial espresso machines</Link>
          </div>

          <div className="flex overflow-x-auto gap-5 md:gap-8 pb-4 no-scrollbar snap-x scroll-pl-6 -mx-6 px-6 md:mx-0 md:px-0">
            {machineProducts.map((product) => (
              <div key={product.id} className="min-w-[240px] md:min-w-[300px] snap-start">
                <ProductCard product={product} variant="poster" />
              </div>
            ))}
            {machineProducts.length === 0 && dataLoading && [0, 1, 2].map((i) => (
              <div key={i} className="min-w-[240px] md:min-w-[300px] animate-pulse" aria-hidden="true">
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

      <section className="bg-nomad-black text-nomad-paper py-16 md:py-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl mb-10">
            <span className="text-nomad-gold text-xs font-bold tracking-[0.28em] uppercase mb-3 block">{homeText.favoritesTitle}</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">{homeText.favoritesSubtitle}</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="poster" />
            ))}
            {favoriteProducts.length === 0 && dataLoading && [0, 1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse" aria-hidden="true">
                <div className="aspect-square rounded-2xl bg-white/5 mb-4"></div>
                <div className="h-4 w-2/3 bg-white/10 rounded"></div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link to="/category/accessories" className="inline-block px-8 py-3 border border-nomad-gold/40 text-nomad-gold rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-nomad-gold hover:text-white transition-all">
              View barista tools
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 container mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-10">
          <span className="text-nomad-gold text-xs font-bold tracking-[0.28em] uppercase mb-3 block">Showrooms</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-nomad-black leading-tight">Visit us in Lahore or Islamabad</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          <Link to="/commercial-coffee-machines-lahore" className="group relative overflow-hidden rounded-2xl min-h-[240px] bg-nomad-black">
            <img src="/images/about-showroom.jpg" alt="Coffee Machines Hub Lahore showroom with commercial espresso machines" className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-nomad-black via-nomad-black/50 to-transparent"></div>
            <div className="relative z-10 p-6 md:p-8 flex flex-col justify-end min-h-[240px] text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nomad-gold mb-2">Lahore</p>
              <h3 className="font-serif text-2xl md:text-3xl font-bold">Coffee Machines in Lahore</h3>
              <p className="mt-2 text-sm text-white/80">189/F, P Block, Model Town Extension · Daily 11:00 AM – 11:00 PM</p>
            </div>
          </Link>
          <Link to="/commercial-coffee-machines-islamabad" className="group relative overflow-hidden rounded-2xl min-h-[240px] bg-nomad-black">
            <img src="/images/hero-machines.jpg" alt="Commercial espresso machines available from the Islamabad showroom" className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-nomad-black via-nomad-black/50 to-transparent"></div>
            <div className="relative z-10 p-6 md:p-8 flex flex-col justify-end min-h-[240px] text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nomad-gold mb-2">Islamabad</p>
              <h3 className="font-serif text-2xl md:text-3xl font-bold">Coffee Machines in Islamabad</h3>
              <p className="mt-2 text-sm text-white/80">Street 2, Al Jannat Garden, Lehtrar Road · Daily 11:00 AM – 11:00 PM</p>
            </div>
          </Link>
        </div>
      </section>

      <CafePlanningTools />
      <Consultation />
      <WhyChooseUs />
      <GoogleReviews />

      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="max-w-3xl mb-10">
            <span className="text-nomad-gold text-xs font-bold tracking-[0.28em] uppercase mb-3 block">Buying Guide</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-nomad-black leading-tight mb-4">
              Commercial Coffee Machine Price in Pakistan
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Compare machine sizes, grinders and café setups for Lahore, Islamabad and the rest of Pakistan. Free Delivery &amp; Installation in Lahore and Islamabad.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Link to="/commercial-coffee-machine-prices-pakistan" className="relative block overflow-hidden rounded-2xl bg-nomad-black aspect-[16/10]">
              <img
                src="/images/categories/machines-hero.jpg"
                alt="Commercial espresso machine on a café bar"
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-nomad-black/90 via-nomad-black/35 to-transparent"></div>
              <h3 className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-xl md:text-2xl font-serif font-bold text-white leading-snug">
                Commercial coffee machines for cafés and restaurants
                <span className="block mt-2 font-sans text-sm font-medium text-white/85">Read the 2027 Pakistan price guide →</span>
              </h3>
            </Link>
            <Link to="/commercial-coffee-grinders-pakistan" className="relative block overflow-hidden rounded-2xl bg-nomad-black aspect-[16/10]">
              <img
                src="/images/categories/grinders-hero.jpg"
                alt="Commercial coffee grinder on a café counter"
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-nomad-black/90 via-nomad-black/35 to-transparent"></div>
              <h3 className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-xl md:text-2xl font-serif font-bold text-white leading-snug">
                Automatic coffee grinders and barista equipment
                <span className="block mt-2 font-sans text-sm font-medium text-white/85">See commercial grinder prices →</span>
              </h3>
            </Link>
          </div>
          <div className="border-t border-nomad-black/10 pt-10">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-nomad-black/60">Latest coffee machine guides</h3>
              <Link to="/blogs" className="text-xs font-bold uppercase tracking-widest text-nomad-gold border-b border-nomad-gold/40 pb-1 self-start sm:self-auto">View all guides</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {latestGuides.map((post) => (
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
              Equipping more than one café? Read our <Link to="/blogs/multi-branch-commercial-coffee-equipment-pakistan-2027" className="text-nomad-black underline decoration-nomad-gold underline-offset-4">2027 multi-branch café equipment guide</Link>. For a lower initial budget, compare <Link to="/category/pre-owned" className="text-nomad-black underline decoration-nomad-gold underline-offset-4">pre-owned commercial coffee machines</Link>.
            </p>
            <p className="mt-4 text-gray-600">
              Need installation, repair or barista training? See <Link to="/services" className="text-nomad-gold underline">services</Link>, <Link to="/coffee-academy-pakistan" className="text-nomad-gold underline">Coffee Academy Pakistan</Link>, <Link to="/espresso-machine-repair-islamabad" className="text-nomad-gold underline">Islamabad repair</Link>, <Link to="/cafe-setup-bundles-pakistan" className="text-nomad-gold underline">café setup bundles</Link>, <Link to="/office-coffee-machines-pakistan" className="text-nomad-gold underline">office coffee machines</Link>, the <Link to="/commercial-coffee-machines-lahore" className="text-nomad-gold underline">Lahore showroom</Link>, the <Link to="/commercial-coffee-machines-islamabad" className="text-nomad-gold underline">Islamabad showroom</Link>, or message <a href={contactWhatsApp} target="_blank" rel="noreferrer" className="text-nomad-gold underline">WhatsApp +92 310 4811011</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
