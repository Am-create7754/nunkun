import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const steps = [
  { n: '1', title: 'Pick tiers & shape', text: 'One to three tiers. Round, square or heart.' },
  { n: '2', title: 'Choose flavour & toppings', text: 'Pistachio rose, matcha, coffee caramel and more.' },
  { n: '3', title: 'We bake it for your date', text: 'Fresh, to order, delivered the morning you need it.' },
];

export default function CustomCakeCTA() {
  return (
    <section id="custom" className="w-full px-3 md:px-6 py-16 md:py-24">
      <div className="relative overflow-hidden rounded-[28px] md:rounded-[40px] bg-gray-900 text-white">
        <div className="grid lg:grid-cols-2">
          <div className="p-8 md:p-16 lg:p-20 relative z-10">
            <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-brand-clay mb-3">Custom cakes</p>
            <h2 className="font-heading text-5xl md:text-6xl leading-[1.05]">
              Your cake, <em className="text-brand-clay">your rules.</em>
            </h2>
            <p className="mt-5 max-w-md font-body text-lg text-white/70">
              Build it in under a minute and see the price change as you go.
            </p>

            <ol className="mt-10 space-y-6">
              {steps.map((s, i) => (
                <motion.li
                  key={s.n}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="flex gap-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 font-heading italic text-lg">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl">{s.title}</h3>
                    <p className="font-body text-[15px] text-white/60">{s.text}</p>
                  </div>
                </motion.li>
              ))}
            </ol>

            <Link
              to="/menu?custom=1"
              className="group mt-12 inline-flex items-center gap-2 rounded-full bg-brand-clay px-7 py-4 font-body font-medium text-white hover:bg-brand-terracotta transition-colors"
            >
              Start designing · from ₹1,200
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Photo collage */}
          <div className="relative min-h-[380px] lg:min-h-full">
            <motion.img
              initial={{ opacity: 0, rotate: 0 }}
              whileInView={{ opacity: 1, rotate: -4 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              src="/images/brownies.jpg"
              alt="Fudge brownies"
              className="absolute left-[8%] top-[10%] w-[55%] aspect-[4/5] object-cover rounded-3xl shadow-2xl"
            />
            <motion.img
              initial={{ opacity: 0, rotate: 0 }}
              whileInView={{ opacity: 1, rotate: 5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              src="/images/macarons.jpg"
              alt="Pistachio macarons"
              className="absolute right-[6%] bottom-[8%] w-[50%] aspect-square object-cover rounded-3xl shadow-2xl border-4 border-gray-900"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
