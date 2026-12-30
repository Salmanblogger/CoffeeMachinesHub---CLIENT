import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useSeo, breadcrumbLd, whatsAppUrl } from '../utils/seo';
import { SEO_ROUTES } from '../data/seoRoutes';
import { readTimeMinutes } from '../utils/readTime';
import Breadcrumbs from '../components/Breadcrumbs';

const Blogs: React.FC = () => {
  const { publishedBlogPosts: blogPosts, dataLoading } = useStore();

  useSeo({
    title: SEO_ROUTES.blogs.title,
    description: SEO_ROUTES.blogs.description,
    path: '/blogs',
    jsonLd: breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blogs' }]),
  });

  return (
    <div className="animate-fade-in bg-nomad-paper min-h-screen">
      
      {/* Header Section */}
      <div className="pt-32 md:pt-40 pb-12 md:pb-20 container mx-auto px-6 md:px-12 max-w-7xl">
        <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Blogs', path: '/blogs' }]} />
        <div className="text-center mb-16 md:mb-32 fade-up">
          <h1 className="font-serif font-bold mb-6 md:mb-8 text-nomad-black">
            <span className="block font-sans text-nomad-gold text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-4 md:mb-6">The Journal</span>
            <span className="block text-4xl md:text-6xl lg:text-7xl leading-[0.95]">Coffee Machine Buying Guides &amp; Café Equipment Advice for Pakistan</span>
          </h1>
          <div className="w-16 md:w-24 h-1 bg-nomad-gold mx-auto mb-6 md:mb-8 opacity-50"></div>
          <p className="text-base md:text-2xl font-serif italic text-gray-500 max-w-2xl mx-auto leading-relaxed px-4">
            Commercial coffee machine prices, café equipment planning, automatic coffee grinders, descaling and maintenance, written for buyers in Lahore, Islamabad, Karachi and across Pakistan.
          </p>
        </div>

        {dataLoading && blogPosts.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" aria-hidden="true">
                {[0, 1, 2].map(i => (
                    <div key={i} className="animate-pulse">
                        <div className="rounded-[2rem] bg-white aspect-[4/5] mb-6"></div>
                        <div className="h-6 w-3/4 bg-white rounded mb-3"></div>
                        <div className="h-4 w-1/2 bg-white rounded"></div>
                    </div>
                ))}
            </div>
        ) : blogPosts.length === 0 ? (
            <div className="text-center py-32 border-t border-b border-nomad-black/5">
                <p className="text-2xl font-serif italic text-gray-500 mb-4">New coffee machine guides are on the way.</p>
                <Link to="/shop" className="text-xs font-bold uppercase tracking-[0.2em] border-b border-nomad-black/30 pb-1 hover:text-nomad-gold">Browse coffee machines</Link>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 lg:gap-y-24">
            {blogPosts.map((post, index) => (
                <Link key={post.id} to={`/blogs/${post.id}`} className="group flex flex-col h-full fade-up cursor-pointer" style={{ transitionDelay: `${index * 0.1}s` }}>
                
                {/* Image Container */}
                <div className="overflow-hidden rounded-[2rem] md:rounded-[2.5rem] mb-6 md:mb-8 aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] shadow-lg relative bg-white">
                    <div className="absolute inset-0 bg-nomad-black/0 group-hover:bg-nomad-black/5 transition-colors duration-500 z-10"></div>
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      loading="lazy" 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1.5s] ease-[cubic-bezier(0.19,1,0.22,1)]"
                    />
                    
                    {/* Date Badge */}
                    <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-white/90 backdrop-blur-md px-3 py-1.5 md:px-4 md:py-2 rounded-full z-20">
                        <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-nomad-black">{post.date}</span>
                    </div>
                </div>
                
                {/* Content */}
                <div className="flex-1 flex flex-col items-start px-2 md:px-0">
                    <div className="flex items-center gap-3 mb-3 md:mb-4">
                        <span className="text-[10px] font-bold text-nomad-gold uppercase tracking-[0.2em]">Article</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">{post.author}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">{readTimeMinutes(post.content)} min read</span>
                    </div>
                    
                    <h2 className="text-2xl md:text-3xl font-serif font-bold mb-3 md:mb-4 leading-tight text-nomad-black group-hover:text-nomad-gold transition-colors duration-300">
                        {post.title}
                    </h2>
                    
                    <p className="text-gray-500 line-clamp-3 mb-5 md:mb-6 leading-relaxed font-light text-sm md:text-base">
                        {post.excerpt}
                    </p>
                    
                    <div className="mt-auto flex items-center text-xs font-bold uppercase tracking-[0.2em] text-nomad-black border-b border-nomad-black/30 pb-1 group-hover:border-nomad-gold group-hover:text-nomad-gold transition-all">
                        Read Story <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
                </Link>
            ))}
            </div>
        )}

        <div className="mt-16 md:mt-24 bg-nomad-black text-white rounded-[2rem] p-8 md:p-12 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Need a commercial machine quote?</h2>
          <p className="text-white/75 max-w-2xl mx-auto mb-8">Tell us your city, daily cups and shortlisted models. Coffee Machines Hub replies on WhatsApp with availability and Price on Request.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={whatsAppUrl('+923104811011', 'Hello Coffee Machines Hub, I read a buying guide and would like a commercial equipment quote.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest">
              <MessageCircle size={16} /> WhatsApp a quote
            </a>
            <Link to="/shop" className="inline-flex items-center border border-white/30 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:border-nomad-gold">Browse equipment</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blogs;