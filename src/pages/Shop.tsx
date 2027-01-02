import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import SearchSuggest from '../components/SearchSuggest';
import { useStore } from '../context/StoreContext';
import { useSearchParams, Link, useParams, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { ChevronDown, SlidersHorizontal, X, Search, Check, MessageCircle } from 'lucide-react';
import { useSeo, breadcrumbLd } from '../utils/seo';
import { aliasTarget } from '../data/categoryAliases';
import { SEO_ROUTES } from '../data/seoRoutes';
import { SHOP_CATEGORIES, categoryBySlug, categoryByName, categoryPath, categorySlug, productInCategory, productMatchesChip } from '../data/categories';
import { SHOP_CATEGORY_LINKS, isSidebarLinkActive } from '../data/sidebarNav';
import { whatsAppUrl } from '../utils/seo';
import CommercialBuyerGuides from '../components/guides/CommercialBuyerGuides';
import Breadcrumbs from '../components/Breadcrumbs';
import { isHiddenStorefrontSubcategory, isHomeOrDomesticProduct } from '../data/storefrontNav';
import { categoryTile } from '../data/categoryTiles';
import { isDemoProduct, productPath } from '../data/productContent';

type SortOption = 'featured' | 'newest' | 'price-low' | 'price-high';

const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { slug: rawSlug } = useParams() as { slug?: string };
  const slug = rawSlug ? rawSlug.toLowerCase() : undefined;
  const navigate = useNavigate();
  const location = useLocation();
  const collectionId = undefined as string | undefined;
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [visible, setVisible] = useState({ key: '', count: 12 });
  const { products, categories, siteContent, dataLoading } = useStore();

  // Derived state from URL. /category/<slug> is the crawlable category page;
  // /shop?category=X still works and redirects there.
  const legacyCategoryParam = searchParams.get('category');
  const subcategoryParam = searchParams.get('subcategory');
  const retiredSubcategory = isHiddenStorefrontSubcategory(subcategoryParam || '');
  const searchParam = searchParams.get('search');
  const knownCategory = slug ? categoryBySlug(slug) : null;
  const adminCategory = slug && !knownCategory ? categories.find(c => categorySlug(c.title) === slug) : undefined;
  // Old or keyword-style slugs (e.g. /category/machines) go to the primary category URL.
  const alias = slug && !knownCategory ? aliasTarget(slug) : null;
  const activeCategory = knownCategory
    ? { name: knownCategory.name, match: knownCategory.match }
    : adminCategory ? { name: adminCategory.title, match: [] as string[] } : null;
  const categoryParam = activeCategory ? activeCategory.name : null;
  const categoryPagePath = slug ? '/category/' + slug : '/shop';
  const unknownCategory = !!slug && !activeCategory && !dataLoading;

  const catalogProducts = knownCategory ? products.filter((p) => !isHomeOrDomesticProduct(p) && productInCategory(p, knownCategory) && !isDemoProduct(p)) : [];
  const crumbs = breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }, ...(activeCategory ? [{ name: knownCategory?.h1 || activeCategory.name, path: categoryPagePath }] : [])]);
  useSeo({
    title: knownCategory ? knownCategory.title : activeCategory ? activeCategory.name + ' in Pakistan | Coffee Machines Hub' : SEO_ROUTES.shop.title,
    description: knownCategory ? knownCategory.description : activeCategory
      ? 'Browse ' + activeCategory.name + ' at Coffee Machines Hub, Lahore. Ask for prices and availability on WhatsApp, with free delivery & installation in Lahore and Islamabad.'
      : SEO_ROUTES.shop.description,
    // Sub-type and search views point at the main category / shop URL to avoid duplicates.
    path: alias ? '/category/' + alias : categoryPagePath,
    noindex: !!searchParam || unknownCategory,
    jsonLd: knownCategory && catalogProducts.length ? [
      crumbs,
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': 'https://www.coffeemachineshub.com/category/' + knownCategory.slug + '#collection',
        name: knownCategory.h1,
        description: knownCategory.description,
        url: 'https://www.coffeemachineshub.com/category/' + knownCategory.slug,
        mainEntity: {
          '@type': 'ItemList',
          name: knownCategory.h1,
          numberOfItems: catalogProducts.length,
          itemListElement: catalogProducts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: 'https://www.coffeemachineshub.com' + productPath(p), name: p.title })),
        },
      },
    ] : crumbs,
  });

  // Close drawers on resize or route change
  useEffect(() => {
    setIsFilterOpen(false);
    setIsSortOpen(false);
  }, [searchParams, collectionId]);

  // Prevent body scroll when filter is open
  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isFilterOpen]);

  // --- Filtering Logic ---
  let filteredProducts = products.filter(product => {
    if (isHomeOrDomesticProduct(product)) return false;
    // 1. Search Filter
    if (searchParam) {
        const query = searchParam.toLowerCase();
        const matchesTitle = product.title.toLowerCase().includes(query);
        const matchesDesc = product.description?.toLowerCase().includes(query);
        const matchesTags = product.tags?.some(tag => tag.toLowerCase().includes(query));
        const matchesBrand = product.brand?.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesTags && !matchesBrand) return false;
    }

    // 2. Collection ID Path
    if (collectionId && collectionId !== 'all') {
       const normalizedCollection = collectionId.toLowerCase().replace(/-/g, ' ');
       const matchesCategory = product.category?.toLowerCase() === normalizedCollection;
       const matchesTag = product.tags?.some(tag => tag.toLowerCase() === normalizedCollection);
       if (!matchesCategory && !matchesTag) return false;
    }

    // 3. Main Category Filter
    if (activeCategory && !productInCategory(product, activeCategory)) return false;

    // 4. Sub-type chip / Admin sub-category filter
    if (subcategoryParam) {
      const chip = knownCategory?.chips.find(c => c.label.toLowerCase() === subcategoryParam.toLowerCase()) || { label: subcategoryParam };
      if (!productMatchesChip(product, chip)) return false;
    }

    return true;
  });

  const viewKey = location.pathname + location.search;
  const visibleCount = visible.key === viewKey ? visible.count : 12;

  // --- Sorting Logic ---
  filteredProducts = [...filteredProducts].sort((a, b) => {
      switch (sortBy) {
          case 'newest': 
            return -1; 
          case 'price-low':
            return (a.price || 0) - (b.price || 0);
          case 'price-high':
            return (b.price || 0) - (a.price || 0);
          default: 
            return (a.isFeatured === b.isFeatured) ? 0 : a.isFeatured ? -1 : 1;
      }
  });

  const clearFilters = () => {
    if (slug) navigate('/shop'); else setSearchParams({});
    setSortBy('featured');
    setIsFilterOpen(false);
  };

  const getPageTitle = () => {
    if (searchParam) return `Results for "${searchParam}"`;
    if (collectionId && collectionId !== 'all') return collectionId.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    if (knownCategory) return knownCategory.h1;
    if (categoryParam) return categoryParam;
    return siteContent.shop?.heroTitle || 'Commercial Coffee Machines & Grinders';
  };

  const getPageSubtitle = () => {
      if (searchParam) return `Found ${filteredProducts.length} items matching your search.`;
      if (knownCategory) return knownCategory.intro;
      if (categoryParam) return `Browse our selection of ${categoryParam}.`;
      return siteContent.shop?.heroSubtitle || "Compare commercial coffee machine prices in Pakistan: La Marzocco, Nuova Simonelli, Victoria Arduino and Rancilio machines, Mahlkönig and Fiorenzato automatic coffee grinders and barista equipment. Free delivery & installation in Lahore and Islamabad.";
  };

  // Category sub-type chips that actually have products (no empty filters).
  const categoryProducts = activeCategory ? products.filter(p => productInCategory(p, activeCategory)) : [];
  const chips = (knownCategory?.chips || [])
    .map(chip => ({ chip, count: categoryProducts.filter(p => productMatchesChip(p, chip)).length }))
    .filter(c => c.count > 0);
  const quoteUrl = whatsAppUrl('+923104811011', 'Hello Coffee Machines Hub, I am looking for ' + (categoryParam ? categoryParam.toLowerCase() : 'commercial coffee equipment') + '. Could you please share what is available and a quote?\n\nRef: ' + (slug ? 'category-' + slug : 'shop') + ' | Quote');

  if (alias) {
    return <Navigate to={'/category/' + alias + (location.search || '')} replace />;
  }
  // Home, domestic and retired filters are not sold; send visitors to the matching commercial category.
  if (retiredSubcategory) {
    const label = (subcategoryParam || '').toLowerCase();
    if (label.includes('grind')) return <Navigate to="/category/grinders" replace />;
    if (label.includes('blend')) return <Navigate to="/category/blenders" replace />;
    return <Navigate to="/category/accessories" replace />;
  }
  if (rawSlug && slug && rawSlug !== slug && activeCategory) {
    return <Navigate to={'/category/' + slug + (location.search || '')} replace />;
  }
  // Unknown /category/<slug>: never show an empty category page; go to the shop.
  if (unknownCategory) {
    return <Navigate to="/shop" replace />;
  }

  if (!slug && legacyCategoryParam) {
    const known = categoryByName(legacyCategoryParam);
    const adminMatch = categories.find(c => c.title.toLowerCase() === legacyCategoryParam.toLowerCase());
    if (known || adminMatch) {
      if (retiredSubcategory) return <Navigate to="/category/accessories" replace />;
      const qs = new URLSearchParams();
      if (subcategoryParam) qs.set('subcategory', subcategoryParam);
      return <Navigate to={categoryPath(known ? known.name : adminMatch!.title) + (qs.toString() ? '?' + qs.toString() : '')} replace />;
    }
  }

  return (
    <div className="animate-fade-in min-h-screen bg-nomad-paper">
      
      {/* --- Editorial Header (Rectangular Bottom) --- */}
      <div className="bg-nomad-black text-white pt-24 pb-8 md:pt-36 md:pb-12 relative z-30 overflow-hidden">
        {knownCategory ? (
          <>
            <img
              src={categoryTile(knownCategory.name).hero}
              alt={categoryTile(knownCategory.name).alt}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: categoryTile(knownCategory.name).position }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-nomad-black via-nomad-black/85 to-nomad-black/65" aria-hidden="true"></div>
          </>
        ) : (
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <img src="/images/cafe-equipment-bar.jpg" alt="" className="absolute inset-0 w-full h-full object-cover object-[42%_55%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-nomad-black via-nomad-black/85 to-nomad-black/65"></div>
          </div>
        )}

        <div className="container mx-auto px-6 md:px-12 text-center md:text-left relative z-10">
           <Breadcrumbs
             tone="dark"
             items={[{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }, ...(activeCategory ? [{ name: knownCategory?.h1 || activeCategory.name, path: categoryPagePath }] : [])]}
           />
           <h1 className="font-serif font-medium mb-3 md:mb-4">
             <span className="block text-3xl md:text-5xl lg:text-6xl animate-slide-up leading-[1.08]" style={{ animationDelay: '0.1s' }}>{getPageTitle()}</span>
           </h1>
           <p className="text-white/90 text-sm md:text-lg max-w-3xl animate-slide-up font-normal mx-auto md:mx-0 leading-relaxed" style={{ animationDelay: '0.2s' }}>
             {getPageSubtitle()}
           </p>
           {!searchParam && (knownCategory?.guides?.length || !slug) ? (
             <p className="mt-3 text-sm">
               <a href="#buying-guides" onClick={(e) => { e.preventDefault(); document.getElementById('buying-guides')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="inline-flex py-1 text-white underline underline-offset-4 decoration-nomad-gold hover:text-nomad-gold">
                 Read buying guides and compare equipment
               </a>
             </p>
           ) : null}
           {activeCategory && !dataLoading && (
             <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-nomad-gold">{filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}</p>
           )}
           {slug === 'commercial-coffee-machines' && !searchParam && (
             <p className="mt-3 text-sm text-gray-300">
               Brand new listing: <Link to="/product/nuova-simonelli-appia-life" className="text-nomad-gold hover:underline">Nuova Simonelli Appia Life</Link> in Black and White. Price on Request.
             </p>
           )}
           {/* Search with live suggestions (scoped to this category) */}
           <div className="mt-5 max-w-2xl mx-auto md:mx-0 relative z-30">
             <SearchSuggest variant="page" category={activeCategory ? { name: activeCategory.name, match: activeCategory.match } : null} />
           </div>
           {/* Shop by category (crawlable links) */}
           <nav aria-label="Shop by category" className="mt-5 flex flex-wrap gap-2 justify-center md:justify-start">
             <Link to="/shop" className={'px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-colors ' + (!activeCategory ? 'bg-nomad-gold border-nomad-gold text-white' : 'border-white/20 text-white/80 hover:border-nomad-gold')}>All</Link>
             {SHOP_CATEGORIES.map(c => (
               <Link key={c.slug} to={'/category/' + c.slug} className={'px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-colors ' + (knownCategory?.slug === c.slug ? 'bg-nomad-gold border-nomad-gold text-white' : 'border-white/20 text-white/80 hover:border-nomad-gold')}>{c.name}</Link>
             ))}
           </nav>
           {chips.length > 0 && (
             <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-start" aria-label="Filter by type">
               {chips.map(({ chip, count }) => {
                 const on = subcategoryParam?.toLowerCase() === chip.label.toLowerCase();
                 return (
                   <Link key={chip.label} to={categoryPagePath + (on ? '' : '?subcategory=' + encodeURIComponent(chip.label))} className={'px-3 py-1.5 rounded-full text-[11px] font-bold border transition-colors ' + (on ? 'bg-white text-nomad-black border-white' : 'border-white/20 text-white/70 hover:text-white')}>
                     {chip.label} ({count})
                   </Link>
                 );
               })}
             </div>
           )}
        </div>
      </div>

      {/* --- Main Content Area (Rounded Cut Top) --- */}
      <div id="equipment" className="bg-nomad-paper relative z-20 pt-6 pb-12 md:pt-10 md:pb-20">
          {/* Sticky filter stays with the product grid so it cannot cover the buyer guides below. */}
          <div>
          {/* --- Sticky Filter Bar --- */}
          <div className="sticky top-[76px] md:top-[88px] z-40 transition-all duration-300 mb-8">
            <div className="container mx-auto px-6 md:px-12">
               {/* Inner container with backdrop for stickiness */}
               <div className="bg-nomad-paper/95 backdrop-blur-md border border-nomad-black/5 rounded-2xl shadow-sm py-3 md:py-4 px-4 flex flex-row justify-between items-center gap-4">
                   {/* Left: Filter Toggle */}
                   <div className="flex items-center space-x-3 md:space-x-6">
                        <button 
                          onClick={() => setIsFilterOpen(true)}
                          className="flex items-center text-xs font-bold uppercase tracking-widest hover:text-nomad-gold transition-colors group bg-white md:bg-transparent px-4 py-2.5 md:p-0 rounded-full border border-gray-100 md:border-none shadow-sm md:shadow-none"
                        >
                            <SlidersHorizontal size={14} className="mr-2" /> 
                            <span className="hidden md:inline">Filter</span>
                            <span className="md:hidden">Filters</span>
                        </button>
                        
                        {(searchParam || categoryParam || subcategoryParam) && (
                            <button onClick={clearFilters} className="hidden md:flex items-center text-xs font-bold uppercase tracking-widest text-red-400 hover:text-red-600 transition-colors">
                                <X size={14} className="mr-1" /> Clear
                            </button>
                        )}
                   </div>

                   {/* Right: Count & Sort */}
                   <div className="flex items-center gap-4 md:gap-6">
                       <span className="text-xs font-medium text-gray-500 block uppercase tracking-wider">
                           {filteredProducts.length} Results
                       </span>
                       <div className="h-4 w-px bg-gray-300 hidden sm:block"></div>
                       
                       <div className="relative">
                          <button 
                            onClick={() => setIsSortOpen(!isSortOpen)}
                            className="flex items-center text-xs font-bold uppercase tracking-widest hover:text-nomad-gold transition-colors group"
                          >
                                Sort <span className="hidden md:inline text-inherit px-1">by</span> 
                                <span className="hidden md:inline text-gray-400 font-normal capitalize">
                                    {sortBy.replace('-', ' ')}
                                </span>
                                <ChevronDown size={14} className={`ml-1 transition-transform ${isSortOpen ? 'rotate-180' : ''}`} />
                          </button>
                          
                          {/* Sort Dropdown */}
                          {isSortOpen && (
                            <div className="absolute right-0 top-full mt-4 w-40 md:w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 overflow-hidden">
                                {[
                                  { label: 'Featured', value: 'featured' },
                                  { label: 'Newest', value: 'newest' }
                                ].map((option) => (
                                  <button
                                    key={option.value}
                                    onClick={() => { setSortBy(option.value as SortOption); setIsSortOpen(false); }}
                                    className={`w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-nomad-gray flex justify-between items-center transition-colors ${sortBy === option.value ? 'text-nomad-gold bg-gray-50' : 'text-gray-600'}`}
                                  >
                                    {option.label}
                                    {sortBy === option.value && <Check size={12} />}
                                  </button>
                                ))}
                            </div>
                          )}
                       </div>
                   </div>
               </div>
            </div>
          </div>

          {/* --- Product Grid --- */}
          <div className="container mx-auto px-6 md:px-12">
            <div className="fade-up" style={{ transitionDelay: '0.2s' }}>
                 {dataLoading && products.length === 0 ? (
                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12 md:gap-x-8 md:gap-y-16" aria-hidden="true">
                      {[0, 1, 2, 3].map(i => (
                        <div key={i} className="animate-pulse">
                          <div className="aspect-[4/5] rounded-2xl bg-white mb-5"></div>
                          <div className="h-4 w-2/3 bg-white rounded mb-2"></div>
                          <div className="h-3 w-1/3 bg-white rounded"></div>
                        </div>
                      ))}
                   </div>
                 ) : filteredProducts.length > 0 ? (
                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12 md:gap-x-8 md:gap-y-16">
                      {filteredProducts.slice(0, visibleCount).map(product => (
                        <ProductCard key={product.id} product={product} variant="poster" />
                      ))}
                   </div>
                 ) : activeCategory && !searchParam && !subcategoryParam ? (
                   <div className="max-w-2xl mx-auto py-20 text-center">
                     <h2 className="text-3xl font-serif font-bold mb-4 text-nomad-black">Looking for {categoryParam?.toLowerCase()}?</h2>
                     <p className="text-gray-600 mb-8 leading-relaxed">Tell us the brand, model or daily volume you have in mind and Coffee Machines Hub will share availability and a written quote. Free Delivery &amp; Installation in Lahore and Islamabad.</p>
                     <a href={quoteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-10 py-4 rounded-full text-xs font-bold tracking-widest uppercase transition-colors shadow-lg">
                       <MessageCircle size={18} /> Ask for a quote on WhatsApp
                     </a>
                     <p className="mt-8 text-sm text-gray-500">Or browse <Link to="/category/pre-owned" className="text-nomad-gold underline">pre-owned commercial espresso machines</Link>.</p>
                   </div>
                 ) : (
                   <div className="flex flex-col items-center justify-center py-32 text-center border-t border-b border-nomad-black/5">
                     <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                        <Search size={32} className="text-gray-300" />
                     </div>
                     <h3 className="text-3xl font-serif font-bold mb-4 text-nomad-black">No matches found</h3>
                     <p className="text-gray-500 mb-8 max-w-md mx-auto">
                        We couldn't find a match. Try another search, browse the full collection, or message us on WhatsApp and we'll help you find the right coffee machine.
                     </p>
                     <Link to="/shop" onClick={clearFilters} className="bg-nomad-black text-white px-10 py-4 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-nomad-gold transition-colors shadow-lg">
                        Clear Filters
                     </Link>
                   </div>
                 )}
            </div>
          </div>
          </div>

          {!dataLoading && filteredProducts.length > visibleCount && (
            <div className="container mx-auto px-6 md:px-12 mt-10 text-center">
              <p className="text-sm text-gray-600 mb-4" aria-live="polite">Showing {visibleCount} of {filteredProducts.length} products</p>
              <div className="flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => setVisible({ key: viewKey, count: visibleCount + 12 })} className="px-6 py-3 rounded-full bg-nomad-black text-white text-xs font-bold uppercase tracking-widest hover:bg-nomad-gold transition-colors">Show more equipment</button>
                <button type="button" onClick={() => setVisible({ key: viewKey, count: filteredProducts.length })} className="px-6 py-3 rounded-full border border-nomad-black/20 text-nomad-black text-xs font-bold uppercase tracking-widest hover:border-nomad-gold transition-colors">Show all</button>
              </div>
              {filteredProducts.slice(visibleCount).some((p) => !isDemoProduct(p)) && (
                <details className="mt-6 mx-auto max-w-6xl text-left rounded-2xl border border-nomad-black/10 bg-white px-5 py-4">
                  <summary className="cursor-pointer text-sm font-semibold text-nomad-black">Browse remaining equipment by name</summary>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 text-sm">
                    {filteredProducts.slice(visibleCount).filter((p) => !isDemoProduct(p)).map((p) => (
                      <li key={p.id}><Link to={productPath(p)} className="text-gray-700 hover:text-nomad-black hover:underline">{p.title}</Link></li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          )}

          {!searchParam && (knownCategory || !slug) && (
          <section id="buying-guides" className="container mx-auto px-6 md:px-12 max-w-6xl mt-12 scroll-mt-28">
           {!slug && !searchParam ? (
             <p className="mt-3 text-gray-600 text-sm leading-loose" style={{ animationDelay: '0.25s' }}>
               Buying guides:{' '}
               <Link to="/commercial-coffee-machine-prices-pakistan" className="text-nomad-black underline decoration-nomad-gold underline-offset-4 hover:text-nomad-gold">2027 price guide</Link>
               {' · '}
               <Link to="/brands/la-marzocco" className="text-nomad-black underline decoration-nomad-gold underline-offset-4 hover:text-nomad-gold">La Marzocco</Link>
               {' · '}
               <Link to="/brands/nuova-simonelli" className="text-nomad-black underline decoration-nomad-gold underline-offset-4 hover:text-nomad-gold">Nuova Simonelli</Link>
               {' · '}
               <Link to="/brands/rancilio" className="text-nomad-black underline decoration-nomad-gold underline-offset-4 hover:text-nomad-gold">Rancilio</Link>
               {' · '}
               <Link to="/commercial-coffee-machines-lahore" className="text-nomad-black underline decoration-nomad-gold underline-offset-4 hover:text-nomad-gold">Lahore</Link>
               {' · '}
               <Link to="/commercial-coffee-machines-islamabad" className="text-nomad-black underline decoration-nomad-gold underline-offset-4 hover:text-nomad-gold">Islamabad</Link>
               {' · '}
               <Link to="/cafe-setup-bundles-pakistan" className="text-nomad-black underline decoration-nomad-gold underline-offset-4 hover:text-nomad-gold">Café setup bundles</Link>
             </p>
           ) : null}
           {knownCategory?.guides?.length && !searchParam ? (
             <p className="mt-3 text-gray-600 text-sm leading-loose" style={{ animationDelay: '0.25s' }}>
               Buying guides:{' '}
               {knownCategory.guides.map((g: { label: string; path: string }, i: number) => (
                 <React.Fragment key={g.path}>{i > 0 && ' · '}<Link to={g.path} className="text-nomad-black underline decoration-nomad-gold underline-offset-4 hover:text-nomad-gold">{g.label}</Link></React.Fragment>
               ))}
             </p>
           ) : null}

            {knownCategory && (
              <div className="mt-6 border-t border-nomad-black/10 pt-6">
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-nomad-black mb-3">See commercial equipment in Lahore or Islamabad</h2>
                <p className="text-gray-600 leading-relaxed max-w-3xl">Get help choosing commercial coffee equipment from Coffee Machines Hub. Free Delivery &amp; Installation in Lahore and Islamabad.</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
                  <Link to="/commercial-coffee-machines-lahore" className="text-nomad-black underline decoration-nomad-gold underline-offset-4">Lahore showroom</Link>
                  <Link to="/commercial-coffee-machines-islamabad" className="text-nomad-black underline decoration-nomad-gold underline-offset-4">Islamabad showroom</Link>
                  <Link to="/services" className="text-nomad-black underline decoration-nomad-gold underline-offset-4">Installation and servicing</Link>
                </div>
              </div>
            )}
          </section>
          )}

          {!searchParam && (
            <CommercialBuyerGuides
              page={slug || 'shop'}
              tone="white"
              className="mt-16"
            />
          )}
      </div>

      {/* --- Filter Drawer (Right Side) --- */}
      <div 
        className={`fixed inset-0 z-[160] bg-nomad-black/50 backdrop-blur-sm transition-opacity duration-300 ${isFilterOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsFilterOpen(false)}
      ></div>
      
      <div className={`fixed top-[60px] md:top-[74px] bottom-0 right-0 z-[161] w-full max-w-sm bg-white shadow-2xl transform transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] flex flex-col ${isFilterOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white z-10">
                <h2 className="font-serif font-bold text-xl text-nomad-black">Filters</h2>
                <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                    <X size={20} />
                </button>
            </div>
            
            <div className="flex-grow overflow-y-auto p-6 space-y-8">
                {/* Categories List */}
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Shop Categories</h3>
                    <div className="space-y-2">
                        {SHOP_CATEGORY_LINKS.map((link) => {
                           const isSelected = isSidebarLinkActive(link.href, location.pathname, location.search);
                           return (
                             <Link
                               key={link.href}
                               to={link.href}
                               onClick={() => setIsFilterOpen(false)}
                               className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all duration-200 ${isSelected ? 'bg-nomad-black text-white shadow-md' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
                             >
                               <span className="font-bold text-sm tracking-wide">{link.label}</span>
                               {isSelected && <Check size={14} />}
                             </Link>
                           );
                        })}
                    </div>
                </div>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50 mt-auto">
                <button 
                    onClick={() => setIsFilterOpen(false)}
                    className="w-full bg-nomad-black text-white py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-nomad-gold transition-all shadow-lg"
                >
                    Show {filteredProducts.length} Results
                </button>
                <button 
                    onClick={clearFilters} 
                    className="w-full mt-4 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors"
                >
                    Reset All Filters
                </button>
            </div>
      </div>
    </div>
  );
};

export default Shop;