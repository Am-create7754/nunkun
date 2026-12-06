import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Brand intro shown once per browser session, then a curtain lifts off the page
export default function Preloader() {
  const [show, setShow] = useState(() => {
    try { return !sessionStorage.getItem('nk_intro'); } catch { return false; }
  });

  useEffect(() => {
    if (!show) return;
    try { sessionStorage.setItem('nk_intro', '1'); } catch { /* ignore */ }
    const t = setTimeout(() => setShow(false), 2100);
    return () => clearTimeout(t);
  }, [show]);

  const letters = 'Nun·Kun'.split('');

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-brand-blue"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex overflow-hidden pb-2">
            {letters.map((ch, i) => (
              <motion.span
                key={i}
                className="font-heading italic font-bold text-white text-7xl md:text-9xl"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            ))}
          </div>
          <motion.p
            className="mt-4 font-body text-sm uppercase tracking-[0.4em] text-white/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            Salt · Sugar · Delhi
          </motion.p>
          <motion.div
            className="absolute bottom-16 h-[2px] w-48 origin-left bg-white/80"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.7, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
