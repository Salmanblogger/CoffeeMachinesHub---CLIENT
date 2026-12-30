
import React, { createContext, useContext, useState, useEffect, useMemo, useRef } from 'react';
import { Product, BlogPost, Order, User, SiteContent, NavCategory, Testimonial, Message, CartItem } from '../types';
import { DEFAULT_BLOG_POSTS } from '../data/defaultBlogs';
import { isPlaceholderBlogPost } from '../data/blogFilters';
import { DEFAULT_PRODUCTS, mergeWithDefaultProducts, PRE_OWNED_CATEGORY } from '../data/defaultProducts';
import { fromDbRow, toModernPayload, toLegacyPayload, isMissingColumnError } from '../data/productDb';
import { BRAND_LOGOS, INITIAL_CATEGORIES, FAQS } from '../constants';
import { resolveSocials } from '../data/socialProfiles';
import { supabase } from '../supabase';
import { useToast } from './ToastContext';

interface StoreContextType {
  products: Product[];
  /** Ids of built-in products that are not (yet) saved in Supabase; the admin cannot edit these. */
  builtInProductIds: string[];
  categories: NavCategory[];
  siteContent: SiteContent;
  currentUser: User | null;
  /** True until both public data and the auth session have been checked. */
  loading: boolean;
  /** True until products, blogs and content have loaded. */
  dataLoading: boolean;
  cart: CartItem[];
  login: (e: string, p: string) => Promise<User | null>;
  requestPasswordReset: (e: string) => Promise<void>;
  register: (e: string, p: string, n: string) => Promise<void>;
  logout: () => Promise<void>;
  addToCart: (p: Product) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, d: number) => void;
  clearCart: () => void;
  createOrder: (o: any) => Promise<string>;
  updateOrderStatus: (id: string, s: any) => Promise<void>;
  addMessage: (m: any) => Promise<void>;
  markMessageRead: (id: string, status: boolean) => Promise<void>;
  deleteMessage: (id: string) => Promise<void>;
  toggleWishlist: (id: string) => Promise<void>;
  updateUserProfile: (d: any) => Promise<void>;
  uploadFile: (f: File, bucket: string) => Promise<string>;
  updateSiteContent: (s: keyof SiteContent, d: any) => Promise<void>;
  setCategories: (c: NavCategory[]) => Promise<void>;
  /** Blog posts saved in Supabase (used by the admin Blog manager). */
  blogPosts: BlogPost[];
  /** Built-in SEO guides merged with saved posts, without duplicates (used by /blogs). */
  publishedBlogPosts: BlogPost[];
  addBlogPost: (b: BlogPost) => Promise<void>;
  updateBlogPost: (b: BlogPost) => Promise<void>;
  removeBlogPost: (id: string) => Promise<void>;
  testimonials: Testimonial[];
  addTestimonial: (t: Testimonial) => Promise<void>;
  updateTestimonial: (t: Testimonial) => Promise<void>;
  removeTestimonial: (id: string) => Promise<void>;
  messages: Message[];
  orders: Order[];
  addProduct: (p: Product) => Promise<void>;
  updateProduct: (p: Product) => Promise<void>;
  removeProduct: (id: string) => Promise<void>;
}

