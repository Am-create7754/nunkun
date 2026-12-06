import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';

const steps = [
  { title: 'The starter wakes up', time: '9 PM', text: 'Our sourdough mother is fed with stone-ground flour and left to bubble overnight.', image: '/images/sourdough.jpg' },
  { title: 'Folded by hand', time: '4 AM', text: 'Butter and dough, folded again and again. Three days of patience in every layer.', image: '/images/croissants.jpg' },
  { title: 'Into the oven', time: '6 AM', text: 'Deck ovens at full heat. The bakery starts to smell like Sunday morning.', image: '/images/cinnamon-rolls.jpg' },
  { title: 'Out to you', time: '7 AM', text: 'Still warm, boxed up, and on its way across Delhi before your first meeting.', image: '/images/hero.jpg' },
];

// Pinned image that changes as you scroll through the night-to-morning steps
export default function HowItsMade() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] });

  useMotionValueEvent(scrollYProgress, 'change', v => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length))));
  });

  return (
    <section ref={ref} className="w-full max-w-[1400px] mx-auto px-4 md:px-12 py-16 md:py-24">
      <div className="mb-12 md:mb-16 max-w-2xl">
        <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-brand-terracotta mb-3">While Delhi sleeps</p>
        <h2 className="font-heading text-5xl md:text-6xl leading-[1.05] text-gray-900">
          From 9 PM to <em className="text-brand-blue">your door.</em>
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-20">
        {/* Pinned visual */}
        <div className="hidden lg:block">
          <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[32px] bg-gray-900 shadow-2xl">
            <AnimatePresence mode="popLayout">
              <motion.img
                key={active}
                src={steps[active].image}
                alt=""
                initial={{ opacity: 0, scale: 1.12 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between text-white">
              <motion.p key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="font-heading italic text-6xl">
                {steps[active].time}
              </motion.p>
              <p className="font-body text-sm text-white/70">{active + 1} / {steps.length}</p>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-6 lg:space-y-0">
          {steps.map((s, i) => (
            <div key={s.title} className="lg:min-h-[70vh] flex items-center">
              <motion.div
                animate={{ opacity: active === i ? 1 : 0.3 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                <img src={s.image} alt="" className="lg:hidden mb-5 aspect-[16/10] w-full rounded-3xl object-cover" />
                <p className="font-body text-sm font-bold tracking-widest text-brand-terracotta">{s.time}</p>
                <h3 className="mt-2 font-heading text-4xl md:text-5xl text-gray-900">{s.title}</h3>
                <p className="mt-4 max-w-md font-body text-lg leading-relaxed text-gray-600">{s.text}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
