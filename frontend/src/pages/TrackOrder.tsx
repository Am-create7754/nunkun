import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, ChefHat, Package, Truck, Phone, MessageCircle, MapPin, Clock, ArrowRight } from 'lucide-react';
import { useUserStore } from '../store/useUserStore';
import { useEffect } from 'react';

const stages = [
  { name: 'Order received', status: 'Pending', icon: Check, headline: 'Order received.', sub: "We've got it. The bakers are on it." },
  { name: 'Baking', status: 'Baking', icon: ChefHat, headline: "It's in the oven.", sub: 'Your bake is rising right now. The kitchen smells incredible.' },
  { name: 'Packaging', status: 'Packaging', icon: Package, headline: 'Boxing it up.', sub: 'Wrapped warm, tied with string, ready to go.' },
  { name: 'Out for delivery', status: 'Out for Delivery', icon: Truck, headline: 'On its way.', sub: 'Our rider is heading to you now.' },
];

export default function TrackOrder() {
  const { orders, fetchUserOrders } = useUserStore();
  const activeOrder = orders.find(o => o.status !== 'Delivered');

  useEffect(() => {
    fetchUserOrders();
  }, [fetchUserOrders]);

  if (!activeOrder) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-sm">
          <ChefHat size={40} strokeWidth={1.25} className="text-brand-terracotta" />
        </motion.div>
        <h1 className="mt-8 font-heading text-5xl text-gray-900">Nothing in the <em className="text-brand-blue">oven.</em></h1>
        <p className="mt-3 font-body text-gray-500">You don't have an order being baked right now.</p>
        <Link to="/menu" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gray-900 px-7 py-4 font-body text-white hover:bg-brand-blue transition-colors">
          Browse the menu <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  const current = Math.max(0, stages.findIndex(s => s.status === activeOrder.status));
  const stage = stages[current];
  const items = activeOrder.orderItems || [];
  const subtotal = items.reduce((s: number, i: any) => s + i.price * i.quantity, 0);

  return (
    <div className="max-w-[1400px] mx-auto w-full px-3 md:px-6 pt-3 md:pt-4 pb-24">
      {/* Status hero */}
      <section className="relative overflow-hidden rounded-[28px] md:rounded-[40px] bg-gray-900 text-white">
        <img src={items[0]?.image || '/images/hero.jpg'} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />

        <div className="relative z-10 grid lg:grid-cols-[1.4fr_1fr] gap-10 p-7 md:p-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-4 py-1.5 font-body text-[13px]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
              </span>
              Live · Order #{activeOrder._id}
            </p>
            <motion.h1
              key={stage.headline}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-6 font-heading text-5xl md:text-7xl leading-[0.95] tracking-tight"
            >
              {stage.headline.split(' ').slice(0, -1).join(' ')}{' '}
              <em className="text-brand-clay">{stage.headline.split(' ').slice(-1)}</em>
            </motion.h1>
            <p className="mt-4 max-w-md font-body text-lg text-white/75">{stage.sub}</p>
          </div>

          <div className="flex lg:justify-end items-end">
            <div className="w-full max-w-sm rounded-3xl bg-white/10 backdrop-blur-md border border-white/15 p-6">
              <p className="flex items-center gap-2 font-body text-sm text-white/70"><Clock size={15} /> Arriving</p>
              <p className="mt-1 font-heading text-4xl">{activeOrder.deliveryTimeSlot || 'Today, 4:30 – 5:00 PM'}</p>
              <div className="mt-5 flex gap-2">
                <a href="tel:+91111233" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white py-3 font-body text-sm font-medium text-gray-900 hover:bg-brand-cream transition-colors">
                  <Phone size={15} /> Call bakery
                </a>
                <button className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/30 py-3 font-body text-sm hover:bg-white/10 transition-colors">
                  <MessageCircle size={15} /> Chat
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="relative z-10 border-t border-white/10 px-7 md:px-14 py-8">
          <div className="relative">
            <div className="absolute left-6 right-6 top-6 h-[3px] rounded-full bg-white/15" />
            <motion.div
              className="absolute left-6 top-6 h-[3px] rounded-full bg-brand-clay"
              initial={{ width: 0 }}
              animate={{ width: `calc((100% - 3rem) * ${current / (stages.length - 1)})` }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
            />
            <div className="relative flex justify-between">
              {stages.map((s, i) => {
                const Icon = s.icon;
                const done = i < current;
                const active = i === current;
                return (
                  <div key={s.name} className="flex w-12 flex-col items-center">
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2 + i * 0.15 }}
                      className={`relative flex h-12 w-12 items-center justify-center rounded-full ${
                        done ? 'bg-brand-clay text-white' : active ? 'bg-white text-gray-900' : 'bg-white/10 text-white/40 border border-white/15'
                      }`}
                    >
                      {active && <span className="absolute inset-0 rounded-full ring-4 ring-white/30 animate-pulse" />}
                      <Icon size={20} />
                    </motion.div>
                    <span className={`mt-3 w-24 text-center font-body text-xs md:text-sm ${active ? 'text-white font-semibold' : done ? 'text-white/80' : 'text-white/40'}`}>
                      {s.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <div className="mt-6 grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <div className="rounded-[32px] bg-white p-6 md:p-10">
          <h2 className="font-heading text-3xl text-gray-900">Your order</h2>
          <ul className="mt-6 divide-y divide-gray-100">
            {items.map((item: any, i: number) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i }}
                className="flex items-center gap-4 py-4"
              >
                <img src={item.image} alt="" className="h-16 w-16 rounded-2xl object-cover" />
                <div className="flex-1">
                  <p className="font-heading text-lg text-gray-900">{item.name}</p>
                  <p className="font-body text-sm text-gray-500">Qty {item.quantity}</p>
                </div>
                <p className="font-body font-semibold text-gray-900">₹{item.price * item.quantity}</p>
              </motion.li>
            ))}
          </ul>
          <div className="mt-4 space-y-2 border-t border-gray-100 pt-5 font-body text-sm">
            <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>₹{subtotal}</span></div>
            <div className="flex justify-between text-lg font-semibold text-gray-900"><span>Paid</span><span>₹{activeOrder.totalPrice}</span></div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] bg-brand-blue p-6 md:p-8 text-white">
            <p className="flex items-center gap-2 font-body text-sm text-white/70"><MapPin size={15} /> Coming from</p>
            <p className="mt-1 font-heading text-2xl">Nun Kun Bakery, Meherchand Market</p>
            <p className="mt-1 font-body text-sm text-white/70">Lodhi Estate, Delhi</p>
            <div className="mt-6 h-28 overflow-hidden rounded-2xl bg-white/10 relative">
              {/* Little animated route line */}
              <svg viewBox="0 0 300 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                <path d="M10 80 C 80 10, 150 100, 220 40 S 290 30, 290 20" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="3" strokeDasharray="6 8" />
                <motion.path
                  d="M10 80 C 80 10, 150 100, 220 40 S 290 30, 290 20"
                  fill="none" stroke="#D08A63" strokeWidth="4" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: (current + 0.5) / stages.length }}
                  transition={{ duration: 1.6, ease: 'easeInOut', delay: 0.4 }}
                />
                <circle cx="10" cy="80" r="6" fill="#fff" />
                <circle cx="290" cy="20" r="6" fill="#D08A63" />
              </svg>
            </div>
          </div>

          <div className="rounded-[32px] bg-white p-6 md:p-8">
            <p className="font-heading text-2xl text-gray-900">While you wait…</p>
            <p className="mt-2 font-body text-sm text-gray-500">Add a matcha latte for the table. It'll ride along with this order.</p>
            <Link to="/menu" className="mt-5 inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 font-body text-sm text-white hover:bg-brand-blue transition-colors">
              Back to the menu <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
