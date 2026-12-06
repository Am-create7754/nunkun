import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Plus, X, ShoppingBag, RotateCcw } from 'lucide-react';
import { demoProducts } from '../demo/mockData';
import { useCartStore } from '../store/useCartStore';

const SLOTS = 6;
const choices = ['demo-croissant', 'demo-single', 'demo-cinnamon', 'demo-brownie', 'demo-blueberry', 'demo-chocmuffin', 'demo-danish', 'demo-macarons']
  .map(id => demoProducts.find(p => p._id === id)!);

type Picked = { key: number; product: (typeof choices)[number] };

// Interactive "fill a box of six" – tap pastries and they drop into the box
export default function BuildYourBox() {
  const [box, setBox] = useState<Picked[]>([]);
  const [nextKey, setNextKey] = useState(0);
  const addItem = useCartStore(s => s.addItem);
  const openCart = useCartStore(s => s.openCart);
  const navigate = useNavigate();

  const full = box.length >= SLOTS;
  const total = box.reduce((sum, b) => sum + b.product.price, 0);

  const pick = (product: Picked['product']) => {
    if (full) return;
    setBox(b => [...b, { key: nextKey, product }]);
    setNextKey(k => k + 1);
  };
  const remove = (key: number) => setBox(b => b.filter(x => x.key !== key));

  const surprise = () => {
    const shuffled = [...choices].sort(() => Math.random() - 0.5);
    setBox(Array.from({ length: SLOTS }, (_, i) => ({ key: nextKey + i, product: shuffled[i % shuffled.length] })));
    setNextKey(k => k + SLOTS);
  };

  const checkout = () => {
    box.forEach(({ product }) => addItem({ id: product._id, name: product.name, price: product.price, image: product.image }));
    openCart();
    navigate('/menu');
  };

  return (
    <section id="box" className="w-full max-w-[1400px] mx-auto px-4 md:px-12 py-16 md:py-24">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-brand-terracotta mb-3">Build your box</p>
        <h2 className="font-heading text-5xl md:text-6xl leading-[1.05] text-gray-900">
          Six of your <em className="text-brand-blue">favourites.</em>
        </h2>
        <p className="mt-4 font-body text-lg text-gray-600">Tap to fill the box. Perfect for the office, the in-laws, or just you.</p>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-start">
        {/* Pastry picker */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
          {choices.map(p => (
            <motion.button
              key={p._id}
              onClick={() => pick(p)}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.93 }}
              disabled={full}
              className="group relative text-left rounded-2xl bg-white p-2 shadow-sm hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="relative aspect-square overflow-hidden rounded-xl">
                <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <span className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-900 shadow-md group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  <Plus size={16} />
                </span>
              </div>
              <p className="mt-2 px-1 font-heading text-[15px] leading-tight text-gray-900 line-clamp-1">{p.name}</p>
              <p className="px-1 pb-1 font-body text-xs text-gray-500">₹{p.price}</p>
            </motion.button>
          ))}
        </div>

        {/* The box */}
        <div className="lg:sticky lg:top-28 rounded-[32px] bg-[#E9D9C3] p-5 md:p-7 shadow-inner">
          <div className="rounded-[24px] bg-[#F4E9DA] p-4 md:p-5 border-4 border-[#D9BF9E]">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-heading italic text-2xl text-gray-900">The Nun·Kun box</p>
              <span className="font-body text-sm font-semibold text-gray-700">{box.length}/{SLOTS}</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {Array.from({ length: SLOTS }).map((_, i) => {
                const item = box[i];
                return (
                  <div key={i} className="relative aspect-square rounded-2xl border-2 border-dashed border-[#CDB08A] bg-[#EFE0CB]">
                    <AnimatePresence>
                      {item && (
                        <motion.button
                          key={item.key}
                          onClick={() => remove(item.key)}
                          aria-label={`Remove ${item.product.name}`}
                          initial={{ y: -80, scale: 0.4, opacity: 0, rotate: -20 }}
                          animate={{ y: 0, scale: 1, opacity: 1, rotate: 0 }}
                          exit={{ scale: 0.3, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                          className="group absolute inset-0 overflow-hidden rounded-2xl shadow-md"
                        >
                          <img src={item.product.image} alt="" className="h-full w-full object-cover" />
                          <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-colors">
                            <X size={20} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                          </span>
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-end justify-between">
            <div>
              <p className="font-body text-xs uppercase tracking-widest text-gray-600">Box total</p>
              <motion.p key={total} initial={{ scale: 1.15 }} animate={{ scale: 1 }} className="font-heading text-4xl text-gray-900">
                ₹{total.toLocaleString('en-IN')}
              </motion.p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={box.length ? () => setBox([]) : surprise}
                className="flex items-center gap-1.5 rounded-full border border-gray-900/20 px-4 py-2.5 font-body text-sm text-gray-800 hover:bg-white/60 transition-colors"
              >
                {box.length ? <><RotateCcw size={14} /> Clear</> : 'Surprise me'}
              </button>
            </div>
          </div>

          <motion.button
            onClick={checkout}
            disabled={!full}
            whileTap={{ scale: 0.97 }}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gray-900 py-4 font-body font-medium text-white enabled:hover:bg-brand-blue transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ShoppingBag size={18} />
            {full ? 'Add box to bag' : `Pick ${SLOTS - box.length} more`}
          </motion.button>
        </div>
      </div>
    </section>
  );
}
