import React, { useState, useEffect, useRef } from 'react';
import { BRANCH_MAPS } from '../data/branchMaps';
import { useParams, Link, useSearchParams, Navigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import {
  Heart, ShieldCheck, Coffee, CheckCircle, Flame, MapPin, Droplet, Settings, Award, Cpu, Wifi, Layers,
  Thermometer, Box, ChevronDown, MessageCircle, ShoppingBag, Phone, Tag, ArrowRight
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import WhatsAppIntents from '../components/WhatsAppIntents';
import ProductQuotePanel from '../components/ProductQuotePanel';
import { Feature } from '../types';
import { useSeo, whatsAppUrl } from '../utils/seo';
import { LEGACY_PRODUCT_IDS } from '../data/defaultProducts';
import {
  isQuoteProduct, isPreOwnedProduct, isDemoProduct, isStudioCatalogImage, productSeoTitle, productSeoDescription, productImageAlt, productGlance,
  productIdealFor, productIncluded, productFaq, productJsonLd, faqJsonLd, breadcrumbJsonLd, productPath,
  PHONE, BRANCHES, OFFER_TEXT,
} from '../data/productContent';
import { categoryByName, categoryPath } from '../data/categories';
import { isHomeOrDomesticProduct } from '../data/storefrontNav';

type DetailTab = 'overview' | 'price';

const IconMap = { flame: Flame, map: MapPin, droplet: Droplet, coffee: Coffee, shield: ShieldCheck, settings: Settings, award: Award, cpu: Cpu, wifi: Wifi, layers: Layers, thermometer: Thermometer, box: Box };

const ProductDetail = () => {
  const { id } = useParams() as { id: string };
  const { toggleWishlist, addToCart, currentUser, products, dataLoading } = useStore();
  // Old URLs (e.g. the earlier La Marzocco listing) resolve to the renamed product.
  const legacyTarget = LEGACY_PRODUCT_IDS[id];
  const product = products.find(p => p.id === id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [activeImage, setActiveImage] = useState('');
  const [activeFinish, setActiveFinish] = useState('');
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

  // Related: same category first, then other products.
  const relatedProducts = product
    ? [...products.filter(p => p.id !== id && p.category && p.category === product.category), ...products.filter(p => p.id !== id && p.category !== product.category)].slice(0, 3)
    : [];

  const cat = product?.category ? { name: categoryByName(product.category)?.name || product.category, path: categoryPath(product.category) } : null;
  const crumbs = product
    ? [{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }, ...(cat ? [cat] : []), { name: product.title, path: productPath(product) }]
    : [];
  const faqs = product ? productFaq(product) : [];

  useSeo(product ? {
    title: productSeoTitle(product),
    description: productSeoDescription(product),
    path: productPath(product),
    image: product.image,
    type: 'product',
    // Placeholder (demo) listings are noindex and carry no Product/ItemPage/FAQ schema.
    // They become normal indexable products as soon as they have a real photo.
    noindex: isDemoProduct(product),
    jsonLd: isDemoProduct(product)
      ? [breadcrumbJsonLd(crumbs)]
      : [breadcrumbJsonLd(crumbs), productJsonLd(product), faqJsonLd(faqs)],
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
          </div>
        </div>
      </div>
    );
  }

  if (product && isHomeOrDomesticProduct(product)) {
    return <Navigate to="/shop" replace />;
  }

  if (!product) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center bg-nomad-paper">
        <h1 className="text-3xl font-serif font-bold mb-4">Product Not Found</h1>
        <Link to="/shop" className="text-nomad-gold underline uppercase tracking-widest text-xs font-bold">Return to Shop</Link>
      </div>
    );
  }

  const finishes = product.finishes && product.finishes.length > 0 ? product.finishes : [];
  const selectedFinish = finishes.find(f => f.name === activeFinish) || finishes[0];
  const images = selectedFinish
    ? selectedFinish.images
    : (product.images && product.images.length > 0 ? product.images : [product.image, product.hoverImage].filter(Boolean) as string[]);
  const currentImage = images.includes(activeImage) ? activeImage : images[0];
  const isStudioCatalog = isStudioCatalogImage(product.image) || isStudioCatalogImage(currentImage);
  const galleryIndex = (src: string) => {
    const all = product.images && product.images.length > 0 ? product.images : images;
    const idx = all.indexOf(src);
    return idx >= 0 ? idx : 0;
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
  };

  const features: Feature[] = product.features && product.features.length > 0 ? product.features : [];
  const isQuote = isQuoteProduct(product);
  const isPreOwned = isPreOwnedProduct(product);
  const tagsNorm = (product.tags || []).map(t => t.trim().toLowerCase());
  const groupCount = tagsNorm.includes('2 group') ? 2 : tagsNorm.includes('3 group') ? 3 : 0;
  const glance = productGlance(product);
  const idealFor = productIdealFor(product);
  const included = productIncluded(product);
  const quoteUrl = whatsAppUrl(PHONE, (product.quoteMessage || ('Hello Coffee Machines Hub, please share the current price and availability for the ' + product.title + '.')) + '\n\nRef: ' + product.id + ' | Price');
  const showroomUrl = whatsAppUrl(PHONE, 'Hello Coffee Machines Hub, I would like to view the ' + product.title + (selectedFinish ? ' in ' + selectedFinish.name : '') + ' at your Lahore or Islamabad showroom.\n\nRef: ' + product.id + ' | Showroom');
  const contactEmail = product.contactEmail || '';
  const plainShowrooms = product.id === 'nuova-simonelli-appia-life';
  const phoneHref = 'tel:' + PHONE;

  return (
    <div className="pt-28 md:pt-32 pb-28 md:pb-20 animate-fade-in bg-nomad-paper min-h-screen">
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
        <nav aria-label="Breadcrumb" className="mb-6 md:mb-8">
          <ol className="flex items-center text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] flex-wrap gap-y-2 gap-x-2">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < crumbs.length - 1
                  ? <Link to={c.path} className="hover:text-nomad-black transition-colors">{c.name}</Link>
                  : <span aria-current="page" className="text-nomad-black line-clamp-1">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-20 mb-16 md:mb-20">
          {/* Gallery */}
          <div className="w-full lg:w-[55%] flex flex-col gap-4 md:gap-6">
            <div className={(isStudioCatalog ? 'bg-[#2c2f34] aspect-[4/3]' : 'bg-[#F9F9F9] aspect-square md:aspect-[4/5]') + ' rounded-[2rem] overflow-hidden w-full relative shadow-sm'}>
              <img src={currentImage} alt={productImageAlt(product, galleryIndex(currentImage))} width={800} height={800} decoding="async" fetchPriority="high" className="w-full h-full object-contain" />
              {product.soldOut && (
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-2 text-[10px] font-bold uppercase tracking-widest border border-gray-100">Sold Out</div>
              )}
              {isPreOwned && (
                <div className={(product.soldOut ? 'top-16' : 'top-6') + ' absolute left-6 bg-nomad-black/85 backdrop-blur text-nomad-gold px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm'}>Pre-Owned</div>
              )}
            </div>
            {finishes.length > 0 && (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-3">Finish</p>
                <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Choose finish">
                  {finishes.map(finish => {
                    const selected = (selectedFinish?.name || '') === finish.name;
                    return (
                      <button
                        key={finish.name}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => { setActiveFinish(finish.name); setActiveImage(finish.images[0]); }}
                        className={'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors ' + (selected ? 'border-nomad-gold bg-white text-nomad-black' : 'border-gray-200 bg-white text-gray-500 hover:border-nomad-gold')}
                      >
                        <span className="w-4 h-4 rounded-full border border-gray-300" style={{ backgroundColor: finish.swatch }} aria-hidden="true" />
                        {finish.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 md:gap-4">
                {images.map((img, idx) => (
                  <button key={img} onClick={() => setActiveImage(img)} aria-label={'Show photo ' + (idx + 1)}
                    className={(isStudioCatalogImage(img) ? 'bg-[#2c2f34] ' : 'bg-[#F9F9F9] ') + 'rounded-xl overflow-hidden aspect-square border-2 transition-all ' + (currentImage === img ? 'border-nomad-gold' : 'border-transparent hover:border-gray-200')}>
                    <img src={img} alt={productImageAlt(product, galleryIndex(img))} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="w-full lg:w-[45%]">
            <div className="lg:sticky lg:top-28 h-fit space-y-6">
              <div className="text-nomad-gold text-xs font-bold tracking-[0.2em] uppercase">
                {cat ? <Link to={cat.path} className="hover:underline">{cat.name}</Link> : 'Commercial equipment'}{product.brand ? ' · ' + product.brand : ''}
              </div>
              <h1 className="text-3xl md:text-5xl font-serif font-medium text-nomad-black leading-tight">{product.pageHeading || product.title}</h1>

              <div className="flex flex-wrap items-center gap-4 border-b border-gray-100 pb-6">
                {isQuote ? (
                  <div className="flex items-center gap-2 text-base md:text-xl font-bold text-nomad-gold uppercase tracking-wider"><Tag size={20} /> Price on Request</div>
                ) : (
                  <div className="flex items-center gap-2 text-base md:text-xl font-bold text-green-600 uppercase tracking-wider"><MessageCircle size={20} /> WhatsApp for Price</div>
                )}
                {product.soldOut
                  ? <span className="text-red-500 text-xs font-bold uppercase tracking-widest px-3 py-1 bg-red-50 rounded-full">Out of Stock</span>
                  : <span className="text-green-600 text-xs font-bold uppercase tracking-widest px-3 py-1 bg-green-50 rounded-full">In Stock</span>}
              </div>

              {product.subtitle && <p className="text-gray-600 font-medium leading-relaxed text-base md:text-lg">{product.subtitle}</p>}
              {product.id === 'nuova-simonelli-appia-life' && (
                <div className="rounded-2xl border border-nomad-gold/30 bg-nomad-gold/5 p-5 text-sm text-gray-600 leading-relaxed">
                  <strong className="block text-nomad-black uppercase tracking-widest text-xs mb-1">Delivery and installation</strong>
                  Nationwide delivery all over Pakistan. <strong className="text-nomad-black">{OFFER_TEXT}</strong>.
                </div>
              )}
              {isDemoProduct(product) && (
                <p className="text-xs text-gray-500 bg-white border border-dashed border-gray-300 rounded-xl px-4 py-3">Photos and full details for this listing are being added. Message us on WhatsApp for the price, availability or a demo.</p>
              )}

              {/* Specs at a glance */}
              <section aria-labelledby="glance-heading" className="bg-white border border-gray-200 rounded-2xl p-5">
                <h2 id="glance-heading" className="text-xs font-bold uppercase tracking-[0.2em] text-nomad-black mb-4">Specs at a glance</h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  {glance.map(row => (
                    <div key={row.label} className="border-b border-gray-100 pb-2">
                      <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{row.label}</dt>
                      <dd className="text-nomad-black font-medium">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              {isPreOwned && (
                <div className="rounded-2xl border border-nomad-gold/30 bg-nomad-gold/5 p-5 flex gap-3">
                  <ShieldCheck size={22} className="text-nomad-gold shrink-0 mt-0.5" />
                  <div className="text-sm text-gray-600 leading-relaxed">
                    <strong className="block text-nomad-black uppercase tracking-widest text-xs mb-1">Condition: Pre-Owned</strong>
                    Inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians. Ask us on WhatsApp for a condition report and recent photos. Comes with <strong className="text-nomad-black">{OFFER_TEXT}</strong>.
                  </div>
                </div>
              )}

              {!product.soldOut && (
                <div className="flex flex-col sm:flex-row gap-4">
                  {isQuote ? (
                    <button onClick={handleGetPrice} className="flex-grow bg-nomad-black text-white py-4 md:py-5 rounded-full text-xs font-bold tracking-[0.2em] uppercase hover:bg-nomad-gold transition-all shadow-lg flex items-center justify-center gap-3">
                      <Tag size={20} /> Get Price
                    </button>
                  ) : (
                    <button onClick={handleAddToCart} className="flex-grow bg-nomad-black text-white py-4 md:py-5 rounded-full text-xs font-bold tracking-[0.2em] uppercase hover:bg-nomad-gold transition-all shadow-lg flex items-center justify-center gap-3">
                      <ShoppingBag size={20} /> Add to Inquiry
                    </button>
                  )}
                  <button onClick={handleWishlistClick} aria-label="Add to wishlist"
                    className={'w-full sm:w-14 h-14 flex items-center justify-center border rounded-full transition-colors ' + (isInWishlist ? 'border-red-500 text-red-500 bg-red-50' : 'border-gray-200 hover:border-nomad-gold hover:text-nomad-gold')}>
                    <Heart size={20} fill={isInWishlist ? 'currentColor' : 'none'} />
                    <span className="sm:hidden ml-2 text-xs font-bold uppercase tracking-widest">Add to Wishlist</span>
                  </button>
                </div>
              )}

              {isQuote && (
                <a href={quoteUrl} target="_blank" rel="noopener noreferrer" className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-3">
                  <MessageCircle size={18} /> WhatsApp for a quote
                </a>
              )}
              <WhatsAppIntents product={product} />
              {isQuote && (
                <a href={showroomUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-nomad-black border-b border-nomad-gold pb-1">
                  View in Lahore or Islamabad showroom
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Tabs: Overview & Specs / Price */}
        <div ref={tabsRef} id="product-tabs" className="mb-16 md:mb-20 scroll-mt-28">
          <div role="tablist" className="flex gap-2 border-b border-gray-200 mb-8 overflow-x-auto">
            {([['overview', 'Overview & Specs'], ['price', 'Price']] as [DetailTab, string][]).map(([key, label]) => (
              <button key={key} role="tab" id={'tab-' + key} aria-controls={'panel-' + key} aria-selected={activeTab === key} onClick={() => setActiveTab(key)}
                className={'px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap border-b-2 -mb-px transition-colors ' + (activeTab === key ? 'border-nomad-gold text-nomad-black' : 'border-transparent text-gray-400 hover:text-nomad-black')}>
                {label}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div role="tabpanel" id="panel-overview" aria-labelledby="tab-overview" className="space-y-6 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-serif font-bold">{product.overviewHeading || product.title + ': overview and full specifications'}</h2>
              {product.description && <p className="text-gray-600 leading-relaxed">{product.description}</p>}
              {product.buyerHeading && product.buyerCopy && (
                <div className="space-y-3">
                  <h2 className="text-2xl md:text-3xl font-serif font-bold">{product.buyerHeading}</h2>
                  <p className="text-gray-600 leading-relaxed">{product.buyerCopy}</p>
                </div>
              )}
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
              {isQuote && (
                <div className="flex flex-wrap gap-3">
                  <button onClick={handleGetPrice} className="bg-nomad-black text-white px-8 py-4 rounded-full text-xs font-bold tracking-[0.2em] uppercase hover:bg-nomad-gold transition-colors inline-flex items-center gap-3">
                    <Tag size={18} /> Get Price
                  </button>
                  <a href={quoteUrl} target="_blank" rel="noopener noreferrer" className="bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase inline-flex items-center gap-3">
                    <MessageCircle size={18} /> Get Price on WhatsApp
                  </a>
                </div>
              )}
            </div>
          )}

          {activeTab === 'price' && (
            <div role="tabpanel" id="panel-price" aria-labelledby="tab-price" className="grid lg:grid-cols-5 gap-8 lg:gap-12">
              <div className="lg:col-span-3 space-y-8">
                <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
                  <span className="text-nomad-gold text-xs font-bold tracking-[0.2em] uppercase">Model &amp; Configuration</span>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold mt-2 mb-4">{product.title}</h2>
                  {isPreOwned && <p className="inline-block mb-4 text-[10px] font-bold uppercase tracking-widest text-nomad-gold bg-nomad-gold/10 px-3 py-1.5 rounded-full">Condition: Pre-Owned</p>}
                  <p className="text-gray-600 leading-relaxed mb-3">
                    {isQuote ? 'Price on request. ' : ''}
                    {isPreOwned ? 'This is a Pre-Owned machine, inspected, serviced, descaled and calibrated by Coffee Machines Hub technicians. ' : ''}
                    {groupCount === 2 && <>Configuration quoted: <strong>2-Group</strong>. </>}
                    {groupCount === 3 && <>Configuration quoted: <strong>3-Group flagship</strong> (2-Group availability upon request). </>}
                    Commercial coffee equipment pricing in Pakistan depends on configuration, finish and the current import exchange rate, so we share a current written quote instead of a fixed list price.
                  </p>
                  {!isQuote && product.price > 0 && <p className="text-lg font-bold text-nomad-black">Indicative price: Rs. {product.price.toLocaleString()} <span className="text-xs font-normal text-gray-500">(confirm current price on WhatsApp)</span></p>}
                  {!isQuote && !(product.price > 0) && <p className="text-lg font-bold text-nomad-black">Price on Request</p>}
                </section>
              </div>
              <div className="lg:col-span-2">
                <section className="bg-nomad-black text-white rounded-2xl p-6 md:p-8">
                  <h3 className="font-serif font-bold text-xl mb-2">How to Get Your Exact Quote</h3>
                  <p className="text-sm text-gray-300 leading-relaxed mb-6">Message us the model and your café details and we will reply with the current price and availability.</p>
                  <a href={quoteUrl} target="_blank" rel="noopener noreferrer" className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-colors flex items-center justify-center gap-3 mb-3">
                    <MessageCircle size={18} /> Get Exact Price on WhatsApp
                  </a>
                  <a href={phoneHref} className="w-full border border-white/30 hover:border-nomad-gold hover:text-nomad-gold text-white py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-colors flex items-center justify-center gap-3">
                    <Phone size={18} /> Call {PHONE}
                  </a>
                  <div className="mt-6 pt-6 border-t border-white/10 space-y-1 text-sm text-gray-300">
                    {plainShowrooms ? (
                      <>
                        <p><strong className="text-white">Coffee Machines Hub:</strong> 189/F, P Block, Model Town Extension, Lahore · <a href={BRANCH_MAPS[0].mapUrl} target="_blank" rel="noopener noreferrer" className="text-nomad-gold hover:text-white underline underline-offset-2">View on map</a></p>
                        <p><strong className="text-white">Coffee Machines Hub:</strong> Street 2, Al Jannat Garden, Lehtrar Road, Islamabad · <a href={BRANCH_MAPS[1].mapUrl} target="_blank" rel="noopener noreferrer" className="text-nomad-gold hover:text-white underline underline-offset-2">View on map</a></p>
                        {contactEmail && <p><a href={'mailto:' + contactEmail} className="text-nomad-gold hover:text-white">{contactEmail}</a></p>}
                      </>
                    ) : BRANCHES.map(b => {
                      const map = BRANCH_MAPS.find(m => m.name === b.name);
                      return <p key={b.name}><strong className="text-white">{b.name}:</strong> {b.address}{map && <> · <a href={map.mapUrl} target="_blank" rel="noopener noreferrer" className="text-nomad-gold hover:text-white underline underline-offset-2">View on map</a></>}</p>;
                    })}
                    <p>Open daily 11:00 AM – 11:00 PM.</p>
                  </div>
                </section>
              </div>
            </div>
          )}
        </div>

        {isQuote && <ProductQuotePanel product={product} finish={selectedFinish?.name} />}

        {/* Key features */}
        {features.length > 0 && (
          <section aria-labelledby="features-heading" className="mb-16 md:mb-20">
            <h2 id="features-heading" className="text-2xl md:text-3xl font-serif font-bold mb-8">{product.featuresHeading || 'Key features'}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map((f, i) => {
                const Icon = IconMap[f.icon as keyof typeof IconMap] || Settings;
                return (
                  <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6">
                    <div className="w-10 h-10 rounded-full bg-nomad-gold/10 text-nomad-gold flex items-center justify-center mb-4"><Icon size={20} strokeWidth={1.5} /></div>
                    <h3 className="font-serif font-bold text-lg mb-2">{f.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{f.content}</p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Ideal for + grinder pairing + included */}
        <div className="grid lg:grid-cols-3 gap-6 mb-16 md:mb-20">
          <section aria-labelledby="ideal-heading" className="bg-white border border-gray-200 rounded-2xl p-6">
            <h2 id="ideal-heading" className="font-serif font-bold text-xl mb-4">Ideal for</h2>
            <ul className="space-y-3">
              {idealFor.map(item => <li key={item} className="flex gap-3 text-sm text-gray-600"><CheckCircle size={18} className="text-nomad-gold shrink-0 mt-0.5" />{item}</li>)}
            </ul>
          </section>
          <section aria-labelledby="pairing-heading" className="bg-white border border-gray-200 rounded-2xl p-6">
            <h2 id="pairing-heading" className="font-serif font-bold text-xl mb-4">Recommended grinder pairing</h2>
            {product.pairings && product.pairings.length > 0 ? (
              <ul className="space-y-3">
                {product.pairings.map(item => <li key={item} className="flex gap-3 text-sm text-gray-600"><CheckCircle size={18} className="text-nomad-gold shrink-0 mt-0.5" />{item}</li>)}
              </ul>
            ) : (
              <p className="text-sm text-gray-600">Ask us which automatic grinder suits this setup and your daily volume.</p>
            )}
            <Link to="/category/grinders" className="inline-flex items-center gap-2 mt-5 text-xs font-bold uppercase tracking-widest text-nomad-gold border-b border-nomad-gold/40 pb-1">
              Browse automatic coffee grinders <ArrowRight size={14} />
            </Link>
          </section>
          <section aria-labelledby="included-heading" className="bg-white border border-gray-200 rounded-2xl p-6">
            <h2 id="included-heading" className="font-serif font-bold text-xl mb-4">What's included</h2>
            <ul className="space-y-3">
              {included.map(item => <li key={item} className="flex gap-3 text-sm text-gray-600"><CheckCircle size={18} className="text-nomad-gold shrink-0 mt-0.5" />{item}</li>)}
            </ul>
          </section>
        </div>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="mb-16 md:mb-20 max-w-4xl">
          <h2 id="faq-heading" className="text-2xl md:text-3xl font-serif font-bold mb-6">{product.faqHeading || 'Questions before you buy'}</h2>
          <div className="border border-gray-200 rounded-3xl overflow-hidden bg-white">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.question} className="border-b border-gray-100 last:border-0">
                  <h3>
                    <button onClick={() => setOpenFaq(open ? null : i)} aria-expanded={open}
                      className="w-full py-5 px-6 flex items-center justify-between gap-4 text-left hover:bg-gray-50">
                      <span className="font-serif font-bold text-base text-nomad-black">{f.question}</span>
                      <ChevronDown size={18} className={'shrink-0 transition-transform ' + (open ? 'rotate-180' : '')} />
                    </button>
                  </h3>
                  <div className={'px-6 overflow-hidden transition-all ' + (open ? 'pb-5 max-h-96' : 'max-h-0')}>
                    <p className="text-sm text-gray-600 leading-relaxed">{f.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
          {product.id === 'nuova-simonelli-appia-life' && (
            <a href={quoteUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase">
              <MessageCircle size={18} /> Get Price on WhatsApp
            </a>
          )}
        </section>

        {(product.id === 'nuova-simonelli-appia-ii-2-group' || product.id === 'nuova-simonelli-appia-ii-3-group') && (
          <p className="mb-12 text-sm text-gray-600">Looking for a brand new machine? See the <Link to="/product/nuova-simonelli-appia-life" className="text-nomad-gold underline">Nuova Simonelli Appia Life</Link>.</p>
        )}

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section aria-labelledby="related-heading" className="pt-16 md:pt-20 border-t border-gray-200">
            <div className="text-center mb-12">
              <span className="text-nomad-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Complete Your Setup</span>
              <h2 id="related-heading" className="text-3xl font-serif font-bold">Related machines</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {relatedProducts.map(p => <div key={p.id}><ProductCard product={p} /></div>)}
            </div>
          </section>
        )}
      </div>

      {isQuote && !product.soldOut && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-[80] bg-nomad-paper/95 backdrop-blur border-t border-nomad-black/10 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="flex gap-2">
            <button onClick={handleGetPrice} className="flex-1 bg-nomad-black text-white py-3.5 rounded-full text-[11px] font-bold uppercase tracking-widest">Get Price</button>
            <a href={quoteUrl} target="_blank" rel="noopener noreferrer" className="flex-1 bg-green-600 text-white py-3.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-center">WhatsApp</a>
            <a href={'tel:' + PHONE} className="px-4 py-3.5 rounded-full border border-nomad-black/20 text-[11px] font-bold uppercase tracking-widest">Call</a>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
