import React, { useRef, useState } from 'react';
import { Product } from '../types';
import { Link } from 'react-router-dom';
import { MessageCircle, Tag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DEFAULT_PRODUCT_IMAGE } from '../constants';
import { isPlayableVideo, whatsAppUrl } from '../utils/seo';
import { isQuoteProduct, isPreOwnedProduct } from '../data/defaultProducts';
import { isStudioCatalogImage, productImageAlt } from '../data/productContent';

interface ProductCardProps {
  product: Product;
  variant?: 'simple' | 'detailed' | 'poster';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, variant = 'simple' }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { siteContent } = useStore();
  const [imgSrc, setImgSrc] = useState(product.image || DEFAULT_PRODUCT_IMAGE);
  const [hoverImgSrc, setHoverImgSrc] = useState(product.hoverImage || product.image || DEFAULT_PRODUCT_IMAGE);

  const hasVideo = isPlayableVideo(product.hoverVideo);
  const isQuote = isQuoteProduct(product);
  const isPreOwned = isPreOwnedProduct(product);
  const isStudioCatalog = isStudioCatalogImage(product.image);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const productUrl = `${window.location.origin}/product/${product.id}`;
    const message = `Hi, I'm interested in ${product.title}. What is the price? ${productUrl}`;
    window.open(whatsAppUrl(siteContent.contact?.phone, message), '_blank');
  };

  return (
    <div 
      className="group flex flex-col h-full w-full cursor-pointer fade-up-init"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link to={`/product/${product.id}`} className={`block relative overflow-hidden rounded-2xl aspect-[4/5] mb-5 ${isStudioCatalog ? 'bg-[#2c2f34]' : 'bg-gray-100'}`}>
        {/* Sold Out Badge */}
        {product.soldOut && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-black text-[10px] font-bold px-3 py-1.5 z-20 uppercase tracking-widest rounded-sm">
            Sold Out
          </div>
        )}

        {/* Pre-Owned Badge */}
        {isPreOwned && (
          <div className={`absolute ${product.soldOut ? 'top-14' : 'top-4'} left-4 bg-nomad-black/85 backdrop-blur text-nomad-gold text-[10px] font-bold px-3 py-1.5 z-20 uppercase tracking-widest rounded-sm`}>
            Pre-Owned
          </div>
        )}
        
        {/* Main Image */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
            <img 
              src={imgSrc} 
              alt={productImageAlt(product)}
              onError={() => setImgSrc(DEFAULT_PRODUCT_IMAGE)}
              loading="lazy"
              decoding="async"
              width={640}
              height={800}
              className={`absolute inset-0 w-full h-full object-contain transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${isHovered && (product.hoverImage || hasVideo) ? 'opacity-0' : 'scale-100 group-hover:scale-105'}`}
            />
            
            {/* Hover Video */}
            {isPlayableVideo(product.hoverVideo) && (
               <video 
                 ref={videoRef}
                 src={product.hoverVideo}
                 muted
                 loop
                 playsInline
                 preload="none"
                 className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
               />
            )}

            {/* Hover Image (Fallback if no video, or if video fails to load) */}
            {!isPlayableVideo(product.hoverVideo) && product.hoverImage && (
              <img 
                  src={hoverImgSrc} 
                  alt={productImageAlt(product, 1)}
                  onError={() => setHoverImgSrc(DEFAULT_PRODUCT_IMAGE)}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-contain transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${isHovered ? 'opacity-100' : 'opacity-0'}`}
              />
            )}
        </div>
      </Link>
      
      {/* Product Info */}
      <div className="flex flex-col items-start space-y-1">
        {isPreOwned && (
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Pre-Owned · Inspected &amp; Serviced</span>
        )}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-sans font-bold text-lg leading-tight group-hover:text-nomad-gold transition-colors duration-300">
            {product.title}
          </h3>
        </Link>
        
        {variant === 'poster' && product.subtitle && (
          <p className="text-xs text-gray-500 font-medium tracking-wide">{product.subtitle}</p>
        )}
        
        {isQuote ? (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-nomad-gold bg-nomad-gold/10 px-3 py-1.5 rounded-full">Price on Request</span>
            <Link
              to={`/product/${product.id}?tab=price`}
              className="inline-flex items-center gap-2 bg-nomad-black text-white text-[11px] font-bold uppercase tracking-widest px-5 py-3 min-h-11 rounded-full hover:bg-nomad-gold transition-colors"
            >
              <Tag size={14} />
              Get Price
            </Link>
          </div>
        ) : (
          <button 
            onClick={handleWhatsAppClick}
            className="flex items-center gap-2 text-xs font-bold text-green-600 pt-2 hover:text-green-700 transition-colors uppercase tracking-wider"
          >
            <MessageCircle size={16} />
            WhatsApp for Price
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;