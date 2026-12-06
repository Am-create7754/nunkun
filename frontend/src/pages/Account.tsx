import { motion } from 'framer-motion';
import { Heart, RotateCcw, Download, Gift, Package, ArrowRight, Truck, Check } from 'lucide-react';
import { useUserStore } from '../store/useUserStore';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const REWARD_AT = 500; // points needed for a free pastry box

const statusStyle: Record<string, string> = {
  Delivered: 'bg-green-50 text-green-700',
  Baking: 'bg-amber-50 text-amber-700',
  Pending: 'bg-gray-100 text-gray-700',
  Packaging: 'bg-blue-50 text-brand-blue',
  'Out for Delivery': 'bg-blue-50 text-brand-blue',
};

// Circular progress ring for the rewards card
function Ring({ value }: { value: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className="h-36 w-36 -rotate-90">
      <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="10" />
      <motion.circle
        cx="60" cy="60" r={r} fill="none" stroke="#D08A63" strokeWidth="10" strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        animate={{ strokeDashoffset: c * (1 - value) }}
        transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
      />
    </svg>
  );
}

export default function Account() {
  const { points, orders, fetchUserProfile, fetchUserOrders } = useUserStore();
  const userName = useAuthStore(state => state.userName) || 'Guest';
  const addItem = useCartStore(state => state.addItem);
  const openCart = useCartStore(state => state.openCart);
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    fetchUserProfile();
    fetchUserOrders();
    api.get('/users/favorites').then(res => setFavorites(res.data)).catch(console.error);
  }, [fetchUserProfile, fetchUserOrders]);

  const downloadInvoice = (order: any) => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("Nun Kun Bakery - Invoice", 14, 22);
    doc.setFontSize(12);
    doc.text(`Order ID: ${order._id}`, 14, 32);
    doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, 14, 40);

    const tableColumn = ["Item", "Quantity", "Price", "Total"];
    const tableRows: any[] = [];

    order.orderItems.forEach((item: any) => {
      tableRows.push([item.name, item.quantity, `Rs. ${item.price}`, `Rs. ${item.price * item.quantity}`]);
    });

    (doc as any).autoTable({
      startY: 50,
      head: [tableColumn],
      body: tableRows,
    });

    doc.text(`Total Price: Rs. ${order.totalPrice}`, 14, (doc as any).lastAutoTable.finalY + 10);
    doc.save(`Invoice_${order._id}.pdf`);
  };

  const reorder = (order: any) => {
    // Re-add the original items so the server can price them again
    order.orderItems.forEach((item: any) => {
      const id = item.product || (item.customCake && `custom_cake_${item.customCake}`);
      if (!id) return;
      for (let i = 0; i < item.quantity; i++) {
        addItem({ id, name: item.name, price: item.price, image: item.image });
      }
    });
    openCart();
  };

  const progress = Math.min(1, (points % REWARD_AT) / REWARD_AT);
  const toGo = REWARD_AT - (points % REWARD_AT);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="max-w-[1400px] mx-auto w-full px-4 md:px-12 pt-10 md:pt-14 pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="flex items-center gap-5">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex h-16 w-16 md:h-20 md:w-20 shrink-0 items-center justify-center rounded-full bg-brand-terracotta font-heading italic text-3xl md:text-4xl text-white"
          >
            {userName.charAt(0).toUpperCase()}
          </motion.div>
          <div>
            <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-brand-terracotta">{greeting}</p>
            <h1 className="font-heading text-5xl md:text-6xl text-gray-900 leading-none mt-1">
              Hi, <em className="text-brand-blue">{userName}.</em>
            </h1>
          </div>
        </div>
        <Link to="/menu" className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-gray-900 px-6 py-3.5 font-body text-white hover:bg-brand-blue transition-colors">
          Order something fresh <ArrowRight size={18} />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rewards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-[32px] bg-brand-blue p-8 text-white"
        >
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/5" />
          <p className="flex items-center gap-2 font-body text-sm text-white/75"><Gift size={16} /> Nun·Kun rewards</p>
          <div className="mt-4 flex items-center gap-6">
            <div className="relative">
              <Ring value={progress} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-heading text-4xl">{points}</span>
                <span className="font-body text-[11px] uppercase tracking-widest text-white/70">points</span>
              </div>
            </div>
            <div>
              <p className="font-heading text-2xl leading-tight">{toGo} points to a free pastry box</p>
              <p className="mt-2 font-body text-sm text-white/70">Earn 1 point for every ₹100.</p>
            </div>
          </div>
        </motion.div>

        {/* Quick stats */}
        <div className="grid grid-cols-2 gap-6 lg:col-span-2">
          {[
            { label: 'Orders placed', value: orders.length, icon: Package, to: '/track-order' },
            { label: 'Favourites saved', value: favorites.length, icon: Heart, to: '/favorites' },
          ].map(({ label, value, icon: Icon, to }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }}>
              <Link to={to} className="group flex h-full flex-col justify-between rounded-[32px] bg-white p-6 md:p-8 hover:shadow-xl transition-shadow">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-cream text-brand-terracotta">
                  <Icon size={20} />
                </span>
                <div className="mt-8">
                  <p className="font-heading text-6xl text-gray-900">{value}</p>
                  <p className="mt-1 flex items-center gap-1 font-body text-sm text-gray-500 group-hover:text-brand-blue transition-colors">
                    {label} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Favourites strip */}
      <section className="mt-12">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="font-heading text-3xl md:text-4xl text-gray-900">Your <em className="text-brand-blue">favourites</em></h2>
          <Link to="/favorites" className="font-body text-sm font-medium text-gray-900 border-b-2 border-gray-900 pb-0.5">See all</Link>
        </div>
        {favorites.length === 0 ? (
          <p className="rounded-3xl bg-white p-8 font-body text-gray-500">Tap the heart on anything in the menu and it shows up here.</p>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-3 hide-scrollbar snap-x">
            {favorites.map((fav, i) => (
              <motion.div
                key={fav._id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group w-60 shrink-0 snap-start rounded-3xl bg-white p-3"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <img src={fav.image} alt={fav.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="flex items-center justify-between gap-2 px-1 pt-3 pb-1">
                  <div className="min-w-0">
                    <p className="truncate font-heading text-lg text-gray-900">{fav.name}</p>
                    <p className="font-body text-sm text-gray-500">₹{fav.price}</p>
                  </div>
                  <button
                    onClick={() => addItem({ id: fav._id, name: fav.name, price: fav.price, image: fav.image })}
                    className="shrink-0 rounded-full bg-gray-900 px-4 py-2 font-body text-xs text-white hover:bg-brand-blue transition-colors"
                  >
                    Add
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Orders */}
      <section className="mt-12">
        <h2 className="mb-5 font-heading text-3xl md:text-4xl text-gray-900">Order <em className="text-brand-blue">history</em></h2>
        <div className="space-y-4">
          {orders.length === 0 && <p className="rounded-3xl bg-white p-8 font-body text-gray-500">No orders yet. Your first croissant is waiting.</p>}
          {orders.map((order, i) => (
            <motion.div
              key={order._id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-col md:flex-row md:items-center gap-5 rounded-[28px] bg-white p-5 md:p-6"
            >
              <div className="flex -space-x-4">
                {order.orderItems.slice(0, 3).map((item: any, j: number) => (
                  <img key={j} src={item.image} alt="" className="h-16 w-16 rounded-2xl border-4 border-white object-cover shadow-sm" />
                ))}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-heading text-xl text-gray-900">Order #{order._id.slice(-6)}</p>
                  <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-body text-xs font-semibold ${statusStyle[order.status] || 'bg-gray-100 text-gray-700'}`}>
                    {order.status === 'Delivered' ? <Check size={12} /> : <Truck size={12} />} {order.status}
                  </span>
                </div>
                <p className="mt-1 truncate font-body text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} · {order.orderItems.map((i: any) => i.name).join(', ')}
                </p>
              </div>
              <p className="font-heading text-2xl text-gray-900">₹{order.totalPrice}</p>
              <div className="flex gap-2">
                {order.status !== 'Delivered' ? (
                  <Link to="/track-order" className="flex items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 font-body text-sm text-white hover:bg-[#1a43bd] transition-colors">
                    <Truck size={15} /> Track
                  </Link>
                ) : (
                  <button onClick={() => reorder(order)} className="flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 font-body text-sm text-white hover:bg-brand-blue transition-colors">
                    <RotateCcw size={15} /> Re-order
                  </button>
                )}
                <button onClick={() => downloadInvoice(order)} aria-label="Download invoice" className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2.5 font-body text-sm text-gray-700 hover:border-gray-900 transition-colors">
                  <Download size={15} /> <span className="hidden sm:inline">Invoice</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
