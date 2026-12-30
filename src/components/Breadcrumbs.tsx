import React from 'react';
import { Link } from 'react-router-dom';

export interface Crumb {
  name: string;
  path: string;
}

const Breadcrumbs: React.FC<{ items: Crumb[]; tone?: 'light' | 'dark' }> = ({ items, tone = 'light' }) => {
  if (!items.length) return null;
  const muted = tone === 'dark' ? 'text-white/55' : 'text-nomad-black/50';
  const current = tone === 'dark' ? 'text-white' : 'text-nomad-black';
  const hover = tone === 'dark' ? 'hover:text-white' : 'hover:text-nomad-black';

  return (
    <nav aria-label="Breadcrumb" className="mb-6 md:mb-8">
      <ol className={`flex items-center text-[10px] font-bold uppercase tracking-[0.2em] flex-wrap gap-y-2 gap-x-2 ${muted}`}>
        {items.map((item, i) => (
          <li key={item.path + item.name} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i < items.length - 1 ? (
              <Link to={item.path} className={`${hover} transition-colors`}>
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className={`${current} line-clamp-1`}>
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
