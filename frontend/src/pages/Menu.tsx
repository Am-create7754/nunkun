import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, Search, X, Croissant, Wheat, CakeSlice, Coffee, LayoutGrid, Leaf, WheatOff, Egg, ArrowRight } from 'lucide-react';
import CustomCakeModal from '../components/CustomCakeModal';
import ProductReviewModal from '../components/ProductReviewModal';
import ProductCard from '../components/ProductCard';
import api from '../api';

const categories = [
  { name: 'All', icon: LayoutGrid },
  { name: 'Pastries', icon: Croissant },
  { name: 'Breads', icon: Wheat },
  { name: 'Cakes', icon: CakeSlice },
  { name: 'Drinks', icon: Coffee },
];

const dietFilters = [
  { name: 'Vegan', icon: Leaf },
  { name: 'Eggless', icon: Egg },
  { name: 'Gluten-Free', icon: WheatOff },
];

const MENU_CLIP = 'https://assets.mixkit.co/videos/50025/50025-720.mp4'; // pastry chef at the oven (Mixkit free licence)

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [filters, setFilters] = useState<string[]>([]);
  // /menu?custom=1 (from the landing page) opens the cake builder straight away
  const [searchParams] = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(searchParams.get('custom') === '1');

  const [menuData, setMenuData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Search & Pagination
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Favorites
  const [favorites, setFavorites] = useState<string[]>([]);

  // Reviews
  const [selectedProductForReview, setSelectedProductForReview] = useState<any>(null);

  useEffect(() => {
    fetchProducts();
  }, [keyword, page]);

  useEffect(() => {
    // Fetch user favorites
    api.get('/users/favorites').then(res => setFavorites(res.data.map((f: any) => f._id))).catch(() => {});
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/products?keyword=${encodeURIComponent(keyword)}&pageNumber=${page}`);
      setMenuData(data.products);
      setTotalPages(data.pages);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async (productId: string) => {
    try {
      await api.post('/users/favorites', { productId });
      setFavorites(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]);
    } catch (err) {
      console.error(err);
    }
  };

  const toggleFilter = (filter: string) => {
    setFilters(prev =>
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const matchesFilters = (item: any) => filters.every(f => item.tags && item.tags.includes(f.toUpperCase()));

  const filteredMenu = menuData.filter(item =>
    (activeCategory === 'All' || item.category === activeCategory) && matchesFilters(item)
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: 0 };
    menuData.filter(matchesFilters).forEach(item => {
      c.All += 1;
      c[item.category] = (c[item.category] || 0) + 1;
    });
    return c;
  }, [menuData, filters]);

  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="min-h-screen pb-24">
      <AnimatePresence>
        {isModalOpen && <CustomCakeModal onClose={() => setIsModalOpen(false)} />}
        {selectedProductForReview && (
          <ProductReviewModal product={selectedProductForReview} onClose={() => setSelectedProductForReview(null)} />
        )}
      </AnimatePresence>

      {/* Banner */}
      <section className="px-3 md:px-6 pt-3 md:pt-4">
        <div className="relative overflow-hidden rounded-[28px] md:rounded-[40px] bg-gray-900 min-h-[420px] md:min-h-[460px] flex items-end">
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-70"
            src={MENU_CLIP}
            poster="/images/croissants.jpg"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-10 md:pb-14 pt-16">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-4 py-1.5 font-body text-[13px] text-white/90"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Baked fresh for {today}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="mt-5 font-heading text-6xl md:text-8xl leading-[0.95] text-white tracking-tight"
            >
              The <em className="text-brand-clay">menu.</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 max-w-md font-body text-base md:text-lg text-white/80"
            >
              Pick from today's bake, or design a cake for the big day. Delivered or ready for pickup.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-2xl"
            >
              <div className="relative flex-1">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search croissants, sourdough, brownies…"
                  value={keyword}
                  onChange={(e) => { setKeyword(e.target.value); setPage(1); }}
                  className="w-full rounded-full bg-white pl-12 pr-11 py-4 font-body text-gray-900 shadow-xl outline-none focus:ring-4 focus:ring-brand-blue/30"
                />
                {keyword && (
                  <button onClick={() => setKeyword('')} aria-label="Clear search" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900">
                    <X size={18} />
                  </button>
                )}
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center justify-center gap-2 rounded-full bg-brand-clay px-7 py-4 font-body font-medium text-white shadow-xl hover:bg-brand-terracotta transition-colors"
              >
                <Sparkles size={18} />
                Build a custom cake
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sticky filter bar */}
      <div className="sticky top-16 md:top-20 z-40 mt-6 bg-brand-cream/90 backdrop-blur-md border-b border-gray-900/5">
        <div className="max-w-[1400px] mx-auto px-4 md:px-12 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar -mx-1 px-1">
            {categories.map(({ name, icon: Icon }) => {
              const active = activeCategory === name;
              return (
                <button
                  key={name}
                  onClick={() => setActiveCategory(name)}
                  className={`relative shrink-0 flex items-center gap-2 rounded-full px-4 py-2.5 font-body text-sm font-medium transition-colors ${active ? 'text-white' : 'text-gray-700 hover:bg-gray-900/5'}`}
                >
                  {active && (
                    <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-gray-900" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  <Icon size={16} className="relative" />
                  <span className="relative">{name}</span>
                  <span className={`relative rounded-full px-1.5 text-[11px] ${active ? 'bg-white/20' : 'bg-gray-900/5 text-gray-500'}`}>
                    {counts[name] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex gap-2 overflow-x-auto hide-scrollbar">
            {dietFilters.map(({ name, icon: Icon }) => {
              const on = filters.includes(name);
              return (
                <motion.button
                  key={name}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => toggleFilter(name)}
                  className={`shrink-0 flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-body text-sm transition-colors ${
                    on ? 'border-brand-blue bg-brand-blue text-white' : 'border-gray-900/15 text-gray-700 hover:border-gray-900/40'
                  }`}
                >
                  <Icon size={14} />
                  {name}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-12 pt-10">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-heading text-4xl md:text-5xl text-gray-900">
            {keyword ? <>Results for <em className="text-brand-blue">“{keyword}”</em></> : activeCategory === 'All' ? <>Today's <em className="text-brand-blue">bake</em></> : activeCategory}
          </h2>
          <p className="hidden sm:block font-body text-sm text-gray-500">{filteredMenu.length} items · limited quantities</p>
        </div>

        {loading && menuData.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-[28px] bg-white p-3">
                <div className="aspect-[4/3.4] rounded-[20px] bg-gray-100 animate-pulse" />
                <div className="mt-4 h-5 w-2/3 rounded bg-gray-100 animate-pulse" />
                <div className="mt-2 h-4 w-full rounded bg-gray-100 animate-pulse" />
              </div>
            ))}
          </div>
        ) : filteredMenu.length === 0 ? (
          <div className="rounded-[32px] bg-white py-20 px-6 text-center">
            <p className="font-heading text-3xl text-gray-900">Nothing here… yet.</p>
            <p className="mt-2 font-body text-gray-500">Try another category or clear your filters.</p>
            <button
              onClick={() => { setFilters([]); setActiveCategory('All'); setKeyword(''); }}
              className="mt-6 rounded-full bg-gray-900 px-6 py-3 font-body text-sm text-white hover:bg-brand-blue transition-colors"
            >
              Show everything
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredMenu.map((item, i) => (
                <ProductCard
                  key={item._id}
                  item={item}
                  index={i}
                  isFavorite={favorites.includes(item._id)}
                  onToggleFavorite={toggleFavorite}
                  onReviews={setSelectedProductForReview}
                />
              ))}

              {/* Custom cake promo tile */}
              {(activeCategory === 'All' || activeCategory === 'Cakes') && !keyword && (
                <motion.button
                  key="custom-cake-tile"
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsModalOpen(true)}
                  className="group relative min-h-[380px] overflow-hidden rounded-[28px] bg-brand-blue p-7 text-left text-white"
                >
                  <img src="/images/macarons.jpg" alt="" className="absolute -right-10 -bottom-10 h-56 w-56 rounded-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6" />
                  <Sparkles className="text-brand-clay" size={28} />
                  <p className="mt-6 font-heading text-4xl leading-tight">Make it <em>yours.</em></p>
                  <p className="mt-3 max-w-[220px] font-body text-sm text-white/75">Tiers, flavours, toppings. Build a celebration cake in a minute.</p>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-body text-sm font-medium text-gray-900">
                    Start designing <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-12 gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors ${
                  page === i + 1 ? 'bg-brand-blue text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
