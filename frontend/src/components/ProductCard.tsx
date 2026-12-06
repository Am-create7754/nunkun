import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, MessageSquare, Plus, Star } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

export const tagStyle: Record<string, string> = {
  VEGAN: 'bg-[#E4F0E1] text-[#2F6B2A]',
  'GLUTEN-FREE': 'bg-[#FBE8DC] text-brand-terracotta',
  EGGLESS: 'bg-[#E3E9FB] text-brand-blue',
};

interface Props {
  item: any;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
  onReviews?: (item: any) => void;
  index?: number;
}

// Product tile shared by the menu and favourites pages
export default function ProductCard({ item, isFavorite, onToggleFavorite, onReviews, index = 0 }: Props) {
  const addItem = useCartStore(s => s.addItem);
  const [added, setAdded] = useState(false);

  const add = () => {
    addItem({ id: item._id, name: item.name, price: item.price, image: item.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.05 }}
      className="group flex h-full flex-col rounded-[28px] bg-white p-3 shadow-sm hover:shadow-xl transition-shadow"
    >
      <div className="relative aspect-[4/3.4] overflow-hidden rounded-[20px] bg-gray-100">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pr-14">
          {item.tags?.map((tag: string) => (
            <span key={tag} className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider font-body ${tagStyle[tag] || 'bg-white text-gray-800'}`}>
              {tag}
            </span>
          ))}
        </div>

        {onToggleFavorite && (
          <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={() => onToggleFavorite(item._id)}
            aria-label={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
            className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-brand-terracotta shadow-sm hover:bg-white"
          >
            <motion.span key={String(isFavorite)} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }}>
              <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
            </motion.span>
          </motion.button>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pt-4 pb-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-xl leading-snug text-gray-900">{item.name}</h3>
          <span className="shrink-0 font-body text-lg font-semibold text-gray-900">₹{item.price}</span>
        </div>
        <p className="mt-1 flex-1 font-body text-sm text-gray-500">{item.description}</p>

        <div className="mt-5 flex items-center justify-between">
          <button
            onClick={() => onReviews?.(item)}
            disabled={!onReviews}
            className="flex items-center gap-1.5 font-body text-sm text-gray-600 enabled:hover:text-brand-blue transition-colors"
          >
            <Star size={14} className="fill-amber-400 text-amber-400" />
            <span className="font-semibold text-gray-900">{item.rating ? item.rating.toFixed(1) : 'New'}</span>
            <span className="text-gray-400">({item.numReviews || 0})</span>
            {onReviews && <MessageSquare size={14} className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />}
          </button>

          <motion.button
            onClick={add}
            whileTap={{ scale: 0.92 }}
            className={`relative flex h-10 items-center gap-1.5 overflow-hidden rounded-full px-5 font-body text-sm font-medium text-white transition-colors ${
              added ? 'bg-green-600' : 'bg-gray-900 hover:bg-brand-blue'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {added ? (
                <motion.span key="added" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} className="flex items-center gap-1.5">
                  <Check size={16} /> Added
                </motion.span>
              ) : (
                <motion.span key="add" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} className="flex items-center gap-1.5">
                  <Plus size={16} /> Add
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
