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
            className={`w-full h-full transition-opacity duration-1000 ${imageLoaded ? 'opacity-100' : 'opacity-0'} ${contain ? 'object-contain object-center px-5 pt-5 pb-24 md:px-7 md:pt-8 md:pb-28' : 'object-cover'}`}
            loading="lazy"
         />
         <div className={`absolute inset-0 bg-gradient-to-t from-nomad-black via-nomad-black/55 to-transparent transition-opacity duration-700 ${contain ? 'opacity-100 group-hover:opacity-90' : 'opacity-95 group-hover:opacity-70'}`}></div>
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

      <div className="absolute inset-0 p-5 md:p-8 flex flex-col justify-end items-center text-center z-20 pointer-events-none">
        <h3 className="font-serif font-bold text-2xl md:text-3xl text-white mb-3 tracking-tight drop-shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
            {title}
        </h3>
        <div className="overflow-hidden">
            <span className="inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-nomad-gold opacity-100 md:opacity-0 md:translate-y-6 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-500">
                Explore Collection
            </span>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