const defaultSiteContent: SiteContent = {
  hero: { 
    title: "Coffee Machines Hub", 
    subtitle: "Commercial coffee machines, automatic coffee grinders and barista equipment from La Marzocco, Nuova Simonelli, Victoria Arduino and more, with free delivery and installation in Lahore and Islamabad.", 
    videoUrl: "", 
    buttonText: "Shop Now" 
  },
  home: { 
    brands: BRAND_LOGOS, 
    collectionTitle: "Collections", 
    collectionSubtitle: "Shop Coffee Machines by Category", 
    featuredTitle: "Commercial Coffee Machines", 
    favoritesTitle: "Essentials", 
    favoritesSubtitle: "Barista Equipment & Favourites", 
    partnersText: "Trusted Partners & Global Brands", 
    marqueeText: "Free Delivery & Installation in Lahore and Islamabad • Commercial Coffee Machines • Commercial Espresso Machines • Automatic Coffee Grinders • Barista Equipment • Technical Support Across Pakistan",
    trendingTags: ['Commercial Machines', 'Espresso Machines', 'Grinders', 'Accessories']
  },
  shop: { 
    heroTitle: "Commercial Coffee Machines & Grinders", 
    heroSubtitle: "Compare commercial coffee machine prices in Pakistan: La Marzocco, Nuova Simonelli, Victoria Arduino and Rancilio machines, Mahlkönig and Fiorenzato automatic coffee grinders and barista equipment. Free delivery & installation in Lahore and Islamabad." 
  },
  services: { 
    heroTitle: "Installation, Repair \n & Barista Training", 
    heroSubtitle: "Coffee machine sourcing, free delivery and installation in Lahore and Islamabad, barista training and technical support for cafés, restaurants and offices across Pakistan.", 
    heroImage: "/images/services-tech.jpg", 
    section1Title: "Café & Business Equipment", 
    section1Text: "Opening or upgrading a café, restaurant or office? We help you choose the right espresso machine, grinder and barista tools for your volume and budget, with free delivery and installation in Lahore and Islamabad.", 
    section1Image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800",
    section1List: ["Free Delivery & Installation in Lahore and Islamabad", "Machine Selection & Setup", "Volume Pricing for Businesses"],
    section2Title: "Barista Training", 
    section2Text: "Barista training in Lahore for your café or office team: dosing, tamping, milk steaming and daily machine care, so every shot is consistent.", 
    section2Image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=800", 
    section3Title: "Technical Support & Servicing", 
    section3Text: "Minimising downtime is crucial. Our technicians help with installation, descaling, servicing and repairs for espresso and commercial coffee machines.", 
    section3Image: "https://images.unsplash.com/photo-1522923985141-860e65383563?auto=format&fit=crop&q=80&w=800" 
  },
  about: { 
    heroTitle: "The Pursuit of \n Excellence", 
    heroSubtitle: "Commercial coffee machines, automatic coffee grinders and barista equipment, supplied, installed and supported from our showrooms in Model Town Extension, Lahore and on Lehtrar Road, Islamabad.", 
    heroImage: "/images/about-showroom.jpg", 
    storyTitle: "Your Coffee Machine Specialist in Lahore", 
    storyText: "Coffee Machines Hub is a Lahore-based coffee machine specialist supplying commercial coffee machines, commercial espresso machines, automatic coffee grinders and barista equipment to cafés, restaurants, hotels and offices across Pakistan.", 
    values: [{ title: "Quality", text: "We never compromise on the quality of our machines and equipment." }] 
  },
  contact: { 
    address: "Lahore Showroom: 189/F, P Block, Model Town Extension, Lahore | Islamabad Showroom: Street 2, Al Jannat Garden, Lehtrar Road, Islamabad", 
    email: "coffeemachineshub@gmail.com", 
    phone: "+923104811011", 
    faqs: FAQS 
  },
  footer: { 
    description: "Commercial coffee machines, automatic coffee grinders and barista equipment, with technical support in Lahore and across Pakistan.",
    companyLinks: [
      { label: "Our Story", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Journal", href: "/blogs" },
      { label: "Contact", href: "/contact" }
    ],
    legalLinks: [
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Returns & Exchange", href: "/returns-exchange" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" }
    ]
  },
  socials: {
    instagram: "https://www.instagram.com/coffeemachineshub/",
    facebook: "https://www.facebook.com/profile.php?id=61572351976078",
    youtube: "",
    twitter: ""
  },
  team: []
};

// Coffee Machines Hub does not sell coffee beans. Saved CMS text (Admin > Content)
// may still contain old bean/roast copy; fall back to the default for any such
// field so it never reaches customers or search engines.
const UNWANTED_COPY = /\b(beans?|roast(ed|ing|s|ery)?|arabica|robusta|bean-to-cup)\b/i;

