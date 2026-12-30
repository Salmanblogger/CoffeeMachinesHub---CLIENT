import React, { useEffect, useState } from 'react';
import { Mail, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import type { Product } from '../types';
import { whatsAppUrl } from '../utils/seo';
import { EMAIL, PHONE } from '../data/productContent';

const field = 'w-full bg-white border border-nomad-black/10 rounded-xl px-4 py-3 text-sm text-nomad-black focus:outline-none focus-visible:ring-2 focus-visible:ring-nomad-gold focus:border-nomad-gold';
const label = 'block text-[11px] font-bold uppercase tracking-[0.2em] text-nomad-black/60 mb-2';

interface Props {
  product: Product;
  finish?: string;
}

/** Lead-generation block: WhatsApp quote, quick inquiry, delivery and showroom viewing. */
const ProductQuotePanel: React.FC<Props> = ({ product, finish }) => {
  const [name, setName] = useState('');
  const [city, setCity] = useState('Lahore');
  const [chosenFinish, setChosenFinish] = useState(finish || product.finishes?.[0]?.name || '');
  useEffect(() => { if (finish) setChosenFinish(finish); }, [finish]);
  const [note, setNote] = useState('');
  const email = product.contactEmail || EMAIL;
  const finishText = chosenFinish || finish || 'Black or White';

  const quoteUrl = whatsAppUrl(
    PHONE,
    (product.quoteMessage || 'Hello Coffee Machines Hub, please share the current price for the ' + product.title + '.') +
      (chosenFinish ? '\nFinish: ' + chosenFinish : '') +
      '\n\nRef: ' + product.id + ' | Quote'
  );
  const showroomUrl = whatsAppUrl(
    PHONE,
    'Hello Coffee Machines Hub, I would like to view the ' + product.title + ' in ' + finishText + ' at your Lahore or Islamabad showroom. Please suggest a time.\n\nRef: ' + product.id + ' | Showroom'
  );

  const sendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      'Hello Coffee Machines Hub, I would like a quote for the ' + product.title + '.',
      'Finish: ' + finishText,
      'Name: ' + (name.trim() || 'Not given'),
      'City: ' + city,
    ];
    if (note.trim()) lines.push('Note: ' + note.trim());
    lines.push('', 'Ref: ' + product.id + ' | Inquiry');
    window.open(whatsAppUrl(PHONE, lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section aria-labelledby="quote-panel-heading" className="mb-16 md:mb-20 grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
        <span className="text-nomad-gold text-xs font-bold tracking-[0.2em] uppercase">Price on Request</span>
        <h2 id="quote-panel-heading" className="text-2xl md:text-3xl font-serif font-bold mt-2 mb-3">{product.quoteHeading || 'Get a quote for the ' + product.title}</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Tell us {product.finishes && product.finishes.length > 0 ? 'the finish and ' : ''}your city. Coffee Machines Hub replies on WhatsApp with the current price for the {product.title} and availability.
        </p>
        <form onSubmit={sendInquiry} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={label} htmlFor="quote-name">Name</label>
              <input id="quote-name" className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
            <div>
              <label className={label} htmlFor="quote-city">City</label>
              <select id="quote-city" className={field} value={city} onChange={(e) => setCity(e.target.value)}>
                <option>Lahore</option>
                <option>Islamabad</option>
                <option>Other city in Pakistan</option>
              </select>
            </div>
          </div>
          {product.finishes && product.finishes.length > 0 && (
            <fieldset>
              <legend className={label}>Finish</legend>
              <div className="flex flex-wrap gap-2">
                {product.finishes.map((f) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setChosenFinish(f.name)}
                    aria-pressed={chosenFinish === f.name}
                    className={'px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest border ' + (chosenFinish === f.name ? 'bg-nomad-black text-white border-nomad-black' : 'bg-white border-gray-200 text-nomad-black')}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          <div>
            <label className={label} htmlFor="quote-note">Café details (optional)</label>
            <textarea id="quote-note" className={field + ' min-h-[88px]'} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Daily cups, dosing preference, or installation city" />
          </div>
          <button type="submit" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase">
            <MessageCircle size={18} /> Send inquiry on WhatsApp
          </button>
        </form>
      </div>

      <div className="lg:col-span-2 space-y-4">
        <div className="bg-nomad-black text-white rounded-2xl p-6">
          <h3 className="font-serif font-bold text-xl mb-2">WhatsApp for a written quote</h3>
          <p className="text-sm text-gray-300 leading-relaxed mb-5">Message +92 310 4811011 and we will confirm price, finish and delivery.</p>
          <a href={quoteUrl} target="_blank" rel="noopener noreferrer" className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-3 mb-3">
            <MessageCircle size={18} /> Get Price on WhatsApp
          </a>
          <a href={'tel:' + PHONE} className="w-full border border-white/30 hover:border-nomad-gold hover:text-nomad-gold text-white py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase flex items-center justify-center gap-3">
            <Phone size={18} /> Call {PHONE}
          </a>
          <a href={'mailto:' + email} className="mt-4 inline-flex items-center gap-2 text-sm text-nomad-gold hover:text-white">
            <Mail size={16} /> {email}
          </a>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
          <p className="flex gap-3 text-sm text-gray-600"><Truck size={18} className="text-nomad-gold shrink-0 mt-0.5" /><span><strong className="text-nomad-black">Nationwide delivery all over Pakistan.</strong> Free Delivery &amp; Installation in Lahore and Islamabad.</span></p>
          <p className="flex gap-3 text-sm text-gray-600"><MapPin size={18} className="text-nomad-gold shrink-0 mt-0.5" /><span>Showroom viewing at Coffee Machines Hub in Lahore and Islamabad, open daily 11:00 AM – 11:00 PM.</span></p>
          <a href={showroomUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-nomad-gold border-b border-nomad-gold/40 pb-1">
            Book a showroom viewing
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProductQuotePanel;
