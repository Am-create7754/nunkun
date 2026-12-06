import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

// Closing call to action: giant type that slides sideways as you scroll past
export default function BigCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x1 = useTransform(scrollYProgress, [0, 1], ['5%', '-25%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-25%', '5%']);

  return (
    <section ref={ref} className="relative overflow-hidden py-20 md:py-32">
      <motion.p style={{ x: x1 }} className="whitespace-nowrap font-heading italic text-[22vw] md:text-[16vw] leading-none text-gray-900">
        Hungry yet? Hungry yet?
      </motion.p>
      <motion.p style={{ x: x2 }} className="whitespace-nowrap font-heading text-[22vw] md:text-[16vw] leading-none text-brand-blue/15">
        Salt · Sugar · Salt · Sugar
      </motion.p>

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div whileHover={{ scale: 1.06, rotate: -3 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/menu"
            className="flex h-40 w-40 md:h-52 md:w-52 flex-col items-center justify-center rounded-full bg-brand-terracotta text-white shadow-2xl hover:bg-brand-blue transition-colors"
          >
            <ArrowUpRight size={36} strokeWidth={1.5} />
            <span className="mt-1 font-heading italic text-2xl md:text-3xl">Order now</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
