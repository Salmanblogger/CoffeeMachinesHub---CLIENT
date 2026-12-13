import React from 'react';
import { MessageCircle, Tag, PackageCheck, Wrench, Eye, ClipboardCheck } from 'lucide-react';
import type { Product } from '../types';
import { whatsAppIntents } from '../data/productContent';

const ICONS: Record<string, typeof Tag> = {
  price: Tag,
  availability: PackageCheck,
  installation: Wrench,
  demo: Eye,
  condition: ClipboardCheck,
};

/**
 * Ready-made WhatsApp questions for any product (built-in or saved in Supabase).
 * Each opens wa.me/923104811011 with a polite message that names the product and
 * ends with "Ref: <product-id> | <intent>", so the team knows what the customer wants.
 * The Pre-Owned condition option only shows for pre-owned items.
 */
const WhatsAppIntents: React.FC<{ product: Product; className?: string }> = ({ product, className = '' }) => {
  const intents = whatsAppIntents(product);
  return (
    <section aria-labelledby="wa-intents-heading" className={'rounded-2xl border border-green-600/20 bg-green-50/60 p-5 ' + className}>
      <h2 id="wa-intents-heading" className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-nomad-black mb-1">
        <MessageCircle size={16} className="text-green-600" /> Ask us on WhatsApp
      </h2>
      <p className="text-xs text-gray-500 mb-4">Pick a question and we will reply with the details for the {product.title}.</p>
      <div className="flex flex-wrap gap-2">
        {intents.map((intent) => {
          const Icon = ICONS[intent.key] || MessageCircle;
          return (
            <a
              key={intent.key}
              href={intent.url}
              target="_blank"
              rel="noopener noreferrer"
              data-intent={intent.key}
              className="inline-flex items-center gap-2 rounded-full bg-white border border-green-600/30 px-4 py-2.5 text-xs font-bold text-green-700 hover:bg-green-600 hover:text-white transition-colors"
            >
              <Icon size={14} /> {intent.label}
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default WhatsAppIntents;
