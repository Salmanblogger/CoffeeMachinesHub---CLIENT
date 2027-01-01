import React, { useMemo, useState } from 'react';
import type { BlogPost as BlogPostData } from '../types';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ArrowLeft, Loader2, Link as LinkIcon, ArrowRight, Lightbulb, AlertTriangle, Info, ListOrdered, Clock } from 'lucide-react';
import { useSeo, breadcrumbLd, articleLd, faqLd, absoluteUrl, whatsAppUrl } from '../utils/seo';
import { parseBlocks, parseInline, tableOfContents, howToSteps, readTime, slugify, type Block, type InlineToken } from '../data/blogMarkup';

// Content is parsed into blocks/tokens by src/data/blogMarkup.js and rendered as
// React elements only (no dangerouslySetInnerHTML), so admin-authored posts cannot
// inject HTML or javascript: links.

const linkClass = 'text-nomad-gold font-semibold underline underline-offset-2 decoration-nomad-gold/40 hover:text-nomad-black hover:decoration-nomad-black';

const Inline: React.FC<{ tokens: InlineToken[] }> = ({ tokens }) => (
  <>
    {tokens.map((tok, i) => {
      if (tok.t === 'text') return <React.Fragment key={i}>{tok.v}</React.Fragment>;
      if (tok.t === 'bold') return <strong key={i} className="font-bold text-nomad-black"><Inline tokens={tok.children} /></strong>;
      if (tok.href.startsWith('/')) return <Link key={i} to={tok.href} className={linkClass}>{tok.label}</Link>;
      if (tok.href.startsWith('#')) return <a key={i} href={tok.href} className={linkClass}>{tok.label}</a>;
      return <a key={i} href={tok.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{tok.label}</a>;
    })}
  </>
);

const Text: React.FC<{ text: string }> = ({ text }) => <Inline tokens={parseInline(text)} />;

const CALLOUT_STYLES = {
  tip: { box: 'bg-emerald-50 border-emerald-500 text-emerald-950', icon: <Lightbulb size={20} className="text-emerald-600 shrink-0 mt-0.5" /> },
  warning: { box: 'bg-amber-50 border-amber-500 text-amber-950', icon: <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" /> },
  note: { box: 'bg-sky-50 border-sky-500 text-sky-950', icon: <Info size={20} className="text-sky-600 shrink-0 mt-0.5" /> },
} as const;

const renderBlock = (b: Block, idx: number): React.ReactNode => {
  switch (b.type) {
    case 'h2':
      return <h2 key={idx} id={b.id} className="scroll-mt-28 text-2xl md:text-3xl font-serif font-bold text-nomad-black mt-14 mb-5 leading-tight"><Text text={b.text} /></h2>;
    case 'h3':
      return <h3 key={idx} id={b.id} className="scroll-mt-28 text-xl md:text-2xl font-serif font-bold text-nomad-black mt-10 mb-3 leading-snug"><Text text={b.text} /></h3>;
    case 'ul':
      return (
        <ul key={idx} className="mb-8 space-y-3">
          {b.items.map((item, j) => (
            <li key={j} className="flex gap-3 leading-relaxed">
              <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-nomad-gold" aria-hidden="true"></span>
              <span><Text text={item} /></span>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={idx} className="mb-10 space-y-4">
          {b.items.map((item, j) => (
            <li key={j} className="flex gap-4 rounded-2xl border border-gray-100 bg-nomad-paper/60 p-4 md:p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-nomad-black text-sm font-bold text-white" aria-hidden="true">{j + 1}</span>
              <div className="leading-relaxed pt-1">
                {item.title && <span className="block font-bold text-nomad-black mb-1"><Text text={item.title} /></span>}
                {item.text && <span><Text text={item.text} /></span>}
              </div>
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div key={idx} className="mb-10 -mx-2 md:mx-0 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm" role="region" aria-label="Comparison table" tabIndex={0}>
          <table className="w-full min-w-0 md:min-w-[560px] border-collapse text-left text-sm md:text-base">
            <thead className="bg-nomad-black text-white">
              <tr>{b.head.map((h, j) => <th key={j} scope="col" className="px-4 py-3 font-semibold md:whitespace-nowrap"><Text text={h} /></th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((row, r) => (
                <tr key={r} className={r % 2 ? 'bg-nomad-paper/60' : 'bg-white'}>
                  {row.map((cell, c) => <td key={c} className={'px-4 py-3 align-top border-t border-gray-100 leading-snug ' + (c === 0 ? 'font-semibold text-nomad-black' : '')}><Text text={cell} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'img':
      return (
        <figure key={idx} className="my-10">
          <img src={b.src} alt={b.alt} loading="lazy" decoding="async" width={1600} height={900} className="w-full h-auto rounded-2xl md:rounded-3xl shadow-md object-cover aspect-video" />
          {b.alt && <figcaption className="mt-3 text-center text-sm italic text-gray-500">{b.alt}</figcaption>}
        </figure>
      );
    case 'callout': {
      const s = CALLOUT_STYLES[b.variant];
      return (
        <aside key={idx} className={'mb-8 flex gap-3 rounded-2xl border-l-4 p-5 leading-relaxed ' + s.box} role="note">
          {s.icon}
          <p className="m-0">{b.label && <strong className="font-bold">{b.label}: </strong>}<Text text={b.text} /></p>
        </aside>
      );
    }
    default:
      return <p key={idx} className="mb-6 leading-loose"><Text text={b.text} /></p>;
  }
};

const RELATED_STOP = new Set(['commercial','coffee','machine','machines','espresso','pakistan','pakistani','guide','cafe','cafes','café','cafés','with','your','which','from','that','this','buying','owner','owners','what','when','does','need','choose','complete','best','hub','2026','2027','into','about']);
const relatedTerms = (p: BlogPostData, titleOnly = false) => new Set(
  (titleOnly ? (p.title || '') : [p.title || '', p.keywords || ''].join(' '))
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/pre-owned|preowned|used/g, 'preowned')
    .split(/[^a-z0-9]+/)
    .map(w => w.length > 4 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w)
    .filter(w => w.length > 3 && !RELATED_STOP.has(w))
);

const BlogPost: React.FC = () => {
  const { id } = useParams() as { id: string };
  const { publishedBlogPosts, dataLoading } = useStore();
  const post = publishedBlogPosts.find(p => p.id === id);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const related = useMemo(() => {
    const candidates = publishedBlogPosts.filter(p => p.id !== id);
    if (!post) return candidates.slice(0, 4);
    const own = relatedTerms(post);
    const ownTitle = relatedTerms(post, true);
    return candidates
      .filter(p => post.id.includes('home') || !p.id.includes('for-home'))
      .map((p, index) => {
        let score = 0;
        for (const term of relatedTerms(p)) if (own.has(term)) score += 1;
        for (const term of relatedTerms(p, true)) if (ownTitle.has(term)) score += 3;
        if ((post.content || '').includes('/blogs/' + p.id + ')')) score += 2;
        return { p, index, score };
      })
      .sort((x, y) => y.score - x.score || x.index - y.index)
      .slice(0, 4)
      .map(x => x.p);
  }, [publishedBlogPosts, id, post]);

  const blocks = useMemo(() => parseBlocks(post?.content || ''), [post?.content]);
  const toc = useMemo(() => tableOfContents(blocks), [blocks]);
  const minutes = post ? readTime(post.content) : 1;
  const hasFaqHeading = blocks.some(b => b.type === 'h2' && /frequently asked questions/i.test(b.text));
  const path = post ? '/blogs/' + encodeURIComponent(post.id) : '/blogs/' + id;

  const jsonLd = useMemo(() => {
    if (!post) return undefined;
    const ld: Record<string, unknown>[] = [
      articleLd(post),
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blogs' }, { name: post.title, path }]),
    ];
    if (post.howTo) {
      const steps = howToSteps(blocks, post.howTo.section);
      if (steps.length) {
        const anchor = post.howTo.section ? '#' + slugify(post.howTo.section) : '';
        ld.push({
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: post.howTo.name,
          ...(post.howTo.totalTime ? { totalTime: post.howTo.totalTime } : {}),
          image: absoluteUrl(post.image),
          step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text, url: absoluteUrl(path) + anchor })),
        });
      }
    }
    if (post.faq && post.faq.length) ld.push(faqLd(post.faq));
    return ld;
  }, [post, blocks, path]);

  useSeo(post ? {
    title: post.seoTitle || post.title,
    description: post.description || post.excerpt || post.title,
    path,
    image: post.image,
    type: 'article',
    jsonLd,
  } : { title: 'Article', path, noindex: !dataLoading });

  if (dataLoading && !post) {
      return (
        <div className="h-[60vh] flex items-center justify-center bg-nomad-paper">
            <Loader2 size={40} className="animate-spin text-nomad-gold" />
        </div>
      );
  }

  if (!post) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center pt-32 bg-nomad-paper">
        <h2 className="text-2xl font-serif font-bold mb-4">Article not found</h2>
        <Link to="/blogs" className="text-nomad-gold underline uppercase tracking-widest text-xs font-bold">Return to Journal</Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in bg-nomad-paper pb-20">

      {/* Hero */}
      <div className="relative w-full min-h-[320px] md:min-h-[420px] flex flex-col justify-center items-center text-center px-6 pt-28 pb-28 md:pb-32">
         <div className="absolute inset-0 overflow-hidden">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" fetchPriority="high" decoding="async" />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-nomad-paper via-transparent to-black/30"></div>
         </div>
         <div className="relative z-10 max-w-4xl mx-auto pt-4 fade-up">
            <Link to="/blogs" className="inline-flex items-center text-white/80 hover:text-white mb-5 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors border-b border-white/20 pb-1 hover:border-white">
                <ArrowLeft size={16} className="mr-2" /> Back to Journal
            </Link>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-5 leading-tight drop-shadow-xl">{post.title}</h1>
            <div className="flex flex-row flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-bold uppercase tracking-[0.12em] md:tracking-[0.2em] text-white/90">
                 <span>{post.date}</span>
                 <span className="hidden md:block w-1 h-1 bg-white rounded-full"></span>
                 <span>By {post.author}</span>
                 <span className="hidden md:block w-1 h-1 bg-white rounded-full"></span>
                 <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {minutes} min read</span>
            </div>
         </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-8 max-w-3xl -mt-20 relative z-20 fade-up" style={{ transitionDelay: '0.2s' }}>
        <article className="bg-white px-5 py-7 sm:p-8 md:p-14 rounded-3xl md:rounded-[2.5rem] shadow-xl border border-gray-100">
          <div className="max-w-none text-gray-700 font-sans text-base md:text-lg">
            {post.excerpt && <p className="text-lg md:text-xl text-black font-serif italic mb-7 md:mb-10 leading-relaxed">{post.excerpt}</p>}

            {toc.length >= 4 && (
              <nav aria-label="Table of contents" className="mb-8 md:mb-12 rounded-2xl border border-nomad-gold/30 bg-nomad-paper p-5 md:p-7">
                <button type="button" className="md:hidden w-full flex items-center justify-between gap-3 text-left text-xs font-bold uppercase tracking-[0.12em] text-nomad-black" aria-expanded={mobileTocOpen} aria-controls="guide-toc" onClick={() => setMobileTocOpen(open => !open)}><span className="flex items-center gap-2"><ListOrdered size={16} className="text-nomad-gold shrink-0" /> In this guide · {toc.length} sections</span><span aria-hidden="true" className="text-lg leading-none">{mobileTocOpen ? '−' : '+'}</span></button>
                <p className="hidden md:flex mb-4 items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-nomad-black">
                  <ListOrdered size={16} className="text-nomad-gold" /> In this guide · {minutes} min read
                </p>
                <ol id="guide-toc" className={(mobileTocOpen ? 'grid mt-4 md:mt-0' : 'hidden md:grid') + ' gap-2 text-sm md:text-base'}>
                  {toc.map((t, i) => (
                    <li key={t.id} className="flex gap-3">
                      <span className="w-6 shrink-0 text-right font-bold text-nomad-gold">{i + 1}.</span>
                      <a href={'#' + t.id} className="text-nomad-black hover:text-nomad-gold hover:underline underline-offset-2">{t.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {blocks.map(renderBlock)}

            {post.faq && post.faq.length > 0 && !hasFaqHeading && (
              <section aria-labelledby="faq-heading" className="mt-14">
                <h2 id="faq-heading" className="text-2xl md:text-3xl font-serif font-bold text-nomad-black mb-5">Frequently asked questions</h2>
                <div className="space-y-3">
                  {post.faq.map((f, i) => (
                    <details key={i} className="group rounded-2xl border border-gray-200 bg-nomad-paper/50 p-5 open:bg-white">
                      <summary className="cursor-pointer list-none font-bold text-nomad-black flex justify-between gap-4">
                        {f.question}<span className="text-nomad-gold transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                      </summary>
                      <p className="mt-3 leading-relaxed">{f.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>

          {post.sourceLink && /^https?:\/\//i.test(post.sourceLink) && (
             <div className="mt-8 border-t border-gray-100 pt-6">
                <p className="text-xs font-bold uppercase text-gray-400 mb-2">Reference / Source</p>
                <a href={post.sourceLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-nomad-gold hover:underline break-all">
                   <LinkIcon size={14} /> {post.sourceLink}
                </a>
             </div>
          )}

          {/* Call to action */}
          <div className="mt-12 rounded-3xl bg-nomad-paper p-6 md:p-10">
            <h2 className="text-2xl font-serif font-bold text-nomad-black mb-3">Need help choosing a coffee machine?</h2>
            <p className="text-gray-600 mb-6">Free Delivery &amp; Installation in Lahore and Islamabad. Ask for current coffee machine prices, availability or a technician.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop" className="px-6 py-3 rounded-full bg-nomad-black text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-nomad-gold transition-colors">Shop coffee machines</Link>
              <Link to="/services" className="px-6 py-3 rounded-full border border-nomad-black/20 text-nomad-black text-[10px] font-bold uppercase tracking-[0.2em] hover:border-nomad-gold hover:text-nomad-gold transition-colors">Installation &amp; repair</Link>
              <a href={whatsAppUrl('+923104811011', 'Hi Coffee Machines Hub, I read your guide "' + post.title + '" and need advice.')} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full border border-nomad-black/20 text-nomad-black text-[10px] font-bold uppercase tracking-[0.2em] hover:border-nomad-gold hover:text-nomad-gold transition-colors">WhatsApp +923104811011</a>
            </div>
            <p className="mt-6 pt-5 border-t border-nomad-black/10 text-sm text-gray-600">
              Visit a showroom: <Link to="/commercial-coffee-machines-lahore" className="font-semibold text-nomad-black underline underline-offset-4 hover:text-nomad-gold">Coffee machines in Lahore</Link><span aria-hidden="true"> · </span><Link to="/commercial-coffee-machines-islamabad" className="font-semibold text-nomad-black underline underline-offset-4 hover:text-nomad-gold">Coffee machines in Islamabad</Link>
            </p>

          </div>

          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-nomad-black/60 mb-4">More coffee machine guides &amp; tutorials</h2>
              <ul className="space-y-3">
                {related.map(p => (
                  <li key={p.id}>
                    <Link to={'/blogs/' + p.id} className="group inline-flex items-start gap-2 font-serif text-lg text-nomad-black hover:text-nomad-gold transition-colors">
                      <ArrowRight size={16} className="mt-1.5 shrink-0" /> {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </div>
    </div>
  );
};

export default BlogPost;
