import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { categoryTile } from '../data/categoryTiles';
import { isPlayableVideo } from '../utils/seo';
import { categoryPath } from '../data/categories';

interface CategoryCardProps {
  title?: string;
  image?: string;
  video?: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, video }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const tile = categoryTile(title);
  const [imgSrc, setImgSrc] = useState(tile.image);
  const contain = tile.fit === 'contain';

  return (
    <Link 
      to={title ? categoryPath(title) : '/shop'} 
      className={`block relative overflow-hidden aspect-[4/5] md:aspect-[3/4] group rounded-[2.5rem] shadow-2xl isolate group-hover:shadow-nomad-gold/10 transition-all duration-500 ${contain ? 'bg-nomad-cream' : 'bg-nomad-gray'}`}
      onMouseEnter={() => videoRef.current?.play().catch(() => {})}
      onMouseLeave={() => {
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      }}
    >
      <div className={`absolute inset-0 z-0 ${contain ? '' : 'transition-transform duration-[1.5s] ease-out group-hover:scale-110'}`}>
         <img 
            src={imgSrc} 
            alt={tile.alt} 
            onLoad={() => setImageLoaded(true)}
            onError={() => setImgSrc('/images/placeholders/machines.svg')}
            className={`w-full h-full transition-opacity duration-1000 ${imageLoaded ? 'opacity-100' : 'opacity-0'} ${contain ? 'object-contain object-center px-5 pt-6 pb-28 md:px-7 md:pt-8 md:pb-32' : 'object-cover'}`}
            loading="lazy"
         />
         <div className={`absolute inset-0 bg-gradient-to-t from-nomad-black/95 via-nomad-black/35 to-transparent transition-opacity duration-700 ${contain ? 'opacity-95 group-hover:opacity-80' : 'opacity-90 group-hover:opacity-60'}`}></div>
      </div>

      {isPlayableVideo(video) && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10">
           <video 
             ref={videoRef}
             src={video}
             muted loop playsInline
             className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-black/30"></div>
        </div>
      )}

      <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end items-center text-center z-20 pointer-events-none">
        <h3 className="font-serif font-bold text-3xl md:text-4xl lg:text-3xl xl:text-4xl text-white mb-5 tracking-tight drop-shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
            {title}
        </h3>
        <div className="overflow-hidden">
            <span className="inline-block text-[10px] font-bold uppercase tracking-[0.4em] text-nomad-gold opacity-0 translate-y-10 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 delay-100">
                Explore Collection
            </span>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