const scrubUnwantedCopy = (value: any, fallback: any): any => {
  if (typeof value === 'string') return UNWANTED_COPY.test(value) ? fallback : value;
  if (Array.isArray(value)) {
    if (value.every(v => typeof v === 'string')) {
      const kept = value.filter(v => !UNWANTED_COPY.test(v));
      return kept.length > 0 ? kept : fallback;
    }
    return value.map((v, i) => scrubUnwantedCopy(v, Array.isArray(fallback) ? fallback[i] : undefined));
  }
  if (value && typeof value === 'object') {
    const out: any = { ...value };
    Object.keys(out).forEach(k => {
      out[k] = scrubUnwantedCopy(out[k], fallback && typeof fallback === 'object' ? fallback[k] : undefined);
      if (out[k] === undefined) delete out[k];
    });
    return out;
  }
  return value;
};

// Saved CMS hero images may still point at the old cafe / roasted-bean stock photos.
// Fall back to the equipment showroom defaults for those.
const OLD_HERO_IMAGES = ['photo-1495474472287-4d71bcdd2085', 'photo-1447933601403-0c6688de566e'];
const HERO_IMAGE_FALLBACKS: Record<string, string> = {
  services: '/images/services-tech.jpg',
  about: '/images/about-showroom.jpg',
};

// Saved CMS content (Admin > Content) may still hold the old Lahore showroom
// address. Replace any such string with the current Lahore & Islamabad showrooms.
const OLD_ADDRESS_COPY = /(city\s*star|g-22|link\s*(rd|road))/i;

const replaceOldAddress = (value: any, fallback: any): any => {
  if (typeof value === 'string') return OLD_ADDRESS_COPY.test(value) ? (typeof fallback === 'string' ? fallback : defaultSiteContent.contact.address) : value;
  if (Array.isArray(value)) return value.map((v, i) => replaceOldAddress(v, Array.isArray(fallback) ? fallback[i] : undefined));
  if (value && typeof value === 'object') {
    const out: any = { ...value };
    Object.keys(out).forEach(k => {
      out[k] = replaceOldAddress(out[k], fallback && typeof fallback === 'object' ? fallback[k] : undefined);
    });
    return out;
  }
  return value;
};

const mergeContentSection = (key: string, current: any, data: any) => {
  const sectionDefault = (defaultSiteContent as any)[key];
  const merged = { ...current, ...replaceOldAddress(scrubUnwantedCopy(data, sectionDefault), sectionDefault) };
  const fallbackHero = HERO_IMAGE_FALLBACKS[key];
  if (fallbackHero && typeof merged.heroImage === 'string' && OLD_HERO_IMAGES.some(id => merged.heroImage.includes(id))) {
    merged.heroImage = fallbackHero;
  }
  // Empty Admin social fields keep the official Instagram and Facebook defaults.
  if (key === 'socials') return resolveSocials(merged);
  return merged;
};

