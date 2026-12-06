import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { demoProducts } from '../demo/mockData';

const picks = ['demo-sourdough', 'demo-croissant', 'demo-brownie', 'demo-cinnamon']
  .map(id => demoProducts.find(p => p._id === id)!);

const tagStyle: Record<string, string> = {
  VEGAN: 'bg-[#E4F0E1] text-[#2F6B2A]',
  'GLUTEN-FREE': 'bg-[#FBE8DC] text-brand-terracotta',
  EGGLESS: 'bg-[#E3E9FB] text-brand-blue',
};

export default function TodaysBake() {
  return (
    <section id="menu" className="w-full max-w-[1400px] mx-auto px-4 md:px-12 pt-20 md:pt-28">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
        <div>
          <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-brand-terracotta mb-3">The morning bake</p>
          <h2 className="font-heading text-5xl md:text-6xl leading-[1.05] text-gray-900">
            Out of the oven <em className="text-brand-blue">today.</em>
          </h2>
        </div>
        <Link to="/menu" className="group inline-flex items-center gap-2 font-body font-medium text-gray-900 border-b-2 border-gray-900 pb-1 self-start md:self-auto">
          See the full menu
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {picks.map((item, i) => (
          <motion.div
            key={item._id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <Link to="/menu" className="group block rounded-[28px] bg-white p-3 shadow-sm hover:shadow-xl transition-shadow">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-gray-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {item.tags.map(tag => (
                    <span key={tag} className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider font-body ${tagStyle[tag] || 'bg-white text-gray-800'}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="px-2 pt-4 pb-2">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-heading text-xl leading-snug text-gray-900">{item.name}</h3>
                  <span className="font-body font-semibold text-gray-900 shrink-0">₹{item.price}</span>
                </div>
                <p className="mt-1 font-body text-sm text-gray-500 line-clamp-2">{item.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="flex items-center gap-1 font-body text-sm text-gray-700">
                    <Star size={14} className="fill-amber-400 text-amber-400" /> {item.rating}
                  </span>
                  <span className="rounded-full bg-gray-900 px-4 py-2 font-body text-xs font-medium text-white group-hover:bg-brand-blue transition-colors">
                    Order
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
