import React, { useState } from 'react';
import { MessageCircle, Check } from 'lucide-react';

const OPTIONS = [
  'New café / restaurant setup',
  'Choosing the right commercial espresso machine',
  'Grinder selection & pairing',
  'Pre-owned machine inspection / condition check',
  'Delivery & installation',
  'Servicing & maintenance',
  'Calibration & barista training',
];
const CITIES = ['Lahore', 'Islamabad', 'Other city'];
const SLOTS = ['Morning (11 AM – 2 PM)', 'Afternoon (2 PM – 6 PM)', 'Evening (6 PM – 11 PM)'];
const MODES = ['Showroom visit', 'On-site visit', 'Phone or video call'];

const chip = (on: boolean) =>
  'px-4 py-2.5 rounded-full text-xs md:text-sm font-semibold border transition-colors text-left ' +
  (on ? 'bg-nomad-gold border-nomad-gold text-white' : 'bg-white border-nomad-black/10 text-nomad-black hover:border-nomad-gold');

const field = 'w-full bg-white border border-nomad-black/10 rounded-xl px-4 py-3 text-sm text-nomad-black focus:outline-none focus-visible:ring-2 focus-visible:ring-nomad-gold focus:border-nomad-gold';
const label = 'block text-[11px] font-bold uppercase tracking-[0.2em] text-nomad-black/60 mb-2';

const Consultation: React.FC = () => {
  const [needs, setNeeds] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [city, setCity] = useState('Lahore');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState(SLOTS[0]);
  const [mode, setMode] = useState(MODES[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const toggle = (o: string) => setNeeds((n) => (n.includes(o) ? n.filter((x) => x !== o) : [...n, o]));

  const buildMessage = () => {
    const lines = [
      'Hello Coffee Machines Hub, I would like to book a consultation.',
      '',
      'What I need: ' + needs.join(', '),
      'Name: ' + name.trim(),
    ];
    if (business.trim()) lines.push('Business: ' + business.trim());
    lines.push('City / showroom: ' + city);
    lines.push('Preferred day: ' + (date || 'Flexible'));
    lines.push('Preferred time: ' + slot);
    lines.push('Mode: ' + mode);
    if (note.trim()) lines.push('Note: ' + note.trim());
    lines.push('', 'Ref: consultation | ' + needs.join(', '));
    return lines.join('\n');
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (needs.length === 0) { setError('Please choose at least one option under "What do you need?".'); return; }
    if (!name.trim()) { setError('Please enter your name.'); return; }
    setError('');
    const url = 'https://wa.me/923104811011?text=' + encodeURIComponent(buildMessage());
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="book-consultation" className="bg-white rounded-t-[3rem] md:rounded-t-[5rem] pt-20 pb-32 md:pt-28 md:pb-40 relative z-30 -mt-16 scroll-mt-20" aria-labelledby="book-consultation-heading">
      <div className="container mx-auto px-4 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <span className="text-nomad-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Talk to our team</span>
          <h2 id="book-consultation-heading" className="text-3xl md:text-6xl font-serif font-bold text-nomad-black mb-4">Book a Consultation</h2>
          <p className="text-gray-600 text-sm md:text-base">Tell us what you need and we will help you choose, set up and look after your commercial coffee equipment.</p>
        </div>

        <form onSubmit={onSubmit} noValidate className="max-w-4xl mx-auto bg-nomad-paper rounded-[2rem] md:rounded-[2.5rem] border border-nomad-black/5 shadow-xl p-5 md:p-10" data-consultation-form>
          <fieldset className="mb-8">
            <legend className={label}>What do you need? *</legend>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {OPTIONS.map((o) => {
                const on = needs.includes(o);
                return (
                  <button key={o} type="button" aria-pressed={on} onClick={() => toggle(o)} className={chip(on) + ' inline-flex items-center gap-1.5'}>
                    {on && <Check size={14} />}{o}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            <div>
              <label htmlFor="consult-name" className={label}>Name *</label>
              <input id="consult-name" type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="consult-business" className={label}>Business name (optional)</label>
              <input id="consult-business" type="text" value={business} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" className={field} placeholder="Café or restaurant name" />
            </div>
          </div>

          <fieldset className="mb-6">
            <legend className={label}>City or showroom</legend>
            <div className="flex flex-wrap gap-2">
              {CITIES.map((c) => (
                <button key={c} type="button" aria-pressed={city === c} onClick={() => setCity(c)} className={chip(city === c)}>{c}</button>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            <div>
              <label htmlFor="consult-date" className={label}>Preferred day</label>
              <input id="consult-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
            </div>
            <div>
              <span className={label}>Preferred time</span>
              <div className="flex flex-wrap gap-2">
                {SLOTS.map((s) => (
                  <button key={s} type="button" aria-pressed={slot === s} onClick={() => setSlot(s)} className={chip(slot === s)}>{s}</button>
                ))}
              </div>
            </div>
          </div>

          <fieldset className="mb-6">
            <legend className={label}>Mode</legend>
            <div className="flex flex-wrap gap-2">
              {MODES.map((m) => (
                <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={chip(mode === m)}>{m}</button>
              ))}
            </div>
          </fieldset>

          <div className="mb-6">
            <label htmlFor="consult-note" className={label}>Short note (optional)</label>
            <textarea id="consult-note" value={note} onChange={(e) => setNote(e.target.value)} rows={3} className={field} placeholder="Anything we should know, e.g. cups per day or your current machine" />
          </div>

          {error && <p role="alert" className="text-sm text-red-700 mb-4">{error}</p>}

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <button type="submit" className="inline-flex items-center justify-center gap-2 bg-nomad-black text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-nomad-gold transition-colors">
              <MessageCircle size={16} /> Book on WhatsApp
            </button>
            <p className="text-xs text-nomad-black/60">Free consultation · Open daily 11:00 AM – 11:00 PM</p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Consultation;
