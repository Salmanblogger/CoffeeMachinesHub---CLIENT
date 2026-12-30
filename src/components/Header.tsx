import SearchSuggest from './SearchSuggest';
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Phone, Search, User, ShoppingBag, Menu, X, ChevronDown, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { useStore } from '../context/StoreContext';
import { categoryPath } from '../data/categories';
import { categoryDisplayLabel, storefrontSubcategories } from '../data/storefrontNav';
import {
  MAIN_NAV,
  isNavHrefActive,
  type MainNavItem,
  type NavGroup,
} from '../data/mainNav';

const Header: React.FC = () => {
  const { cart, categories, siteContent, currentUser } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDrawerSection, setOpenDrawerSection] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const contactPhone = siteContent.contact?.phone || '+923104811011';
  const rawDigits = contactPhone.replace(/[^0-9]/g, '');
  let displayPhone = contactPhone;
  if (rawDigits.length === 11 && rawDigits.startsWith('03')) {
    displayPhone = rawDigits.replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3');
  } else if (rawDigits.length === 12 && rawDigits.startsWith('923')) {
    displayPhone = '+' + rawDigits.replace(/(\d{2})(\d{3})(\d{3})(\d{4})/, '$1 $2 $3 $4');
  }

  let waPhone = rawDigits;
  if (waPhone.startsWith('0')) {
    waPhone = '92' + waPhone.substring(1);
  } else if (!waPhone.startsWith('92') && waPhone.length === 10) {
    waPhone = '92' + waPhone;
  }

  const isHome = location.pathname === '/';
  const isTransparentRoute =
    isHome ||
    location.pathname === '/shop' ||
    location.pathname.startsWith('/category/') ||
    location.pathname.startsWith('/brands/') ||
    [
      '/commercial-coffee-machine-prices-pakistan',
      '/commercial-coffee-machines-lahore',
      '/commercial-coffee-machines-islamabad',
      '/commercial-coffee-machines-karachi',
      '/commercial-coffee-grinders-pakistan',
      '/espresso-machine-repair-lahore',
      '/espresso-machine-repair-islamabad',
      '/cafe-roi-calculator',
      '/book-showroom-demo',
      '/cafe-setup-matcher',
      '/coffee-machine-service-booking',
      '/warranty',
      '/cafe-setup-packages',
      '/services',
      '/coffee-academy-pakistan',
      '/cafe-setup-bundles-pakistan',
      '/office-coffee-machines-pakistan',
    ].includes(location.pathname);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const trendingTerms = siteContent.home.trendingTags || ['Commercial Machines', 'Espresso Machines', 'Grinders', 'Pre-Owned'];

  const shopGroups: NavGroup[] = [
    {
      title: 'Shop categories',
      links: [
        { label: 'All equipment', href: '/shop' },
        ...categories.map((category) => ({
          label: categoryDisplayLabel(category.title),
          href: categoryPath(category.title),
        })),
      ],
    },
    ...categories.map((category) => ({
      title: categoryDisplayLabel(category.title),
      links: storefrontSubcategories(category.items).map((item) => ({
        label: item,
        href: categoryPath(category.title) + '?subcategory=' + encodeURIComponent(item),
      })),
    })),
  ];

  const navItems: MainNavItem[] = MAIN_NAV.map((item) =>
    item.label === 'Shop' ? { ...item, groups: shopGroups } : item
  );

  useEffect(() => {
    const handleScroll = () => {
      const threshold = isHome ? Math.max(window.innerHeight * 0.55, 280) : 10;
      setIsScrolled(window.scrollY > threshold);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setOpenDrawerSection(null);
    setSearchOpen(false);
  }, [location]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setSearchOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (searchOpen || mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [searchOpen, mobileMenuOpen]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  const getHeaderClasses = () => {
    if (isScrolled) {
      return 'bg-nomad-paper shadow-sm py-3 text-nomad-black border-b border-nomad-black/5';
    }
    if (isTransparentRoute && !mobileMenuOpen) {
      return 'bg-transparent py-4 md:py-6 text-white';
    }
    return 'bg-nomad-paper py-4 md:py-6 text-nomad-black shadow-sm border-b border-nomad-black/5';
  };

  const getLogoFill = () => {
    if (isScrolled) return '#3B261B';
    if (isTransparentRoute && !mobileMenuOpen) return 'white';
    return '#3B261B';
  };

  const getNavLinkClass = () => {
    if (isScrolled) return 'text-nomad-black hover:text-nomad-gold';
    if (isTransparentRoute && !mobileMenuOpen) return 'text-white hover:text-nomad-paper';
    return 'text-nomad-black hover:text-nomad-gold';
  };

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setOpenDrawerSection(null);
  };

  return (
    <>
      <header className={`fixed top-0 w-full z-[100] transition-all duration-300 ease-in-out ${getHeaderClasses()}`}>
        <div className="container mx-auto px-4 md:px-8 xl:px-12 flex items-center h-full relative">
          <div className="flex items-center justify-start z-[110] shrink-0">
            <button
              className="xl:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-nomad-gold rounded-md min-h-11 min-w-11 inline-flex items-center justify-center mr-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="site-drawer"
            >
              {mobileMenuOpen ? <X size={24} className="text-nomad-black" /> : <Menu size={24} className={isTransparentRoute && !isScrolled ? 'text-white' : 'text-nomad-black'} />}
            </button>

            <Link to="/" className="hidden md:block transition-transform hover:scale-105 origin-left">
              <Logo className={`transition-all duration-300 ${isScrolled ? 'h-12 lg:h-14' : 'h-14 lg:h-16'}`} fill={getLogoFill()} />
            </Link>
          </div>

          <Link to="/" className="md:hidden absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[110]">
            <Logo className={`transition-all duration-300 ${isScrolled ? 'h-12' : 'h-14'}`} fill={mobileMenuOpen ? '#3B261B' : getLogoFill()} />
          </Link>

          <nav className="hidden xl:flex flex-1 items-center justify-center gap-4 2xl:gap-6 px-4" aria-label="Main">
            {navItems.map((item) => {
              const active = isNavHrefActive(item.href, location.pathname, location.search);
              const hasMenu = Boolean(item.groups && item.groups.length);
              return (
                <div
                  key={item.label}
                  className="relative h-full flex items-center py-2"
                  onMouseEnter={() => hasMenu && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {hasMenu ? (
                    <button
                      type="button"
                      className={`text-[10px] 2xl:text-[11px] font-bold tracking-[0.16em] uppercase transition-colors duration-300 flex items-center gap-1 ${getNavLinkClass()} ${active ? 'opacity-100 underline decoration-2 underline-offset-4' : 'opacity-90 hover:opacity-100'}`}
                      aria-expanded={activeDropdown === item.label}
                      aria-haspopup="true"
                      onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                    >
                      {item.label}
                      <ChevronDown size={10} className="mt-0.5" />
                    </button>
                  ) : (
                    <Link
                      to={item.href}
                      className={`text-[10px] 2xl:text-[11px] font-bold tracking-[0.16em] uppercase transition-colors duration-300 ${getNavLinkClass()} ${active ? 'opacity-100 underline decoration-2 underline-offset-4' : 'opacity-90 hover:opacity-100'}`}
                    >
                      {item.label}
                    </Link>
                  )}

                  {hasMenu && activeDropdown === item.label && item.groups && (
                    <div className={`absolute top-full pt-3 z-40 ${item.label === 'Shop' ? 'left-0' : 'left-1/2 -translate-x-1/2'}`}>
                      <div className={`bg-nomad-paper shadow-xl border border-nomad-black/5 text-nomad-black rounded-2xl p-6 ${item.label === 'Shop' ? 'w-[min(92vw,980px)]' : 'w-72'}`}>
                        {item.label === 'Shop' ? (
                          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                            {item.groups.map((group) => (
                              <div key={group.title}>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-nomad-black/40 mb-3">{group.title}</p>
                                <ul className="space-y-2">
                                  {group.links.map((link) => (
                                    <li key={link.href + link.label}>
                                      <Link to={link.href} className="text-sm font-medium text-nomad-black/75 hover:text-nomad-gold" onClick={closeMenus}>
                                        {link.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <ul className="space-y-2">
                            {item.groups[0].links.map((link) => (
                              <li key={link.href}>
                                <Link to={link.href} className="block text-sm font-medium text-nomad-black/75 hover:text-nomad-gold py-1" onClick={closeMenus}>
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                        {item.label !== 'Shop' && (
                          <Link to={item.href} className="mt-4 inline-block text-[10px] font-bold uppercase tracking-widest text-nomad-gold" onClick={closeMenus}>
                            View {item.label}
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center justify-end space-x-1 md:space-x-2 z-[110] ml-auto shrink-0">
            <Link
              to="/book-showroom-demo"
              className={`hidden 2xl:inline-flex items-center px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border ${isTransparentRoute && !isScrolled && !mobileMenuOpen ? 'border-white/40 text-white hover:border-nomad-gold hover:text-nomad-gold' : 'border-nomad-black/15 text-nomad-black hover:border-nomad-gold hover:text-nomad-gold'}`}
            >
              Book a demo
            </Link>
            <a href="tel:+923104811011" className={`hidden lg:inline-flex items-center justify-center min-h-11 min-w-11 transition-colors ${getNavLinkClass()}`} aria-label="Call +92 310 4811011">
              <Phone strokeWidth={1.5} size={20} className={mobileMenuOpen ? 'text-nomad-black' : ''} />
            </a>
            <a href={`https://wa.me/${waPhone}`} target="_blank" rel="noopener noreferrer" className={`hidden md:inline-flex items-center justify-center min-h-11 min-w-11 transition-colors ${getNavLinkClass()}`} aria-label="WhatsApp +92 310 4811011">
              <MessageCircle strokeWidth={1.5} size={20} className={mobileMenuOpen ? 'text-nomad-black' : ''} />
            </a>
            <button onClick={() => setSearchOpen(true)} className={`transition-colors min-h-11 min-w-11 inline-flex items-center justify-center ${getNavLinkClass()}`} aria-label="Search">
              <Search strokeWidth={1.5} size={22} className={mobileMenuOpen ? 'text-nomad-black' : ''} />
            </button>
            <Link
              to={currentUser ? (currentUser.role === 'admin' ? '/admin' : '/profile') : '/login'}
              className={`transition-colors min-h-11 min-w-11 hidden sm:inline-flex items-center justify-center ${getNavLinkClass()}`}
              aria-label="Account"
            >
              <User strokeWidth={1.5} size={22} className={mobileMenuOpen ? 'text-nomad-black' : ''} />
            </Link>
            <Link to="/cart" className={`transition-colors min-h-11 min-w-11 inline-flex items-center justify-center relative ${getNavLinkClass()}`} aria-label="Cart">
              <ShoppingBag strokeWidth={1.5} size={22} className={mobileMenuOpen ? 'text-nomad-black' : ''} />
              <span className={`absolute -top-1 -right-1 w-3.5 h-3.5 bg-nomad-gold rounded-full flex items-center justify-center text-[8px] font-bold text-white transition-transform ${cartCount > 0 ? 'scale-100' : 'scale-0'}`}>{cartCount}</span>
            </Link>
          </div>
        </div>

        <div className={`fixed inset-0 bg-[#3B261B] z-[200] flex flex-col items-center justify-center transition-all duration-500 ${searchOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <button onClick={() => setSearchOpen(false)} className="absolute top-10 right-10 text-white/50 hover:text-white p-2 transition-transform hover:rotate-90 duration-300" aria-label="Close Search">
            <X size={40} strokeWidth={1} />
          </button>
          <div className="w-full max-w-5xl px-6 relative animate-slide-up">
            <SearchSuggest variant="overlay" inputRef={searchInputRef} onNavigate={() => setSearchOpen(false)} />
            <div className="mt-16 text-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 block mb-6">Trending Now</span>
              <div className="flex flex-wrap justify-center gap-4">
                {trendingTerms.map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      navigate(`/shop?search=${encodeURIComponent(term)}`);
                      setSearchOpen(false);
                    }}
                    className="bg-white/10 hover:bg-white text-white hover:text-[#3B261B] px-6 py-3 rounded-full text-sm font-medium transition-all duration-300"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          id="site-drawer"
          className={`fixed inset-y-0 left-0 w-[88%] max-w-sm h-screen bg-nomad-paper z-[150] transform transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] flex flex-col shadow-2xl ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
          aria-hidden={!mobileMenuOpen}
        >
          <div className="p-6 border-b border-gray-200 mt-10 flex items-center justify-between gap-4">
            <Logo className="h-14 w-auto" fill="#3B261B" />
            <button type="button" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-full hover:bg-white text-nomad-black" aria-label="Close menu">
              <X size={22} />
            </button>
          </div>
          <nav className="flex-grow overflow-y-auto p-6 space-y-2" aria-label="Mobile">
            <Link to="/" className={`block rounded-xl px-3 py-3 text-lg font-serif font-bold ${location.pathname === '/' ? 'text-nomad-gold' : 'text-nomad-black'}`} onClick={closeMenus}>
              Home
            </Link>
            {navItems.map((item) => {
              const hasMenu = Boolean(item.groups && item.groups.length);
              const expanded = openDrawerSection === item.label;
              const active = isNavHrefActive(item.href, location.pathname, location.search);
              if (!hasMenu) {
                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={`block rounded-xl px-3 py-3 text-lg font-serif font-bold ${active ? 'text-nomad-gold' : 'text-nomad-black'}`}
                    onClick={closeMenus}
                  >
                    {item.label}
                  </Link>
                );
              }
              return (
                <div key={item.label} className="rounded-xl">
                  <div className="flex items-center">
                    <Link to={item.href} className={`flex-1 px-3 py-3 text-lg font-serif font-bold ${active ? 'text-nomad-gold' : 'text-nomad-black'}`} onClick={closeMenus}>
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      className="min-h-11 min-w-11 inline-flex items-center justify-center text-nomad-black"
                      aria-expanded={expanded}
                      aria-label={`${expanded ? 'Collapse' : 'Expand'} ${item.label}`}
                      onClick={() => setOpenDrawerSection(expanded ? null : item.label)}
                    >
                      <ChevronDown size={18} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  {expanded && item.groups && (
                    <div className="pb-3 pl-3 space-y-4">
                      {item.groups.map((group) => (
                        <div key={group.title}>
                          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-nomad-gold mb-2 px-3">{group.title}</p>
                          {group.links.map((link) => (
                            <Link
                              key={link.href + link.label}
                              to={link.href}
                              className="block rounded-xl px-3 py-2 text-sm font-semibold text-nomad-black hover:bg-white hover:text-nomad-gold"
                              onClick={closeMenus}
                            >
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link to="/book-showroom-demo" className="mt-4 inline-flex items-center justify-center w-full px-4 py-3 rounded-full bg-nomad-black text-white text-xs font-bold uppercase tracking-widest" onClick={closeMenus}>
              Book a demo
            </Link>
          </nav>
          <div className="p-6 bg-nomad-gray border-t border-gray-200 space-y-4">
            <a href="tel:+923104811011" className="flex items-center space-x-3 text-sm font-bold uppercase tracking-wider text-gray-600 hover:text-nomad-black">
              <Phone size={18} /> <span>Call {displayPhone}</span>
            </a>
            <a href={`https://wa.me/${waPhone}`} target="_blank" rel="noreferrer" className="flex items-center space-x-3 text-sm font-bold uppercase tracking-wider text-gray-600 hover:text-nomad-black">
              <MessageCircle size={18} /> <span>WhatsApp</span>
            </a>
            <Link
              to={currentUser ? (currentUser.role === 'admin' ? '/admin' : '/profile') : '/login'}
              className="block text-xs font-bold uppercase tracking-widest text-nomad-black"
              onClick={closeMenus}
            >
              {currentUser ? (currentUser.role === 'admin' ? 'Dashboard' : 'My Account') : 'Sign In'}
            </Link>
          </div>
        </div>

        {mobileMenuOpen && <div className="fixed inset-0 bg-black/50 z-[140] backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>}
      </header>
    </>
  );
};

export default Header;
