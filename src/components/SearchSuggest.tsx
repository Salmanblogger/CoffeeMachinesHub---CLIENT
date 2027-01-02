import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import { productInCategory, categoryPath } from '../data/categories';
import { isHomeOrDomesticProduct } from '../data/storefrontNav';

// Search input with a live suggestions dropdown. Used on the homepage hero,
// in the header search overlay and at the top of every category / shop page.
// Matching is client-side and case-insensitive over name, brand, category and tags.

type Cat = { name: string; match?: string[] } | null | undefined;

const POPULAR_TERMS: Record<string, string[]> = {
  machines: ['2 group espresso machine', '3 group espresso machine', 'La Marzocco', 'super automatic'],
  grinders: ['Mazzer 83mm', 'Fiorenzato F64E', 'on-demand grinder', 'Compak'],
  blenders: ['Vitamix', 'Blendtec', 'bar blender', 'quiet blender'],
  accessories: ['PUQpress', 'tamper', 'WDT', 'milk pitcher', 'knock box', 'puck screen'],
  'pre-owned': ['pre-owned espresso machine', 'La Cimbali', 'La Marzocco Strada', '3 group'],
  all: ['2 group espresso machine', 'EK43', 'PUQpress', 'commercial grinder'],
};

const termsKey = (category: Cat) => {
  const n = (category?.name || '').toLowerCase();
  if (!n) return 'all';
  if (n.includes('pre')) return 'pre-owned';
  if (n.includes('grind')) return 'grinders';
  if (n.includes('blend')) return 'blenders';
  if (n.includes('accessor')) return 'accessories';
  return 'machines';
};

const haystack = (p: Product) =>
  [p.title, p.brand, p.category, ...(p.tags || [])].filter(Boolean).join(' | ').toLowerCase();

const matchesQuery = (p: Product, q: string) => {
  const hay = haystack(p);
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
};

// Real products (with real photos) and featured products first.
const rank = (p: Product) => (p.isDemo ? 2 : 0) + (p.isFeatured ? -1 : 0);

interface Props {
  category?: Cat;
  variant?: 'hero' | 'overlay' | 'page';
  placeholder?: string;
  autoFocus?: boolean;
  inputRef?: React.RefObject<HTMLInputElement>;
  onNavigate?: () => void;
}

type Item =
  | { kind: 'product'; product: Product }
  | { kind: 'term'; term: string }
  | { kind: 'all'; label: string; to: string };

