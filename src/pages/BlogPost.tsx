import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ArrowLeft, Loader2, Link as LinkIcon, ArrowRight } from 'lucide-react';
import { readTimeMinutes } from '../utils/readTime';
import { useSeo, breadcrumbLd, articleLd, whatsAppUrl } from '../utils/seo';

// Inline [text](url) links. Internal paths use the SPA router.
const renderInline = (text: string, keyPrefix: string): React.ReactNode[] => {
  const nodes: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const [, label, href] = m;
    const key = keyPrefix + '-' + i++;
    nodes.push(
      href.startsWith('/')
        ? <Link key={key} to={href} className="text-nomad-gold underline underline-offset-2 hover:text-nomad-black">{label}</Link>
        : <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="text-nomad-gold underline underline-offset-2 hover:text-nomad-black">{label}</a>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
};

// Content format: "## Heading", "- bullet", otherwise a paragraph (one block per line).
const renderContent = (content: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let bullets: string[] = [];
  const flush = (idx: number) => {
    if (bullets.length) {
      out.push(
        <ul key={'ul-' + idx} className="list-disc pl-6 mb-8 space-y-2">
          {bullets.map((b, j) => <li key={j}>{renderInline(b, 'li-' + idx + '-' + j)}</li>)}
        </ul>
      );
      bullets = [];
    }
  };
  content.split('\n').forEach((raw, idx) => {
    const line = raw.trim();
    if (!line) return;
    if (line.startsWith('- ')) { bullets.push(line.slice(2)); return; }
    flush(idx);
    if (line.startsWith('## ')) {
      out.push(<h2 key={idx} className="text-2xl md:text-3xl font-serif font-bold text-nomad-black mt-12 mb-4 leading-tight">{line.slice(3)}</h2>);
    } else {
      out.push(<p key={idx} className="mb-6">{renderInline(line, 'p-' + idx)}</p>);
    }
  });
  flush(content.split('\n').length);
  return out;
};

const BlogPost: React.FC = () => {
  const { id } = useParams() as { id: string };
  const { publishedBlogPosts, dataLoading } = useStore();
  const post = publishedBlogPosts.find(p => p.id === id);
  const related = publishedBlogPosts.filter(p => p.id !== id).slice(0, 3);

  useSeo(post ? {
    title: post.seoTitle || post.title,
    description: post.description || post.excerpt || post.title,
    path: '/blogs/' + encodeURIComponent(post.id),
    image: post.image,
    type: 'article',
    jsonLd: [
      articleLd(post),
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blogs' }, { name: post.title, path: '/blogs/' + encodeURIComponent(post.id) }]),
    ],
  } : { title: 'Article', path: '/blogs/' + id, noindex: !dataLoading });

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
      
      {/* Hero Section with Image Behind Text */}
      <div className="relative w-full h-[70vh] min-h-[500px] flex flex-col justify-center items-center text-center px-6">
         
         {/* Background Image */}
         <div className="absolute inset-0 overflow-hidden">
            <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover"
            />
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-nomad-paper via-transparent to-black/30"></div>
         </div>

         {/* Hero Content */}
         <div className="relative z-10 max-w-4xl mx-auto pt-20 fade-up">
            <Link to="/blogs" className="inline-flex items-center text-white/80 hover:text-white mb-8 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors border-b border-white/20 pb-1 hover:border-white">
                <ArrowLeft size={16} className="mr-2" /> Back to Journal
            </Link>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-8 leading-tight drop-shadow-xl">
                {post.title}
            </h1>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                 <span>{post.date}</span>
                 <span className="hidden md:block w-1 h-1 bg-white rounded-full"></span>
                 <span>By {post.author}</span>
                 <span className="hidden md:block w-1 h-1 bg-white rounded-full"></span>
                 <span>{readTimeMinutes(post.content)} min read</span>
            </div>
         </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 md:px-8 max-w-3xl -mt-20 relative z-20 fade-up" style={{ transitionDelay: '0.2s' }}>
        <div className="bg-white p-8 md:p-16 rounded-[2.5rem] shadow-xl border border-gray-100">
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-loose font-sans">
            {post.excerpt && (
                <p className="lead text-xl text-black font-serif italic mb-10">
                    {post.excerpt}
                </p>
            )}
            {renderContent(post.content)}
          </div>

          {post.sourceLink && (
             <div className="mt-8 border-t border-gray-100 pt-6">
                <p className="text-xs font-bold uppercase text-gray-400 mb-2">Reference / Source</p>
                <a href={post.sourceLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-nomad-gold hover:underline">
                   <LinkIcon size={14} /> {post.sourceLink}
                </a>
             </div>
          )}

          {/* Call to action */}
          <div className="mt-12 rounded-3xl bg-nomad-paper p-8 md:p-10">
            <h2 className="text-2xl font-serif font-bold text-nomad-black mb-3">Need help choosing a coffee machine?</h2>
            <p className="text-gray-600 mb-6">Free delivery and installation in Lahore and Islamabad. Ask for current coffee machine prices, availability or a technician.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop" className="px-6 py-3 rounded-full bg-nomad-black text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-nomad-gold transition-colors">Shop coffee machines</Link>
              <Link to="/services" className="px-6 py-3 rounded-full border border-nomad-black/20 text-nomad-black text-[10px] font-bold uppercase tracking-[0.2em] hover:border-nomad-gold hover:text-nomad-gold transition-colors">Installation &amp; repair</Link>
              <a href={whatsAppUrl('+923104811011', 'Hi Coffee Machines Hub, I read your guide "' + post.title + '" and need advice.')} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full border border-nomad-black/20 text-nomad-black text-[10px] font-bold uppercase tracking-[0.2em] hover:border-nomad-gold hover:text-nomad-gold transition-colors">WhatsApp +923104811011</a>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-nomad-black/60 mb-4">More coffee machine guides</h2>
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
          
          <div className="mt-16 pt-10 border-t border-gray-100 flex justify-between items-center">
             <div className="text-sm font-bold text-gray-500">Share this article</div>
             <div className="flex gap-4">
                 <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all">FB</button>
                 <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all">TW</button>
                 <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all">LI</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
