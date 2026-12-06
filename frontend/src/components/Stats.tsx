import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

const stats = [
  { value: 48, suffix: ' hrs', label: 'Sourdough fermentation' },
  { value: 3, suffix: ' days', label: 'To laminate one croissant' },
  { value: 0, suffix: ' g', label: 'Refined sugar or maida' },
  { value: 7, suffix: ' AM', label: 'First batch out, every day' },
];

// Number that counts up the first time it scrolls into view
function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: v => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);

  return <span ref={ref}>{n}<span className="text-brand-terracotta">{suffix}</span></span>;
}

export default function Stats() {
  return (
    <section className="w-full max-w-[1400px] mx-auto px-4 md:px-12 pt-16 md:pt-24">
      <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-gray-900/10">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`py-8 md:py-12 px-2 md:px-8 text-center lg:text-left ${i % 2 ? 'border-l' : ''} ${i === 2 ? 'lg:border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''} border-gray-900/10`}
          >
            <p className="font-heading text-5xl md:text-7xl text-gray-900 tracking-tight">
              <CountUp to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 font-body text-sm md:text-base text-gray-600">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
