import { AnimatePresence, motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, UtensilsCrossed, Truck, User, Heart, LogOut } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';

const links = [
  { to: '/menu', label: 'Menu', icon: UtensilsCrossed },
  { to: '/track-order', label: 'Track Order', short: 'Track', icon: Truck },
  { to: '/favorites', label: 'Favourites', icon: Heart },
  { to: '/account', label: 'My Account', short: 'Account', icon: User },
];

// Bag button whose count pops each time something is added
function CartButton({ compact = false }: { compact?: boolean }) {
  const totalItems = useCartStore((state) => state.getTotalItems());
  const openCart = useCartStore((state) => state.openCart);

  if (compact) {
    return (
      <button onClick={openCart} className="relative flex flex-1 flex-col items-center gap-1 py-2 text-gray-500">
        <span className="relative">
          <ShoppingBag size={20} />
          <AnimatePresence>
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-terracotta px-1 text-[10px] font-bold text-white"
              >
                {totalItems}
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        <span className="text-[11px] font-medium">Bag</span>
      </button>
    );
  }

  return (
    <motion.button
      onClick={openCart}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="relative flex items-center gap-2 rounded-full bg-brand-blue pl-4 pr-5 py-2.5 font-body text-sm md:text-[15px] font-medium text-white shadow-sm hover:shadow-md transition-shadow"
    >
      <ShoppingBag size={16} />
      <span>Bag</span>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={totalItems}
          initial={{ y: -12, opacity: 0, scale: 0.6 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-brand-blue"
        >
          {totalItems}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

export default function Header() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isLoggedIn, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <header className="sticky top-0 z-50 h-16 md:h-20 bg-brand-cream/85 backdrop-blur-md border-b border-gray-900/5 w-full flex justify-center">
        <div className="w-full max-w-[1400px] mx-auto px-4 md:px-12 flex items-center justify-between gap-4">
          <Link to="/" className="font-heading italic font-bold text-2xl md:text-3xl tracking-tight text-gray-900 shrink-0">
            Nun·Kun
          </Link>

          <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/70 p-1 shadow-sm">
            {links.map(({ to, label }) => {
              const active = pathname === to;
              return (
                <Link key={to} to={to} className={`relative rounded-full px-4 py-2 font-body text-sm transition-colors ${active ? 'text-white' : 'text-gray-700 hover:text-gray-900'}`}>
                  {active && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-gray-900" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            {isLoggedIn && (
              <button onClick={handleLogout} className="hidden md:flex items-center gap-1.5 font-body text-sm text-gray-500 hover:text-red-600 transition-colors">
                <LogOut size={15} /> Log out
              </button>
            )}
            <div className="hidden md:block"><CartButton /></div>
            {isLoggedIn && (
              <button onClick={handleLogout} aria-label="Log out" className="md:hidden flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600">
                <LogOut size={16} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile tab bar */}
      <nav className="md:hidden fixed bottom-3 inset-x-3 z-[60] flex items-center rounded-2xl bg-white/95 backdrop-blur-md px-1 shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-900/5">
        {links.map(({ to, label, short, icon: Icon }) => {
          const active = pathname === to;
          return (
            <Link key={to} to={to} className={`relative flex flex-1 flex-col items-center gap-1 py-2 ${active ? 'text-brand-blue' : 'text-gray-500'}`}>
              {active && <motion.span layoutId="tab-dot" className="absolute top-0.5 h-1 w-6 rounded-full bg-brand-blue" />}
              <Icon size={20} />
              <span className="text-[11px] font-medium">{short || label}</span>
            </Link>
          );
        })}
        <CartButton compact />
      </nav>
    </>
  );
}
