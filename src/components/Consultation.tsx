import React, { useState } from 'react';
import { MessageCircle, Check, Store, Coffee, Settings2, SearchCheck, Truck, Wrench, GraduationCap } from 'lucide-react';

const OPTIONS = [
  { label: 'New café / restaurant setup', Icon: Store },
  { label: 'Choosing the right commercial espresso machine', Icon: Coffee },
  { label: 'Grinder selection & pairing', Icon: Settings2 },
  { label: 'Pre-owned machine inspection / condition check', Icon: SearchCheck },
  { label: 'Delivery & installation', Icon: Truck },
  { label: 'Servicing & maintenance', Icon: Wrench },
  { label: 'Calibration & barista training', Icon: GraduationCap },
];
const CITIES = ['Lahore', 'Islamabad', 'Other city'];
const SLOTS = ['Morning (11 AM – 2 PM)', 'Afternoon (2 PM – 6 PM)', 'Evening (6 PM – 11 PM)'];
const MODES = ['Showroom visit', 'On-site visit', 'Phone or video call'];

const chip = (on: boolean) =>
  'px-5 py-3 md:px-6 md:py-3.5 rounded-full text-sm md:text-base font-semibold border transition-colors text-left ' +
  (on ? 'bg-nomad-gold border-nomad-gold text-white' : 'bg-white border-nomad-black/10 text-nomad-black hover:border-nomad-gold');

const card = (on: boolean) =>
  'w-full flex items-center gap-3 md:gap-4 px-4 py-4 md:px-5 md:py-5 rounded-2xl border-2 text-left text-sm md:text-lg font-semibold transition-colors ' +
  (on ? 'bg-nomad-gold border-nomad-gold text-white shadow-md' : 'bg-white border-nomad-black/10 text-nomad-black hover:border-nomad-gold');

const field = 'w-full bg-white border border-nomad-black/10 rounded-xl px-4 md:px-5 py-3.5 md:py-4 text-base md:text-lg text-nomad-black focus:outline-none focus:border-nomad-gold';
const label = 'block text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-nomad-black/60 mb-3';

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
    lines.push('City / branch: ' + city);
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
    <section id="book-consultation" className="bg-white rounded-t-[3rem] md:rounded-t-[5rem] pt-24 pb-36 md:pt-36 md:pb-48 relative z-30 -mt-16 scroll-mt-20" aria-labelledby="book-consultation-heading">
      <div className="container mx-auto px-4 md:px-12">
        <div className="text-center max-w-4xl mx-auto mb-10 md:mb-16">
          <span className="text-nomad-gold text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-4 block">Talk to our team</span>
          <h2 id="book-consultation-heading" className="text-4xl md:text-7xl font-serif font-bold text-nomad-black mb-4 md:mb-6">Book a Consultation</h2>
          <p className="text-gray-600 text-base md:text-xl">Tell us what you need and we will help you choose, set up and look after your commercial coffee equipment.</p>
        </div>

        <form onSubmit={onSubmit} noValidate className="max-w-6xl mx-auto bg-nomad-paper rounded-[2rem] md:rounded-[2.5rem] border border-nomad-black/5 shadow-xl p-5 sm:p-8 md:p-14" data-consultation-form>
          <fieldset className="mb-8 md:mb-10">
            <legend className={label}>What do you need? *</legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {OPTIONS.map(({ label: o, Icon }) => {
                const on = needs.includes(o);
                return (
                  <button key={o} type="button" aria-pressed={on} onClick={() => toggle(o)} className={card(on)}>
                    <span className={'w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0 ' + (on ? 'bg-white/20 text-white' : 'bg-nomad-gold/10 text-nomad-gold')}>
                      {on ? <Check size={20} /> : <Icon size={20} />}
                    </span>
                    <span className="min-w-0">{o}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-8">
            <div>
              <label htmlFor="consult-name" className={label}>Name *</label>
              <input id="consult-name" type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="consult-business" className={label}>Business name (optional)</label>
              <input id="consult-business" type="text" value={business} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" className={field} placeholder="Café or restaurant name" />
            </div>
          </div>

          <fieldset className="mb-8">
            <legend className={label}>City or branch</legend>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {CITIES.map((c) => (
                <button key={c} type="button" aria-pressed={city === c} onClick={() => setCity(c)} className={chip(city === c)}>{c}</button>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-8">
            <div>
              <label htmlFor="consult-date" className={label}>Preferred day</label>
              <input id="consult-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
            </div>
            <div>
              <span className={label}>Preferred time</span>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {SLOTS.map((s) => (
                  <button key={s} type="button" aria-pressed={slot === s} onClick={() => setSlot(s)} className={chip(slot === s)}>{s}</button>
                ))}
              </div>
            </div>
          </div>

          <fieldset className="mb-8">
            <legend className={label}>Mode</legend>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {MODES.map((m) => (
                <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={chip(mode === m)}>{m}</button>
              ))}
            </div>
          </fieldset>

          <div className="mb-8">
            <label htmlFor="consult-note" className={label}>Short note (optional)</label>
            <textarea id="consult-note" value={note} onChange={(e) => setNote(e.target.value)} rows={4} className={field} placeholder="Anything we should know, e.g. cups per day or your current machine" />
          </div>

          {error && <p role="alert" className="text-sm md:text-base text-red-700 mb-4">{error}</p>}

          <div className="flex flex-col items-stretch gap-4">
            <button type="submit" className="w-full inline-flex items-center justify-center gap-3 bg-nomad-black text-white px-8 py-5 md:py-6 rounded-full text-sm md:text-base font-bold uppercase tracking-widest hover:bg-nomad-gold transition-colors">
              <MessageCircle size={22} /> Book on WhatsApp
            </button>
            <p className="text-center text-sm text-nomad-black/60">Free consultation · Open daily 11:00 AM – 11:00 PM</p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Consultation;
