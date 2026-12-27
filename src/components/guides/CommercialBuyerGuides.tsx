import React from 'react';
import { Link } from 'react-router-dom';
import { guidesForPage, type CommercialGuide } from '../../data/commercialGuidesData';

const GuideTable: React.FC<{ guide: CommercialGuide }> = ({ guide }) => {
  if (!guide.table) return null;
  const { head, rows } = guide.table;

  return (
    <>
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-nomad-black/10 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-nomad-black text-nomad-paper">
            <tr>
              {head.map((h) => (
                <th key={h} className="px-4 py-3 font-bold whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-t border-nomad-black/10 align-top">
                {row.map((cell, i) => (
                  <td key={head[i] + cell} className={'px-4 py-3 text-gray-700 ' + (i === 0 ? 'font-semibold text-nomad-black' : '')}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden space-y-4">
        {rows.map((row) => (
          <article key={row[0]} className="rounded-2xl border border-nomad-black/10 bg-white p-5">
            <h3 className="font-serif font-bold text-xl text-nomad-black mb-3">{row[0]}</h3>
            <dl className="space-y-2">
              {row.slice(1).map((cell, i) => (
                <div key={head[i + 1]}>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-nomad-gold">{head[i + 1]}</dt>
                  <dd className="text-sm text-gray-700 leading-relaxed">{cell}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </>
  );
};

const GuideBlock: React.FC<{ guide: CommercialGuide; tone: 'paper' | 'white' | 'dark' }> = ({ guide, tone }) => {
  const dark = tone === 'dark';
  const heading = dark ? 'text-nomad-paper' : 'text-nomad-black';
  const body = dark ? 'text-nomad-paper/80' : 'text-gray-600';
  const card = dark ? 'bg-white/5 border-white/10' : 'bg-white border-nomad-black/10';

  return (
    <section id={guide.id} className="scroll-mt-32">
      <span className="text-nomad-gold text-xs font-bold tracking-[0.3em] uppercase mb-3 block">{guide.eyebrow}</span>
      <h2 className={'text-3xl md:text-5xl font-serif font-bold leading-tight mb-4 ' + heading}>{guide.title}</h2>
      <p className={'text-base md:text-lg leading-relaxed mb-8 max-w-3xl ' + body}>{guide.intro}</p>

      <GuideTable guide={guide} />

      {guide.notes && guide.notes.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
          {guide.notes.map((note) => (
            <div key={note.title} className={'rounded-2xl border p-5 md:p-6 ' + card}>
              <h3 className={'font-serif font-bold text-xl mb-2 ' + heading}>{note.title}</h3>
              <p className={'text-sm md:text-base leading-relaxed ' + body}>{note.text}</p>
            </div>
          ))}
        </div>
      )}

      {guide.items && (
        <ol className="space-y-4 mt-2">
          {guide.items.map((item, idx) => (
            <li key={item.title} className={'rounded-2xl border p-5 md:p-6 ' + card}>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-nomad-gold mb-2">Step {idx + 1}</p>
              <h3 className={'font-serif font-bold text-xl mb-2 ' + heading}>{item.title}</h3>
              <p className={'text-sm md:text-base leading-relaxed ' + body}>{item.text}</p>
            </li>
          ))}
        </ol>
      )}

      {(guide.buyerChecks || guide.hubChecks) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
          {guide.buyerChecks && (
            <div className={'rounded-2xl border p-5 md:p-6 ' + card}>
              <h3 className={'font-serif font-bold text-xl mb-4 ' + heading}>What buyers should check</h3>
              <ul className={'space-y-3 text-sm md:text-base ' + body}>
                {guide.buyerChecks.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-nomad-gold shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {guide.hubChecks && (
            <div className={'rounded-2xl border p-5 md:p-6 ' + card}>
              <h3 className={'font-serif font-bold text-xl mb-4 ' + heading}>How we test every unit in-house</h3>
              <ul className={'space-y-3 text-sm md:text-base ' + body}>
                {guide.hubChecks.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-nomad-gold shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {guide.support && <p className={'mt-6 text-sm md:text-base leading-relaxed ' + body}>{guide.support}</p>}

      {guide.links && guide.links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {guide.links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={
                'px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-widest transition-colors ' +
                (dark
                  ? 'border-nomad-gold/40 text-nomad-gold hover:bg-nomad-gold hover:text-white'
                  : 'border-nomad-black/10 text-nomad-black hover:border-nomad-gold hover:text-nomad-gold')
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

const CommercialBuyerGuides: React.FC<{
  page: string;
  tone?: 'paper' | 'white' | 'dark';
  className?: string;
  embedded?: boolean;
}> = ({ page, tone = 'paper', className = '', embedded = false }) => {
  const guides = guidesForPage(page);
  if (!guides.length) return null;

  const wrap =
    tone === 'dark'
      ? 'bg-nomad-black text-nomad-paper'
      : tone === 'white'
        ? 'bg-white'
        : 'bg-nomad-paper';

  const inner = (
    <div className={(embedded ? '' : 'container mx-auto px-6 md:px-12 max-w-6xl ') + 'py-16 md:py-24 space-y-16 md:space-y-20'}>
      {guides.map((guide) => (
        <GuideBlock key={guide.id} guide={guide} tone={tone} />
      ))}
    </div>
  );

  if (embedded) return <div className={className}>{inner}</div>;

  return <div className={wrap + ' ' + className}>{inner}</div>;
};

export default CommercialBuyerGuides;