// Supabase auth calls can hang if the auth lock is held; never wait forever.
const withTimeout = <T,>(p: PromiseLike<T>, ms: number, message: string): Promise<T> =>
  new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(message)), ms);
    Promise.resolve(p).then(
      v => { clearTimeout(t); resolve(v); },
      e => { clearTimeout(t); reject(e); }
    );
  });

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children?: React.ReactNode }) => {
  const { showToast } = useToast();
  const [savedProducts, setProducts] = useState<Product[]>([]);
  // Built-in featured machines + products saved in Supabase. Saved products win on matching id or name, so nothing is duplicated.
  const products = useMemo<Product[]>(() => mergeWithDefaultProducts(savedProducts), [savedProducts]);
  const builtInProductIds = useMemo<string[]>(() => { const have = new Set(products.map(p => p.id)); const saved = new Set(savedProducts.map(p => p.id)); return DEFAULT_PRODUCTS.filter(p => have.has(p.id) && !saved.has(p.id)).map(p => p.id); }, [products, savedProducts]);
  const [categories, setCategoriesStateRaw] = useState<NavCategory[]>(INITIAL_CATEGORIES);
  // Keep the Pre-Owned category available in filters/menus even when navigation was saved in Admin before it existed.
  const setCategoriesState = (list: NavCategory[]) => setCategoriesStateRaw(
    list.some(c => (c.title || '').trim().toLowerCase() === PRE_OWNED_CATEGORY.toLowerCase())
      ? list
      : [...list, { title: PRE_OWNED_CATEGORY, items: ['Pre-Owned Commercial Espresso Machines'], image: '/images/products/sanremo-cafe-racer-3-group.jpg', video: '' }]
  );
  const [siteContent, setSiteContent] = useState<SiteContent>(defaultSiteContent);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  // Built-in SEO guides + posts saved in Supabase. Saved posts win on matching id or title, so nothing is duplicated.
  const publishedBlogPosts = useMemo<BlogPost[]>(() => {
    const norm = (s: string) => (s || '').trim().toLowerCase();
    const visibleSaved = blogPosts.filter(p => !isPlaceholderBlogPost(p));
    const ids = new Set(visibleSaved.map(p => p.id));
    const titles = new Set(visibleSaved.map(p => norm(p.title)));
    return [...visibleSaved, ...DEFAULT_BLOG_POSTS.filter(p => !isPlaceholderBlogPost(p) && !ids.has(p.id) && !titles.has(norm(p.title)))];
  }, [blogPosts]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  
  const [cart, setCart] = useState<CartItem[]>([]);
  
  const [dataLoaded, setDataLoaded] = useState(false);
  const [authLoaded, setAuthLoaded] = useState(false);
  
  const loading = !dataLoaded || !authLoaded;

  useEffect(() => {
    if (!currentUser) {
        try {
            const saved = localStorage.getItem('cmh_cart');
            if (saved) setCart(JSON.parse(saved));
        } catch (e) {
            console.error("Cart init error", e);
        }
    }
  }, [currentUser === null]);

  // Safety Timer to force loading states if Supabase hangs
  useEffect(() => {
      const timer = setTimeout(() => {
          if (!dataLoaded || !authLoaded) {
              console.warn("Safety Timeout: Forcing load states after 10s of inactivity.");
              setDataLoaded(true);
              setAuthLoaded(true);
          }
      }, 10000);
      return () => clearTimeout(timer);
  }, [dataLoaded, authLoaded]);

  useEffect(() => {
    const fetchInitialData = async () => {
        try {
            const { data: cData } = await supabase.from('content').select('*');
            if (cData) {
                const newContent: any = { ...defaultSiteContent };
                cData.forEach(doc => {
                    const key = doc.id;
                    const data = doc.data;
                    if (key === 'navigation') {
                        if (data.categories) setCategoriesState(data.categories);
                    } else {
                        newContent[key] = mergeContentSection(key, newContent[key], data);
                    }
                });
                setSiteContent(newContent);
            }

            // Parallel but limited fetches
            const [
                { data: pData },
                { data: bData },
                { data: tData }
            ] = await Promise.all([
                supabase.from('products').select('*'),
                supabase.from('blogs').select('*'),
                supabase.from('testimonials').select('*')
            ]);
            
            if (pData) setProducts((pData as any[]).map(fromDbRow));
            if (bData) setBlogPosts(bData as BlogPost[]);
            if (tData) setTestimonials(tData as Testimonial[]);

            const { data: mData } = await supabase.from('messages').select('*');
            if (mData) setMessages(mData as Message[]);
            
            const { data: oData } = await supabase.from('orders').select('*').order('date', { ascending: false });
            if (oData) setOrders(oData as Order[]);

        } catch (err) {
            console.error("Fetch Initial Data Error:", err);
        } finally {
            setDataLoaded(true);
        }
    };
    
    fetchInitialData();

    const channel = supabase.channel('public_db_changes')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, payload => {
            const doc = payload.eventType === 'DELETE' ? (payload.old as Product) : fromDbRow(payload.new);
            if (payload.eventType === 'INSERT') setProducts(prev => prev.some(p => p.id === doc.id) ? prev.map(p => p.id === doc.id ? doc : p) : [...prev, doc]);
            if (payload.eventType === 'UPDATE') setProducts(prev => prev.map(p => p.id === doc.id ? doc : p));
            if (payload.eventType === 'DELETE') setProducts(prev => prev.filter(p => p.id !== (payload.old as any).id));
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'blogs' }, payload => {
            const doc = payload.new as BlogPost;
            if (payload.eventType === 'INSERT') setBlogPosts(prev => [...prev, doc]);
            if (payload.eventType === 'UPDATE') setBlogPosts(prev => prev.map(p => p.id === doc.id ? doc : p));
            if (payload.eventType === 'DELETE') setBlogPosts(prev => prev.filter(p => p.id !== (payload.old as any).id));
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'testimonials' }, payload => {
            const doc = payload.new as Testimonial;
            if (payload.eventType === 'INSERT') setTestimonials(prev => [...prev, doc]);
            if (payload.eventType === 'UPDATE') setTestimonials(prev => prev.map(p => p.id === doc.id ? doc : p));
            if (payload.eventType === 'DELETE') setTestimonials(prev => prev.filter(p => p.id !== (payload.old as any).id));
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'messages' }, payload => {
            const doc = payload.new as Message;
            if (payload.eventType === 'INSERT') setMessages(prev => [...prev, doc]);
            if (payload.eventType === 'UPDATE') setMessages(prev => prev.map(p => p.id === doc.id ? doc : p));
            if (payload.eventType === 'DELETE') setMessages(prev => prev.filter(p => p.id !== (payload.old as any).id));
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, payload => {
            const doc = payload.new as Order;
            if (payload.eventType === 'INSERT') setOrders(prev => [doc, ...prev]);
            if (payload.eventType === 'UPDATE') setOrders(prev => prev.map(p => p.id === doc.id ? doc : p));
            if (payload.eventType === 'DELETE') setOrders(prev => prev.filter(p => p.id !== (payload.old as any).id));
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'content' }, payload => {
            if (payload.eventType === 'DELETE') return;
            const key = payload.new.id;
            const data = payload.new.data;
            if (key === 'navigation') {
                if (data.categories) setCategoriesState(data.categories);
            } else {
                setSiteContent(prev => ({ ...prev, [key]: mergeContentSection(key, prev[key as keyof SiteContent], data) }));
            }
        })
        .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
  }, []);

  // Load (or create) the profile row for a signed-in auth user.
  const loadProfile = async (authUser: { id: string; email?: string; user_metadata?: any }): Promise<User | null> => {
    const { data: userData, error } = await supabase.from('users').select('*').eq('id', authUser.id).single();
    if (userData && !error) {
      const u = { ...userData } as User;
      setCurrentUser(u);
      if (Array.isArray(userData.cart)) setCart(userData.cart);
      return u;
    }
    if (error && error.code === 'PGRST116') {
      const newUser: User = {
        id: authUser.id,
        email: authUser.email || '',
        name: authUser.user_metadata?.full_name || authUser.email?.split('@')[0] || 'User',
        role: 'customer',
        wishlist: [],
        cart: []
      };
      const { error: upsertError } = await supabase.from('users').upsert(newUser);
      if (upsertError) console.error("Profile create error:", upsertError);
      setCurrentUser(newUser);
      return newUser;
    }
    if (error) console.error("Profile load error:", error);
    return null;
  };

  useEffect(() => {
    let mounted = true;

    const initSession = async () => {
        try {
            const { data: { session } } = await withTimeout(supabase.auth.getSession(), 8000, 'Session check timed out');
            if (session?.user && mounted) await loadProfile(session.user);
        } catch (err) {
            console.error("Initial Session Error:", err);
        } finally {
            if (mounted) setAuthLoaded(true);
        }
    };

    initSession();

    // IMPORTANT: this callback must stay synchronous. Awaiting Supabase calls
    // inside onAuthStateChange holds the auth lock, which made
    // signInWithPassword() resolve on the server (HTTP 200) but never return in
    // the browser, leaving the admin login spinner stuck. Defer the work.
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
            const authUser = session.user;
            setTimeout(() => {
                if (!mounted) return;
                loadProfile(authUser).catch(err => console.error("Auth Change Error:", err));
            }, 0);
        } else if (event === 'SIGNED_OUT') {
            if (mounted) {
                setCurrentUser(null);
                setCart([]);
            }
        }
        if (mounted) setAuthLoaded(true);
    });

    return () => {
        mounted = false;
        subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (currentUser) {
       supabase.from('users').update({ cart }).eq('id', currentUser.id).then(({error}) => {
           if (error) console.error("Cart save error", error);
       });
    } else {
       localStorage.setItem('cmh_cart', JSON.stringify(cart));
    }
  }, [cart, currentUser]);

  const wrapDbOp = async (op: PromiseLike<{ error: any }>, successMsg?: string) => {
      try {
          const { error } = await op;
          if (error) throw error;
          if (successMsg) showToast(successMsg);
      } catch (err: any) {
          console.error("DB Error:", err);
          showToast(err.message || "Operation failed", "error");
          throw err;
      }
  };

  const addToCart = (p: Product) => {
    setCart(prev => {
      const ex = prev.find(x => x.id === p.id);
      if (ex) return prev.map(x => x.id === p.id ? { ...x, quantity: x.quantity + 1 } : x);
      return [...prev, { ...p, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => setCart(prev => prev.filter(x => x.id !== id));
  const updateCartQuantity = (id: string, d: number) => setCart(prev => prev.map(x => x.id === id ? { ...x, quantity: Math.max(1, x.quantity + d) } : x));
  const clearCart = () => setCart([]);

  const login = async (e: string, p: string): Promise<User | null> => { 
      const { data, error } = await withTimeout(
          supabase.auth.signInWithPassword({ email: e, password: p }),
          20000,
          'Sign-in is taking too long. Please check your connection and try again.'
      );
      if (error) throw error;
      let profile: User | null = null;
      if (data?.user) {
          try {
              profile = await withTimeout(loadProfile(data.user), 10000, 'Profile check timed out');
          } catch (err) {
              console.error("Profile check after login failed:", err);
          }
      }
      setAuthLoaded(true);
      showToast("Welcome back!");
      return profile;
  };

  const requestPasswordReset = async (e: string) => {
      const { error } = await supabase.auth.resetPasswordForEmail(e, {
          redirectTo: window.location.origin + '/login'
      });
      if (error) throw error;
  };
  
  const logout = async () => { 
      await supabase.auth.signOut();
      setCurrentUser(null);
      setCart([]); 
      showToast("Logged out"); 
  };

  const register = async (e: string, p: string, n: string) => {
    const { error } = await supabase.auth.signUp({ 
        email: e, 
        password: p,
        options: { data: { full_name: n } }
    });
    if (error) throw error;
  };

  const uploadFile = async (f: File, bucket: string) => {
    try {
        const safeName = `${Date.now()}_${f.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
        const { data, error } = await supabase.storage.from(bucket).upload(safeName, f);
        if (error) throw error;
        const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(data.path);
        return urlData.publicUrl;
    } catch (err: any) {
        console.error("Upload Error:", err);
        showToast(`Upload failed: ${err.message}`, 'error');
        throw err;
    }
  };

  const createOrder = async (o: any) => {
    const id = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const newOrder = { 
        ...o, 
        id, 
        userId: o.userId || currentUser?.id || 'guest',
        customerName: o.customerName || currentUser?.name || 'Guest',
        date: new Date().toLocaleDateString(), 
        status: 'Processing' 
    };
    await wrapDbOp(supabase.from('orders').insert(newOrder));
    return id;
  };

  const updateOrderStatus = async (id: string, s: any) => {
      await wrapDbOp(supabase.from('orders').update({ status: s }).eq('id', id), "Order updated");
  };

  const addMessage = async (m: any) => {
      const id = Date.now().toString();
      const newMsg = { ...m, id, date: new Date().toLocaleDateString(), read: false };
      await wrapDbOp(supabase.from('messages').insert(newMsg));
  };

  const markMessageRead = async (id: string, status: boolean) => {
      await wrapDbOp(supabase.from('messages').update({ read: !status }).eq('id', id));
  };

  const deleteMessage = async (id: string) => {
      await wrapDbOp(supabase.from('messages').delete().eq('id', id), "Message deleted");
  };
  
  const toggleWishlist = async (id: string) => {
    if (!currentUser) {
        showToast("Please login to save favorites", "info");
        return;
    }
    const isIn = currentUser.wishlist.includes(id);
    const next = isIn ? currentUser.wishlist.filter(x => x !== id) : [...currentUser.wishlist, id];
    setCurrentUser({ ...currentUser, wishlist: next });
    await supabase.from('users').update({ wishlist: next }).eq('id', currentUser.id);
  };
  
  const updateUserProfile = async (d: any) => { 
      if (currentUser) {
          setCurrentUser({...currentUser, ...d});
          await wrapDbOp(supabase.from('users').update(d).eq('id', currentUser.id), "Profile updated");
      }
  };
  
  const updateSiteContent = async (s: keyof SiteContent, d: any) => {
      setSiteContent(prev => ({ ...prev, [s]: d })); 
      await wrapDbOp(supabase.from('content').upsert({ id: s, data: d }), "Content saved");
  };

  const setCategories = async (c: NavCategory[]) => {
      setCategoriesState(c); 
      await wrapDbOp(supabase.from('content').upsert({ id: 'navigation', data: { categories: c } }), "Categories updated");
  };

  // Which products-table layout the database uses ('modern' = database.sql, 'legacy' = name + images).
  const productSchema = useRef<'modern' | 'legacy'>('modern');

  // Save a product. Saving with the id of a built-in product creates a database row that
  // replaces the built-in one (see mergeWithDefaultProducts), so upsert is used for edits.
  const writeProduct = async (p: Product, mode: 'insert' | 'upsert', successMsg: string) => {
      const run = (layout: 'modern' | 'legacy') => {
          const payload = layout === 'modern' ? toModernPayload(p) : toLegacyPayload(p);
          const table = supabase.from('products');
          return mode === 'insert' ? table.insert(payload) : table.upsert(payload, { onConflict: 'id' });
      };
      const first = productSchema.current;
      let { error } = await run(first);
      if (error && isMissingColumnError(error)) {
          const second = first === 'modern' ? 'legacy' : 'modern';
          ({ error } = await run(second));
          if (!error) productSchema.current = second;
      }
      if (error) {
          console.error("DB Error:", error);
          showToast(error.message || "Operation failed", "error");
          throw error;
      }
      setProducts(prev => prev.some(x => x.id === p.id) ? prev.map(x => x.id === p.id ? { ...x, ...p } : x) : [...prev, p]);
      showToast(successMsg);
  };

  const addProduct = async (p: Product) => {
      await writeProduct(p, 'insert', "Product saved");
  };

  const updateProduct = async (p: Product) => {
      await writeProduct(p, 'upsert', "Product updated");
  };

  const removeProduct = async (id: string) => {
      await wrapDbOp(supabase.from('products').delete().eq('id', id), "Product deleted");
  };

  const addBlogPost = async (b: BlogPost) => {
      await wrapDbOp(supabase.from('blogs').insert(b), "Blog post saved");
  };

  const updateBlogPost = async (b: BlogPost) => {
      await wrapDbOp(supabase.from('blogs').update(b).eq('id', b.id), "Blog post updated");
  };

  const removeBlogPost = async (id: string) => {
      await wrapDbOp(supabase.from('blogs').delete().eq('id', id), "Blog post deleted");
  };
  
  const addTestimonial = async (t: Testimonial) => {
      await wrapDbOp(supabase.from('testimonials').insert(t));
  };

  const updateTestimonial = async (t: Testimonial) => {
      await wrapDbOp(supabase.from('testimonials').update(t).eq('id', t.id), "Testimonial updated");
  };

  const removeTestimonial = async (id: string) => {
      await wrapDbOp(supabase.from('testimonials').delete().eq('id', id));
  };

  return (
    <StoreContext.Provider value={{
      products, builtInProductIds, categories, siteContent, currentUser, loading, dataLoading: !dataLoaded, cart,
      login, requestPasswordReset, register, logout, addToCart, removeFromCart, updateCartQuantity, clearCart,
      createOrder, updateOrderStatus, addMessage, markMessageRead, deleteMessage, toggleWishlist, updateUserProfile, uploadFile,
      updateSiteContent, setCategories, blogPosts, publishedBlogPosts,
      addBlogPost, updateBlogPost, removeBlogPost,
      testimonials, addTestimonial, updateTestimonial, removeTestimonial,
      messages, orders,
      addProduct, updateProduct, removeProduct
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const c = useContext(StoreContext);
  if (!c) throw new Error("useStore error");
  return c;
};
