import { useEffect, useState } from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../api';
import ProductCard from '../components/ProductCard';

export default function Favorites() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const { data } = await api.get('/users/favorites');
      setFavorites(data);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (productId: string) => {
    try {
      await api.post('/users/favorites', { productId });
      setFavorites(favorites.filter((f) => f._id !== productId));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto w-full px-4 md:px-12 pt-10 md:pt-14 pb-24">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-brand-terracotta mb-3">Saved for later</p>
          <h1 className="font-heading text-5xl md:text-7xl leading-[0.95] text-gray-900">
            Your <em className="text-brand-blue">favourites.</em>
          </h1>
        </div>
        {!loading && favorites.length > 0 && (
          <p className="font-body text-gray-500">{favorites.length} {favorites.length === 1 ? 'treat' : 'treats'} you love</p>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-[4/5] rounded-[28px] bg-white animate-pulse" />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[32px] bg-white py-20 px-6 text-center">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-cream text-brand-terracotta"
          >
            <Heart size={34} fill="currentColor" />
          </motion.div>
          <p className="mt-6 font-heading text-4xl text-gray-900">Nothing saved yet.</p>
          <p className="mt-2 font-body text-gray-500">Tap the heart on anything you love and it lands here.</p>
          <Link to="/menu" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gray-900 px-7 py-4 font-body text-white hover:bg-brand-blue transition-colors">
            Browse the menu <ArrowRight size={18} />
          </Link>
        </motion.div>
      ) : (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {favorites.map((item, i) => (
              <ProductCard key={item._id} item={item} index={i} isFavorite onToggleFavorite={removeFavorite} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
