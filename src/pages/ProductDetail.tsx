import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useSearchParams, Navigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { 
  Heart, ShieldCheck, Coffee, CheckCircle, Star, 
  Flame, MapPin, Droplet, Settings, Award, Cpu, Wifi, Layers, Thermometer, Box, ChevronDown, MessageCircle, ShoppingBag, Phone, Tag
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Product, Feature } from '../types';
import { useSeo, productLd, breadcrumbLd, truncate, whatsAppUrl } from '../utils/seo';
import { isQuoteProduct, isPreOwnedProduct, LEGACY_PRODUCT_IDS } from '../data/defaultProducts';

const CMH_PHONE = '+923104811011';
const CMH_LAHORE_BRANCH = '189/F, P Block, Model Town Extension, Lahore';
const CMH_ISLAMABAD_BRANCH = 'Street 2, Al Jannat Garden, Lehtrar Road, Islamabad';
type DetailTab = 'overview' | 'price';

// Icon mapping for features
const IconMap = {
  flame: Flame,
  map: MapPin,
  droplet: Droplet,
  coffee: Coffee,
  shield: ShieldCheck,
  settings: Settings,
  award: Award,
  cpu: Cpu,
  wifi: Wifi,
  layers: Layers,
  thermometer: Thermometer,
  box: Box
};

