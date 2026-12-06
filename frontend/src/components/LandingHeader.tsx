import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

export default function LandingHeader() {
  return (
    <>
      <div className="bg-gray-900 text-brand-cream text-center text-[12px] md:text-[13px] font-body tracking-wide py-2 px-4">
        Baked fresh every morning in Lodhi Estate, Delhi · <Link to="/menu" className="underline underline-offset-2 hover:text-white">Order for tomorrow</Link>
      </div>
      <header className="sticky top-0 z-50 h-16 md:h-20 bg-brand-cream/85 backdrop-blur-md border-b border-gray-900/5 w-full flex justify-center">
        <div className="w-full max-w-[1400px] mx-auto px-4 md:px-12 flex items-center justify-between gap-4">
          <Link to="/" className="font-heading italic font-bold text-2xl md:text-3xl tracking-tight text-gray-900 shrink-0">
            Nun·Kun
          </Link>

          <nav className="hidden md:flex items-center gap-10 font-body text-[15px]">
            <Link to="/menu" className="text-gray-800 hover:text-brand-blue transition-colors">Menu</Link>
            <a href="#story" className="text-gray-800 hover:text-brand-blue transition-colors">Our Story</a>
            <a href="#custom" className="text-gray-800 hover:text-brand-blue transition-colors">Custom Cakes</a>
            <a href="#say-hi" className="text-gray-800 hover:text-brand-blue transition-colors">Visit</a>
          </nav>

          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Link
              to="/menu"
              className="bg-brand-blue text-white pl-4 pr-5 py-2.5 rounded-full font-body font-medium text-sm md:text-[15px] shadow-sm hover:shadow-md transition-shadow flex items-center gap-2"
            >
              <ShoppingBag size={16} />
              Order now
            </Link>
          </motion.div>
        </div>
      </header>
    </>
  );
}
