
import React, { useEffect, Suspense, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';
import FeaturesBanner from './components/FeaturesBanner';
import ScrollToTop from './components/ScrollToTop';

// Production lazy loading strategy
const Home = React.lazy(() => import('./pages/Home'));
const Shop = React.lazy(() => import('./pages/Shop'));
const ProductDetail = React.lazy(() => import('./pages/ProductDetail'));
const Services = React.lazy(() => import('./pages/Services'));
const About = React.lazy(() => import('./pages/About'));
const Blogs = React.lazy(() => import('./pages/Blogs'));
const BlogPost = React.lazy(() => import('./pages/BlogPost'));
const Contact = React.lazy(() => import('./pages/Contact'));
const LandingPage = React.lazy(() => import('./pages/LandingPage'));
const CafeRoiCalculator = React.lazy(() => import('./pages/CafeRoiCalculator'));
const BookShowroomDemo = React.lazy(() => import('./pages/BookShowroomDemo'));
const CafeSetupMatcher = React.lazy(() => import('./pages/CafeSetupMatcher'));
const CoffeeMachineServiceBooking = React.lazy(() => import('./pages/CoffeeMachineServiceBooking'));
const Warranty = React.lazy(() => import('./pages/Warranty'));
const PolicyPage = React.lazy(() => import('./pages/PolicyPage'));
const CafeSetupPackages = React.lazy(() => import('./pages/CafeSetupPackages'));
const CoffeeAcademyPakistan = React.lazy(() => import('./pages/CoffeeAcademyPakistan'));
const CafeSetupBundles = React.lazy(() => import('./pages/CafeSetupBundles'));
const OfficeCoffeeMachines = React.lazy(() => import('./pages/OfficeCoffeeMachines'));
const Cart = React.lazy(() => import('./pages/Cart'));
const Login = React.lazy(() => import('./pages/Login'));
const Profile = React.lazy(() => import('./pages/Profile'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

// Admin Pages
const AdminLogin = React.lazy(() => import('./pages/admin/AdminLogin'));
const Dashboard = React.lazy(() => import('./pages/admin/Dashboard'));
const ProductManager = React.lazy(() => import('./pages/admin/ProductManager'));
const OrderManager = React.lazy(() => import('./pages/admin/OrderManager'));
const ContentManager = React.lazy(() => import('./pages/admin/ContentManager'));
const BlogManager = React.lazy(() => import('./pages/admin/BlogManager'));
const CategoryManager = React.lazy(() => import('./pages/admin/CategoryManager'));
const MessageManager = React.lazy(() => import('./pages/admin/MessageManager'));

const PageWrapper = ({ children }: { children?: React.ReactNode }) => {
  const { pathname } = useLocation();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  // Dynamic Observer for async content
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    const handleMutations = (mutations: MutationRecord[]) => {
      mutations.forEach(mutation => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach(node => {
            if (node instanceof HTMLElement) {
               if (node.classList.contains('fade-up-init')) {
                 observer.observe(node);
               }
               // Also check descendants
               const descendants = node.querySelectorAll('.fade-up-init');
               descendants.forEach(d => observer.observe(d));
            }
          });
        }
      });
    };

    const mutationObserver = new MutationObserver(handleMutations);
    
    if (document.getElementById('root')) {
      mutationObserver.observe(document.getElementById('root')!, {
        childList: true,
        subtree: true
      });
    }

    // Initial scan
    document.querySelectorAll('.fade-up-init').forEach(el => observer.observe(el));

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return (
    <div ref={wrapperRef} className="animate-fade-in min-h-screen">
      <Suspense fallback={null}>
        {children}
      </Suspense>
      <ScrollToTop />
    </div>
  );
};

const LayoutWithHeaderFooter = ({ children }: { children?: React.ReactNode }) => {
  const [footerHeight, setFooterHeight] = useState(0);
  const [revealFooter, setRevealFooter] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const sync = () => setRevealFooter(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!footerRef.current) return;
    
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setFooterHeight(entry.contentRect.height);
      }
    });

    observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col min-h-screen relative">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[300] focus:bg-white focus:text-nomad-black focus:px-4 focus:py-2 focus:rounded-md">Skip to content</a>
      <Header />
      
      {/* Desktop keeps the footer reveal. Mobile uses a normal footer so the tall
          link columns do not leave a long empty brown scroll. */}
      <div 
        className="relative z-10"
        style={revealFooter ? { marginBottom: `${footerHeight}px` } : undefined}
      >
        <main id="main-content" tabIndex={-1} className="flex-grow min-h-screen outline-none">
          {children}
        </main>
        <FeaturesBanner />
      </div>

      <div 
        ref={footerRef}
        className={revealFooter ? 'fixed bottom-0 left-0 w-full z-0' : 'relative z-10'}
      >
        <Footer />
      </div>
      
      <WhatsAppWidget />
    </div>
  );
};

