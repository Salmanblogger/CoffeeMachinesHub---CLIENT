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

  return (
    <Link
      to={title ? categoryPath(title) : '/shop'}
      className="block relative overflow-hidden aspect-[4/5] md:aspect-[3/4] group rounded-2xl shadow-[0_18px_40px_rgba(59,38,27,0.16)] isolate bg-nomad-black"
      onMouseEnter={() => videoRef.current?.play().catch(() => {})}
      onMouseLeave={() => {
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      }}
    >
      <div className="absolute inset-0 z-0 transition-transform duration-[1.5s] ease-out group-hover:scale-105">
        {tile.webp && imgSrc === tile.image ? (
          <picture className="contents">
            <source media="(max-width: 767px)" srcSet={tile.mobileWebp} type="image/webp" />
            <source srcSet={tile.webp} type="image/webp" />
            <source media="(max-width: 767px)" srcSet={tile.mobileImage} type="image/jpeg" />
            <img
              src={imgSrc}
              alt={tile.tileAlt || tile.alt}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImgSrc('/images/placeholders/machines.svg')}
              className={`w-full h-full object-cover transition-opacity duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              style={{ objectPosition: tile.tilePosition || tile.position }}
              loading="lazy"
            />
          </picture>
        ) : (
          <img
            src={imgSrc}
            alt={tile.tileAlt || tile.alt}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImgSrc('/images/placeholders/machines.svg')}
            className={`w-full h-full object-cover transition-opacity duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            style={{ objectPosition: tile.tilePosition || tile.position }}
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-nomad-black via-nomad-black/55 to-transparent"></div>
      </div>

      {isPlayableVideo(video) && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10">
          <video
            ref={videoRef}
            src={video}
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
      )}

      <div className="absolute inset-0 p-5 md:p-6 flex flex-col justify-end items-start text-left z-20 pointer-events-none">
        <h3 className="font-serif font-bold text-2xl md:text-[1.7rem] text-white tracking-tight drop-shadow-lg">
          {title}
        </h3>
        <span className="mt-2 inline-block text-[10px] font-bold uppercase tracking-[0.22em] text-nomad-gold">
          Explore collection
        </span>
      </div>
    </Link>
  );
};

export default CategoryCard;