const SearchSuggest: React.FC<Props> = ({ category, variant = 'page', placeholder, autoFocus, inputRef, onNavigate }) => {
  const { products } = useStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [allScope, setAllScope] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const localRef = useRef<HTMLInputElement>(null);
  const ref = inputRef || localRef;
  const listId = React.useId();

  const scoped = !!category && !allScope;
  const pool = useMemo(() => {
    const commercial = products.filter((p) => !isHomeOrDomesticProduct(p));
    const list = scoped ? commercial.filter((p) => productInCategory(p, { name: category!.name, match: category!.match || [] })) : commercial;
    return [...list].sort((a, b) => rank(a) - rank(b));
  }, [products, scoped, category]);

  const q = query.trim();
  const results = useMemo(() => (q ? pool.filter((p) => matchesQuery(p, q)).slice(0, 6) : pool.slice(0, 6)), [pool, q]);
  const terms = POPULAR_TERMS[termsKey(scoped ? category : null)] || POPULAR_TERMS.all;

  const resultsPath = (term: string) => {
    const base = scoped && category ? categoryPath(category.name) : '/shop';
    return term ? base + '?search=' + encodeURIComponent(term) : base;
  };

  const items: Item[] = [
    ...results.map((product) => ({ kind: 'product', product }) as Item),
    ...(!q ? terms.map((term) => ({ kind: 'term', term }) as Item) : []),
    ...(q ? [{ kind: 'all', label: 'View all results for "' + q + '"', to: resultsPath(q) } as Item] : []),
  ];

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  useEffect(() => { setActive(-1); }, [query, allScope]);

  const go = (to: string) => {
    setOpen(false);
    onNavigate?.();
    navigate(to);
  };

  const choose = (item: Item) => {
    if (item.kind === 'product') go('/product/' + item.product.id);
    else if (item.kind === 'term') go(resultsPath(item.term));
    else go(item.to);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((i) => (items.length ? (i + 1) % items.length : -1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
      setActive((i) => (items.length ? (i <= 0 ? items.length - 1 : i - 1) : -1));
    } else if (e.key === 'Enter') {
      if (open && active >= 0 && items[active]) {
        e.preventDefault();
        choose(items[active]);
      }
      // otherwise the form submit handles Enter
    } else if (e.key === 'Escape') {
      if (open) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        setActive(-1);
      }
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q) go(resultsPath(q));
  };

  const inputClass =
    variant === 'hero'
      ? 'w-full bg-white/10 backdrop-blur-xl border border-white/30 rounded-full py-4 px-6 md:py-5 md:px-12 text-white placeholder:text-white/70 focus:outline-none focus:bg-white/20 focus:border-white transition-all text-base md:text-lg shadow-2xl'
      : variant === 'overlay'
      ? 'w-full bg-transparent border-none py-6 text-3xl md:text-6xl font-serif font-medium text-center focus:outline-none text-white placeholder:text-white/60'
      : 'w-full bg-white border border-nomad-black/10 rounded-full py-3.5 pl-12 pr-28 text-nomad-black placeholder:text-gray-400 focus:outline-none focus:border-nomad-gold shadow-sm text-base';

  let idx = -1;
  const rowClass = (i: number) =>
    'flex items-center gap-3 px-4 py-2.5 cursor-pointer border-b border-gray-100 transition-colors ' + (i === active ? 'bg-nomad-gold/10' : 'hover:bg-gray-50');

  return (
    <div ref={wrapRef} className={'relative text-left ' + (variant === 'hero' ? 'z-50 pointer-events-auto' : 'z-30')} data-search-suggest={variant}>
      <form onSubmit={onSubmit} role="search" className="relative">
        {variant === 'page' && <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />}
        <input
          ref={ref}
          type="search"
          autoFocus={autoFocus}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={placeholder || (category ? 'Search ' + (termsKey(category) === 'machines' ? 'commercial coffee machines' : category.name.toLowerCase()) + '...' : 'Search espresso machines, grinders...')}
          aria-label={category ? 'Search ' + category.name : 'Search products'}
          autoComplete="off"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          className={inputClass}
        />
        {variant === 'hero' && (
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-nomad-gold text-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center hover:scale-105 transition-transform active:scale-95 shadow-lg cursor-pointer" aria-label="Search">
            <Search size={20} className="md:w-5 md:h-5" />
          </button>
        )}
        {variant === 'page' && (
          <button type="submit" className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-nomad-gold text-white rounded-full px-3 md:px-4 py-2 text-xs font-bold uppercase tracking-widest hover:opacity-90" aria-label="Search">
            <Search size={16} className="md:hidden" aria-hidden="true" />
            <span className="hidden md:inline">Search</span>
          </button>
        )}
      </form>

      {open && (
        <div id={listId} role="listbox" className={'absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 text-nomad-black overflow-hidden z-[60] ' + (variant === 'overlay' ? 'max-w-2xl mx-auto' : '')}>
          {category && (
            <div className="flex items-center justify-between gap-2 px-4 py-2 bg-gray-50 border-b border-gray-100 text-[11px] font-bold uppercase tracking-widest text-gray-500">
              <span>{scoped ? 'In ' + category.name : 'All products'}</span>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { setAllScope((v) => !v); ref.current?.focus(); }} className="text-nomad-gold hover:underline normal-case tracking-normal text-xs">
                {scoped ? 'Search all products' : 'Search only ' + category.name}
              </button>
            </div>
          )}
          <div className="max-h-[60vh] overflow-y-auto">
            <p className="px-4 pt-3 pb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              {q ? (results.length ? 'Products' : 'No matching products') : 'Suggested for you'}
            </p>
            {results.map((p) => {
              idx += 1;
              const i = idx;
              return (
                <Link key={p.id} to={'/product/' + p.id} role="option" aria-selected={i === active} onMouseEnter={() => setActive(i)} onClick={() => { setOpen(false); onNavigate?.(); }} className={rowClass(i)}>
                  <img src={p.image} alt="" loading="lazy" className="w-11 h-11 rounded-md object-cover bg-gray-100 flex-shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-sm truncate">{p.title}</span>
                    <span className="block text-[11px] text-gray-500 uppercase tracking-wide truncate">{[p.brand, p.category].filter(Boolean).join(' · ')}</span>
                  </span>
                  <ArrowRight size={14} className="text-gray-300 flex-shrink-0" />
                </Link>
              );
            })}
            {!q && (
              <div className="px-4 py-3 border-t border-gray-100">
                <p className="pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Popular searches</p>
                <div className="flex flex-wrap gap-2">
                  {terms.map((term) => {
                    idx += 1;
                    const i = idx;
                    return (
                      <button key={term} type="button" role="option" aria-selected={i === active} onMouseDown={(e) => e.preventDefault()} onMouseEnter={() => setActive(i)} onClick={() => go(resultsPath(term))} className={'px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ' + (i === active ? 'bg-nomad-gold border-nomad-gold text-white' : 'border-gray-200 text-nomad-black hover:border-nomad-gold')}>
                        {term}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {q && (() => {
              idx += 1;
              const i = idx;
              return (
                <button type="button" onMouseDown={(e) => e.preventDefault()} onMouseEnter={() => setActive(i)} onClick={() => go(resultsPath(q))} className={'w-full p-3 text-center text-xs font-bold uppercase tracking-widest text-nomad-gold ' + (i === active ? 'bg-nomad-gold/10' : 'hover:bg-gray-50')}>
                  View all results for "{q}"
                </button>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchSuggest;