// The app shell (header, page, footer) renders immediately. There is no
// full-screen loading splash any more: it hid all content from visitors and
// search engines (Google indexed "Preparing your premium brewing experience...").
// Pages show their own lightweight skeletons while Supabase data loads.
const AppContent = () => {
  return (
    <Router>
      <PageWrapper>
        <Routes>
          {/* Admin Routes (No Layout) */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/products" element={<ProductManager />} />
          <Route path="/admin/categories" element={<CategoryManager />} />
          <Route path="/admin/orders" element={<OrderManager />} />
          <Route path="/admin/messages" element={<MessageManager />} />
          <Route path="/admin/blogs" element={<BlogManager />} />
          <Route path="/admin/content" element={<ContentManager />} />
          
          {/* Main App Routes */}
          <Route path="*" element={
            <LayoutWithHeaderFooter>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/category/:slug" element={<Shop />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/blogs" element={<Blogs />} />
                  <Route path="/blogs/:id" element={<BlogPost />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/commercial-coffee-machine-prices-pakistan" element={<LandingPage />} />
                  <Route path="/commercial-coffee-machines-lahore" element={<LandingPage />} />
                  <Route path="/commercial-coffee-machines-islamabad" element={<LandingPage />} />
                  <Route path="/commercial-coffee-grinders-pakistan" element={<LandingPage />} />
                  <Route path="/espresso-machine-repair-lahore" element={<LandingPage />} />
                  <Route path="/espresso-machine-repair-islamabad" element={<LandingPage />} />
                  <Route path="/commercial-coffee-machines-karachi" element={<LandingPage />} />
                  <Route path="/cafe-roi-calculator" element={<CafeRoiCalculator />} />
                  <Route path="/book-showroom-demo" element={<BookShowroomDemo />} />
                  <Route path="/cafe-setup-matcher" element={<CafeSetupMatcher />} />
                  <Route path="/coffee-machine-service-booking" element={<CoffeeMachineServiceBooking />} />
                  <Route path="/warranty" element={<Warranty />} />
                  <Route path="/shipping-policy" element={<PolicyPage />} />
                  <Route path="/returns-exchange" element={<PolicyPage />} />
                  <Route path="/privacy-policy" element={<PolicyPage />} />
                  <Route path="/terms-of-service" element={<PolicyPage />} />
                  <Route path="/cafe-setup-packages" element={<CafeSetupPackages />} />
                  <Route path="/coffee-academy-pakistan" element={<CoffeeAcademyPakistan />} />
                  <Route path="/cafe-setup-bundles-pakistan" element={<CafeSetupBundles />} />
                  <Route path="/office-coffee-machines-pakistan" element={<OfficeCoffeeMachines />} />
                  <Route path="/brands/:slug" element={<LandingPage />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
            </LayoutWithHeaderFooter>
          } />
        </Routes>
      </PageWrapper>
    </Router>
  );
};

const App = () => (
  <StoreProvider>
      <AppContent />
  </StoreProvider>
);

export default App;
