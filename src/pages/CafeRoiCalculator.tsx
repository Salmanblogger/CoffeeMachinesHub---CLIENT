import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useSeo, breadcrumbLd, faqLd, whatsAppUrl } from '../utils/seo';
import { PHASE1_PAGES, ROI_FAQS, PHONE_DISPLAY } from '../data/phase1Pages';

const PAGE = PHASE1_PAGES.roi;
const field = 'w-full bg-white border border-nomad-black/10 rounded-xl px-4 py-3 text-sm text-nomad-black focus:outline-none focus:border-nomad-gold';
const label = 'block text-[11px] font-bold uppercase tracking-[0.2em] text-nomad-black/60 mb-2';

const TIERS = [
  { id: 'kiosk', label: 'Kiosk / takeaway', budget: 600000 },
  { id: 'mid', label: 'Mid-size café', budget: 1200000 },
  { id: 'high', label: 'High-volume specialty', budget: 2200000 },
];

const pkr = (n: number) => 'PKR ' + Math.round(n).toLocaleString('en-PK');

const CafeRoiCalculator: React.FC = () => {
  const [cups, setCups] = useState(120);
  const [price, setPrice] = useState(450);
  const [cost, setCost] = useState(140);
  const [tier, setTier] = useState(TIERS[1].id);
  const [budget, setBudget] = useState(TIERS[1].budget);

  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Café ROI calculator', path: PAGE.path }];
  useSeo({
    title: PAGE.title,
    description: PAGE.description,
    path: PAGE.path,
    jsonLd: [breadcrumbLd(crumbs), faqLd(ROI_FAQS)],
  });

  const result = useMemo(() => {
    const monthlyRevenue = cups * price * 30;
    const monthlyCogs = cups * cost * 30;
    const gross = monthlyRevenue - monthlyCogs;
    const payback = gross > 0 ? budget / gross : 0;
    return { monthlyRevenue, monthlyCogs, gross, payback };
  }, [cups, price, cost, budget]);

  const wa = whatsAppUrl(undefined, `Hello Coffee Machines Hub, I used the café ROI calculator.\nDaily cups: ${cups}\nAverage cup price: PKR ${price}\nIngredient/milk cost: PKR ${cost}\nEquipment budget: PKR ${budget}\nEstimated monthly revenue: ${pkr(result.monthlyRevenue)}\nEstimated gross profit: ${pkr(result.gross)}\n\nPlease share a tailored quote.\n\nRef: cafe-roi-calculator | Quote`);

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      <div className="bg-nomad-black text-white pt-32 pb-16 md:pt-40">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <p className="font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4">Coffee shop setup cost in Pakistan</p>
          <h1 className="font-serif font-bold text-4xl md:text-6xl leading-[0.95] mb-6">{PAGE.h1}</h1>
          <p className="text-white/80 text-base md:text-xl max-w-3xl leading-relaxed">{PAGE.intro}</p>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl py-16 space-y-12">
        <section className="grid md:grid-cols-2 gap-8">
          <form className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="roi-cups" className={label}>Expected daily cups</label>
              <input id="roi-cups" type="number" min={1} value={cups} onChange={(e) => setCups(Number(e.target.value) || 0)} className={field} />
            </div>
            <div>
              <label htmlFor="roi-price" className={label}>Average cup price (PKR)</label>
              <input id="roi-price" type="number" min={1} value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)} className={field} />
            </div>
            <div>
              <label htmlFor="roi-cost" className={label}>Ingredient / milk cost per cup (PKR)</label>
              <input id="roi-cost" type="number" min={0} value={cost} onChange={(e) => setCost(Number(e.target.value) || 0)} className={field} />
            </div>
            <div>
              <span className={label}>Equipment tier</span>
              <div className="flex flex-wrap gap-2 mb-3">
                {TIERS.map((t) => (
                  <button key={t.id} type="button" onClick={() => { setTier(t.id); setBudget(t.budget); }} className={'px-4 py-2 rounded-full text-xs font-semibold border ' + (tier === t.id ? 'bg-nomad-gold border-nomad-gold text-white' : 'bg-white border-nomad-black/10')}>{t.label}</button>
                ))}
              </div>
              <label htmlFor="roi-budget" className={label}>Estimated equipment budget (PKR)</label>
              <input id="roi-budget" type="number" min={1} value={budget} onChange={(e) => setBudget(Number(e.target.value) || 0)} className={field} />
            </div>
          </form>
          <div className="bg-nomad-black text-nomad-paper rounded-2xl p-6 md:p-8 space-y-5">
            <h2 className="font-serif text-3xl font-bold">Estimated monthly result</h2>
            <p className="text-sm text-nomad-paper/70">These figures are editable planning estimates for commercial espresso machine ROI in Pakistan. They are not a sales promise.</p>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4"><dt>Monthly revenue</dt><dd className="font-bold">{pkr(result.monthlyRevenue)}</dd></div>
              <div className="flex justify-between gap-4"><dt>Ingredient and milk cost</dt><dd className="font-bold">{pkr(result.monthlyCogs)}</dd></div>
              <div className="flex justify-between gap-4"><dt>Gross profit</dt><dd className="font-bold text-nomad-gold">{pkr(result.gross)}</dd></div>
              <div className="flex justify-between gap-4"><dt>Payback period</dt><dd className="font-bold">{result.payback ? result.payback.toFixed(1) + ' months' : '—'}</dd></div>
            </dl>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/book-showroom-demo" className="inline-flex items-center bg-nomad-gold text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-widest">Book a showroom demo</Link>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-widest"><MessageCircle size={16} /> WhatsApp quote</a>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-4">How to read coffee shop setup cost in Pakistan</h2>
          <p className="text-gray-600 leading-relaxed mb-4">Start with daily cups and the average selling price, then subtract ingredient and milk cost. The remaining gross profit is what can repay the commercial espresso machine, grinder and bar tools. Rent, staff and utilities are not included, so add those separately before you commit to a site.</p>
          <p className="text-gray-600 leading-relaxed">Coffee Machines Hub quotes catalog machines as Price on Request. After you test a few PKR scenarios, book a demo at the Lahore Showroom or Islamabad Showroom, or send the calculator totals on WhatsApp {PHONE_DISPLAY} for a tailored quote. See also the <Link to="/commercial-coffee-machine-prices-pakistan" className="text-nomad-gold underline">2027 price guide</Link> and <Link to="/cafe-setup-packages" className="text-nomad-gold underline">café setup packages</Link>.</p>
        </section>

        <section>
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-nomad-black mb-6">Questions</h2>
          <div className="space-y-6">
            {ROI_FAQS.map((f) => (
              <div key={f.question} className="border-b border-nomad-black/10 pb-5">
                <h3 className="text-lg font-serif font-bold text-nomad-black mb-2">{f.question}</h3>
                <p className="text-gray-600 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default CafeRoiCalculator;