const ProductDetail = () => {
  const { id } = useParams() as { id: string };
  const { toggleWishlist, addToCart, currentUser, products, dataLoading } = useStore();
  // Old URLs (e.g. the earlier La Marzocco listing) resolve to the renamed product.
  const legacyTarget = LEGACY_PRODUCT_IDS[id];
  const product = products.find(p => p.id === id);
  const [openFeatureIndex, setOpenFeatureIndex] = useState<number | null>(0);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [activeImage, setActiveImage] = useState('');
  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState<DetailTab>(tabParam === 'price' ? 'price' : 'overview');
  const tabsRef = useRef<HTMLDivElement>(null);

  const scrollToTabs = () => {
    window.setTimeout(() => tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  // Open the Price tab straight from a ?tab=price link (e.g. the Get Price button on a product card).
  useEffect(() => {
    if (tabParam === 'price') {
      setActiveTab('price');
      if (product) scrollToTabs();
    } else {
      setActiveTab('overview');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabParam, id, !!product]);

  const handleGetPrice = () => {
    setActiveTab('price');
    scrollToTabs();
  };

  // Suggest similar products based on category, excluding current
  const relatedProducts = products
    .filter(p => p.id !== id && product?.category && p.category === product.category)
    .slice(0, 3);

  useSeo(product ? {
    title: product.title + (product.category ? ' | ' + product.category + ' in Pakistan' : ' in Pakistan'),
    description: truncate(product.description || product.subtitle || (product.title + ' at Coffee Machines Hub, Lahore. Ask for the price on WhatsApp, with delivery and technical support across Pakistan.')),
    path: '/product/' + encodeURIComponent(product.id),
    image: product.image,
    type: 'product',
    jsonLd: [
      productLd(product),
      breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: product.title, path: '/product/' + encodeURIComponent(product.id) },
      ]),
    ],
  } : { title: 'Coffee Machine', path: '/product/' + id, noindex: !dataLoading });

  if (legacyTarget) {
    const qs = searchParams.toString();
    return <Navigate to={'/product/' + legacyTarget + (qs ? '?' + qs : '')} replace />;
  }

  if (!product && dataLoading) {
    return (
      <div className="pt-28 md:pt-32 pb-20 bg-nomad-paper min-h-screen" aria-busy="true">
        <div className="container mx-auto px-6 md:px-12 max-w-7xl flex flex-col lg:flex-row gap-12 animate-pulse">
          <div className="w-full lg:w-[55%] aspect-square md:aspect-[4/5] rounded-[2rem] bg-white"></div>
          <div className="w-full lg:w-[45%] space-y-4">
            <div className="h-4 w-1/4 bg-white rounded"></div>
            <div className="h-12 w-3/4 bg-white rounded"></div>
            <div className="h-4 w-full bg-white rounded"></div>
            <div className="h-4 w-5/6 bg-white rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center bg-nomad-paper">
        <h1 className="text-3xl font-serif font-bold mb-4">Product Not Found</h1>
        <Link to="/shop" className="text-nomad-gold underline uppercase tracking-widest text-xs font-bold">Return to Shop</Link>
      </div>
    );
  }

  const images = product.images && product.images.length > 0 ? product.images : [product.image, product.hoverImage].filter(Boolean) as string[];
  const currentImage = activeImage || images[0];

  const toggleFeature = (index: number) => {
    setOpenFeatureIndex(openFeatureIndex === index ? null : index);
  };

  const isInWishlist = currentUser?.wishlist.includes(product.id);

  const handleWishlistClick = () => {
      toggleWishlist(product.id);
      if (!isInWishlist && currentUser) {
          setToastMessage('Saved to Wishlist');
          setShowToast(true);
          setTimeout(() => setShowToast(false), 3000);
      }
  };

  const handleAddToCart = () => {
      addToCart(product);
      setToastMessage('Added to Inquiry Bag');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
  }

  // Generate default features if none exist
  const getFeatures = (prod: Product): Feature[] => {
    // If specific features exist (from Admin), use them
    if (prod.features && prod.features.length > 0) return prod.features;

    // Default for Gear
    return [
       { 
         title: 'Premium Build Quality', 
         icon: 'shield', 
         content: 'Constructed with high-grade, durable materials designed to withstand daily use in a busy kitchen or cafe environment.' 
       },
       { 
         title: 'Precision Performance', 
         icon: 'settings', 
         content: 'Engineered for consistency and control, allowing you to replicate your perfect recipe every single morning.' 
       },
       { 
         title: 'Design & Aesthetics', 
         icon: 'award', 
         content: 'A thoughtful design that looks as good as it performs, at home, in the office or behind a café counter.' 
       },
       { 
         title: 'Warranty & Support', 
         icon: 'box', 
         content: 'Covered by the manufacturer warranty terms for this model. Our technical team in Lahore provides installation guidance, servicing and after-sales support across Pakistan.' 
       }
    ];
  };

  const features = getFeatures(product);
  const isQuote = isQuoteProduct(product);
  const isPreOwned = isPreOwnedProduct(product);
  const groupCount = product?.tags?.some(t => t.trim().toLowerCase() === '2 group') ? 2 : 3;
  const quoteMessage = 'Hi Coffee Machines Hub, please share the current price and availability for the ' + product.title + '.';
  const quoteUrl = whatsAppUrl(CMH_PHONE, quoteMessage);
  const phoneHref = 'tel:' + CMH_PHONE;

  return (
    <div className="pt-28 md:pt-32 pb-20 animate-fade-in bg-nomad-paper min-h-screen">
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[70] animate-toast-in w-[90%] md:w-auto">
           <div className="bg-nomad-black text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-4">
              <CheckCircle size={20} className="text-nomad-gold shrink-0" />
              <div className="flex flex-col">
                  <span className="text-sm font-bold tracking-wide">{toastMessage}</span>
                  <span className="text-xs text-gray-400 line-clamp-1">{product.title}</span>
              </div>
           </div>
        </div>
      )}

      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-[10px] text-gray-400 mb-6 md:mb-8 font-bold uppercase tracking-[0.2em] fade-up flex-wrap gap-y-2">
          <Link to="/" className="hover:text-nomad-black transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-nomad-black transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-nomad-black line-clamp-1">{product.title}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-24 mb-16 md:mb-24 fade-up" style={{ transitionDelay: '0.1s' }}>
          
          {/* Left Side: Image Gallery */}
          <div className="w-full lg:w-[55%] flex flex-col gap-4 md:gap-6">
             <div className="bg-[#F9F9F9] rounded-[2rem] overflow-hidden w-full aspect-square md:aspect-[4/5] lg:aspect-[4/5] relative group shadow-sm">
                <img src={currentImage} alt={product.title + (product.category ? ' - ' + product.category : '') + ' at Coffee Machines Hub Pakistan'} className="w-full h-full object-cover transition-transform duration-700" />
                {product.soldOut && (
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-2 text-[10px] font-bold uppercase tracking-widest border border-gray-100">
                    Sold Out
                  </div>
                )}
                {isPreOwned && (
                  <div className={`absolute ${product.soldOut ? 'top-16' : 'top-6'} left-6 bg-nomad-black/85 backdrop-blur text-nomad-gold px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm`}>
                    Pre-Owned
                  </div>
                )}
             </div>
             
             {/* Thumbnail Grid */}
             {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2 md:gap-4">
                    {images.map((img, idx) => (
                        <button 
                            key={idx} 
                            onClick={() => setActiveImage(img)}
                            className={`bg-[#F9F9F9] rounded-xl overflow-hidden aspect-square cursor-pointer border-2 transition-all ${currentImage === img ? 'border-nomad-gold' : 'border-transparent hover:border-gray-200'}`}
                        >
                            <img src={img} alt={`${product.title} - view ${idx + 1}`} className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
             )}
          </div>

          {/* Right Side: Sticky Product Info */}
          <div className="w-full lg:w-[45%] relative">
             <div className="lg:sticky lg:top-32 h-fit">
                
                <div className="flex justify-between items-start mb-4">
                    <div className="text-nomad-gold text-xs font-bold tracking-[0.2em] uppercase">{product.category}</div>
                    <div className="flex text-nomad-gold">
                        {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                </div>

                <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-medium mb-4 md:mb-6 text-nomad-black leading-none">{product.title}</h1>
                
                <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-6 md:mb-8 border-b border-gray-100 pb-6 md:pb-8">
                  {isQuote ? (
                    <div className="flex items-center gap-2 text-base md:text-xl font-bold text-nomad-gold uppercase tracking-wider">
                        <Tag size={20} className="md:w-6 md:h-6" />
                        Price on Request
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-base md:text-xl font-bold text-green-600 uppercase tracking-wider">
                        <MessageCircle size={20} className="md:w-6 md:h-6" />
                        WhatsApp for Price
                    </div>
                  )}
                  {product.soldOut ? (
                       <span className="text-red-500 text-xs font-bold uppercase tracking-widest px-3 py-1 bg-red-50 rounded-full">Out of Stock</span>
                  ) : (
                       <span className="text-green-600 text-xs font-bold uppercase tracking-widest px-3 py-1 bg-green-50 rounded-full">In Stock</span>
                  )}
                </div>

                {product.subtitle && (
                  <div className="text-gray-600 mb-6 md:mb-8 font-medium leading-relaxed text-base md:text-lg">
                    {product.subtitle}
                  </div>
                )}
                
                {product.description && (
                  <p className="text-gray-500 mb-8 md:mb-10 leading-relaxed font-light text-sm md:text-base">
                    {product.description}
                  </p>
                )}

                {isPreOwned && (
                  <div className="mb-8 md:mb-10 rounded-2xl border border-nomad-gold/30 bg-nomad-gold/5 p-5 flex gap-3">
                    <ShieldCheck size={22} className="text-nomad-gold shrink-0 mt-0.5" />
                    <div className="text-sm text-gray-600 leading-relaxed">
                      <strong className="block text-nomad-black uppercase tracking-widest text-xs mb-1">Condition: Pre-Owned</strong>
                      Inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians. Comes with <strong className="text-nomad-black">Free Delivery &amp; Installation in Lahore and Islamabad</strong>, technical support and genuine Italian spare parts. Ask for your exact PKR quote on WhatsApp.
                    </div>
                  </div>
                )}

                {/* Selectors */}
                {!product.soldOut && (
                  <>
                    <div className="flex flex-col sm:flex-row gap-4 mb-8 md:mb-12">
                        {isQuote ? (
                          <button 
                              onClick={handleGetPrice}
                              className="flex-grow bg-nomad-black text-white py-4 md:py-5 rounded-full text-xs font-bold tracking-[0.2em] uppercase hover:bg-nomad-gold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-95 duration-200 flex items-center justify-center gap-3"
                          >
                              <Tag size={20} />
                              Get Price
                          </button>
                        ) : (
                          <button 
                              onClick={handleAddToCart}
                              className="flex-grow bg-nomad-black text-white py-4 md:py-5 rounded-full text-xs font-bold tracking-[0.2em] uppercase hover:bg-nomad-gold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-95 duration-200 flex items-center justify-center gap-3"
                          >
                              <ShoppingBag size={20} />
                              Add to Inquiry
                          </button>
                        )}
                        <button 
                            onClick={handleWishlistClick}
                            className={`w-full sm:w-14 h-14 py-4 sm:py-0 flex items-center justify-center border rounded-full transition-colors active:scale-95 ${
                                isInWishlist 
                                ? 'border-red-500 text-red-500 bg-red-50' 
                                : 'border-gray-200 hover:border-nomad-gold hover:text-nomad-gold'
                            }`}
                        >
                            <Heart size={20} fill={isInWishlist ? "currentColor" : "none"} />
                            <span className="sm:hidden ml-2 text-xs font-bold uppercase tracking-widest">Add to Wishlist</span>
                        </button>
                    </div>
                  </>
                )}

                {/* Enhanced Feature List (Accordion) */}
                <div className="border border-gray-200 rounded-3xl overflow-hidden bg-white shadow-sm">
                  {features.map((feature, index) => {
                    const Icon = IconMap[feature.icon as keyof typeof IconMap] || Settings;
                    const isOpen = openFeatureIndex === index;
                    
                    return (
                      <div key={index} className="border-b border-gray-100 last:border-0">
                        <button 
                          onClick={() => toggleFeature(index)}
                          className={`w-full py-5 px-6 flex items-center justify-between text-left transition-colors ${isOpen ? 'bg-nomad-paper/30' : 'hover:bg-gray-50'}`}
                        >
                          <div className="flex items-center gap-4">
                             <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-nomad-gold text-white' : 'bg-nomad-gold/10 text-nomad-gold'}`}>
                                <Icon size={20} strokeWidth={1.5} />
                             </div>
                             <span className={`font-serif font-bold text-base ${isOpen ? 'text-nomad-black' : 'text-gray-700'}`}>
                                {feature.title}
                             </span>
                          </div>
                          <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-nomad-black' : 'text-gray-400'}`}>
                              <ChevronDown size={18} />
                          </div>
                        </button>
                        <div 
                          className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                           <div className="px-6 pb-6 pt-0 pl-[4.5rem]">
                              <p className="text-sm text-gray-500 leading-relaxed font-light">
                                {feature.content}
                              </p>
                           </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

             </div>
          </div>
        </div>

        {/* Tabs: Overview & Specs / Price */}
        <div ref={tabsRef} id="product-tabs" className="mb-16 md:mb-24 scroll-mt-28">
          <div role="tablist" className="flex gap-2 border-b border-gray-200 mb-8 overflow-x-auto">
            {([['overview', 'Overview & Specs'], ['price', 'Price']] as [DetailTab, string][]).map(([key, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={activeTab === key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap border-b-2 -mb-px transition-colors ${activeTab === key ? 'border-nomad-gold text-nomad-black' : 'border-transparent text-gray-400 hover:text-nomad-black'}`}
              >
                {label}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div role="tabpanel" className="grid lg:grid-cols-5 gap-8 lg:gap-12">
              <div className="lg:col-span-3 space-y-6">
                <h2 className="text-2xl md:text-3xl font-serif font-bold">{product.title} – Overview</h2>
                {product.description && <p className="text-gray-600 leading-relaxed">{product.description}</p>}
                {product.specs && product.specs.length > 0 && (
                  <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                    <table className="w-full text-sm">
                      <caption className="sr-only">{product.title} technical specifications</caption>
                      <tbody>
                        {product.specs.map(row => (
                          <tr key={row.label} className="border-b border-gray-100 last:border-0 align-top">
                            <th scope="row" className="text-left font-bold text-nomad-black px-5 py-3 w-2/5 bg-nomad-paper/40">{row.label}</th>
                            <td className="px-5 py-3 text-gray-600">{row.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
              <div className="lg:col-span-2 space-y-6">
                {product.pairings && product.pairings.length > 0 && (
                  <div className="bg-white border border-gray-200 rounded-2xl p-6">
                    <h3 className="font-serif font-bold text-xl mb-4">Recommended Commercial Pairings</h3>
                    <ul className="space-y-3">
                      {product.pairings.map(item => (
                        <li key={item} className="flex gap-3 text-sm text-gray-600"><CheckCircle size={18} className="text-nomad-gold shrink-0 mt-0.5" />{item}</li>
                      ))}
                    </ul>
                    <Link to="/shop" className="inline-block mt-5 text-xs font-bold uppercase tracking-widest text-nomad-gold border-b border-nomad-gold/40 pb-1">Browse all commercial equipment</Link>
                  </div>
                )}
                {isQuote && (
                  <button onClick={handleGetPrice} className="w-full bg-nomad-black text-white py-4 rounded-full text-xs font-bold tracking-[0.2em] uppercase hover:bg-nomad-gold transition-colors flex items-center justify-center gap-3">
                    <Tag size={18} /> Get Price
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === 'price' && (
            <div role="tabpanel" className="grid lg:grid-cols-5 gap-8 lg:gap-12">
              <div className="lg:col-span-3 space-y-8">
                <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
                  <span className="text-nomad-gold text-xs font-bold tracking-[0.2em] uppercase">Model &amp; Configuration</span>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold mt-2 mb-4">{product.title}</h2>
                  {isPreOwned && (
                    <p className="inline-block mb-4 text-[10px] font-bold uppercase tracking-widest text-nomad-gold bg-nomad-gold/10 px-3 py-1.5 rounded-full">Condition: Pre-Owned</p>
                  )}
                  <p className="text-gray-600 leading-relaxed mb-3">
                    {isQuote ? 'Price on request. ' : ''}{isPreOwned ? 'This is a Pre-Owned machine, inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians. ' : ''}{groupCount === 2 ? <>Configuration quoted: <strong>2-Group</strong>.</> : <>Configuration quoted: <strong>3-Group flagship</strong> (2-Group availability upon request).</>} Commercial espresso machine pricing in Pakistan is quoted based on configuration, finish and the current import exchange rate, so we share a current written quote instead of a fixed list price.
                  </p>
                  {!isQuote && <p className="text-lg font-bold text-nomad-black">Indicative price: Rs. {product.price.toLocaleString()} <span className="text-xs font-normal text-gray-500">(confirm current price on WhatsApp)</span></p>}
                </section>

                <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
                  <h3 className="font-serif font-bold text-xl mb-5">What's Included with Coffee Machines Hub</h3>
                  <ul className="space-y-4 text-gray-600">
                    <li className="flex gap-3"><CheckCircle size={20} className="text-nomad-gold shrink-0 mt-0.5" /><span><strong className="text-nomad-black">Free Delivery &amp; Installation in Lahore and Islamabad</strong> (nationwide delivery and technician dispatch available across Pakistan)</span></li>
                    <li className="flex gap-3"><CheckCircle size={20} className="text-nomad-gold shrink-0 mt-0.5" /><span>Pre-installation electrical, plumbing and water filtration consultation</span></li>
                    <li className="flex gap-3"><CheckCircle size={20} className="text-nomad-gold shrink-0 mt-0.5" /><span>On-site pressure and temperature calibration plus barista handover</span></li>
                    {isPreOwned ? (
                      <>
                        <li className="flex gap-3"><CheckCircle size={20} className="text-nomad-gold shrink-0 mt-0.5" /><span><strong className="text-nomad-black">Pre-Owned condition:</strong> inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians before handover</span></li>
                        <li className="flex gap-3"><CheckCircle size={20} className="text-nomad-gold shrink-0 mt-0.5" /><span>Ongoing technical support with genuine Italian spare parts</span></li>
                      </>
                    ) : (
                      <li className="flex gap-3"><CheckCircle size={20} className="text-nomad-gold shrink-0 mt-0.5" /><span>Warranty coverage and ongoing technical support with genuine Italian spare parts</span></li>
                    )}
                  </ul>
                </section>
              </div>

              <div className="lg:col-span-2">
                <section className="bg-nomad-black text-white rounded-2xl p-6 md:p-8 lg:sticky lg:top-32">
                  <h3 className="font-serif font-bold text-xl mb-2">How to Get Your Exact Quote</h3>
                  <p className="text-sm text-gray-300 leading-relaxed mb-6">Message us the model and your café details and we will reply with the current price and availability.</p>
                  <a href={quoteUrl} target="_blank" rel="noopener noreferrer" className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-colors flex items-center justify-center gap-3 mb-3">
                    <MessageCircle size={18} /> Get Exact Price on WhatsApp
                  </a>
                  <a href={phoneHref} className="w-full border border-white/30 hover:border-nomad-gold hover:text-nomad-gold text-white py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-colors flex items-center justify-center gap-3">
                    <Phone size={18} /> Call {CMH_PHONE}
                  </a>
                  <div className="mt-6 pt-6 border-t border-white/10 flex gap-3 text-sm text-gray-300">
                    <MapPin size={20} className="text-nomad-gold shrink-0 mt-0.5" />
                    <p><strong className="text-white">Lahore Branch:</strong> {CMH_LAHORE_BRANCH}</p>
                    <p><strong className="text-white">Islamabad Branch:</strong> {CMH_ISLAMABAD_BRANCH}</p>
                    <p>Open daily 11 AM–11 PM.</p>
                  </div>
                </section>
              </div>
            </div>
          )}
        </div>

        {/* You May Also Like */}
        <div className="pt-16 md:pt-24 border-t border-gray-200">
           <div className="text-center mb-12 md:mb-16">
              <span className="text-nomad-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Complete Your Setup</span>
              <h3 className="text-3xl font-serif font-bold">You Might Also Like</h3>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {relatedProducts.map(p => (
                 <div key={p.id}>
                    <ProductCard product={p} />
                 </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;