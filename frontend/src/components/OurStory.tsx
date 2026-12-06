import { motion } from 'framer-motion';

const pillars = [
  { n: '01', title: 'A clean slate', text: 'No processed white sugar, no refined maida, no artificial additives. Kind to bodies and the planet.' },
  { n: '02', title: 'The luxury of time', text: 'Naturally fermented breads and doughs rested overnight, the old-school way.' },
  { n: '03', title: 'Whole, diverse flours', text: 'Black wheat, oats and millets, with sweetness from fruit, dates and jaggery.' },
];

// The twin Himalayan peaks the bakery is named after: Nun (salt) and Kun (sugar)
function TwinPeaks() {
  return (
    <svg viewBox="0 0 520 300" className="w-full h-auto" role="img" aria-label="The twin peaks Nun and Kun">
      <circle cx="400" cy="70" r="34" fill="#D08A63" opacity="0.35" />
      {/* Nun */}
      <motion.g initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
        <path d="M20 280 L190 60 L360 280 Z" fill="#1F4ED8" />
        <path d="M190 60 L150 112 L170 104 L188 122 L205 102 L228 110 Z" fill="#F7F3EA" />
        <text x="190" y="250" textAnchor="middle" fill="#F7F3EA" fontFamily="'Playfair Display', serif" fontStyle="italic" fontSize="30">Nun</text>
        <text x="190" y="270" textAnchor="middle" fill="#F7F3EA" fontFamily="Poppins, sans-serif" fontSize="11" letterSpacing="4" opacity="0.8">SALT</text>
      </motion.g>
      {/* Kun */}
      <motion.g initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.15 }}>
        <path d="M200 280 L345 95 L500 280 Z" fill="#C96B4B" />
        <path d="M345 95 L312 137 L330 131 L344 146 L360 128 L378 134 Z" fill="#F7F3EA" />
        <text x="350" y="250" textAnchor="middle" fill="#F7F3EA" fontFamily="'Playfair Display', serif" fontStyle="italic" fontSize="30">Kun</text>
        <text x="350" y="270" textAnchor="middle" fill="#F7F3EA" fontFamily="Poppins, sans-serif" fontSize="11" letterSpacing="4" opacity="0.8">SUGAR</text>
      </motion.g>
      <line x1="0" y1="280" x2="520" y2="280" stroke="#1F2937" strokeWidth="2" />
    </svg>
  );
}

export default function OurStory() {
  return (
    <section id="story" className="w-full max-w-[1400px] mx-auto px-4 md:px-12 py-8 md:py-16">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[32px] bg-[#EFEAE0] p-6 md:p-12"
        >
          <TwinPeaks />
          <p className="mt-6 font-body text-sm text-gray-600 text-center">Two peaks, side by side in Kargil.</p>
        </motion.div>

        <div>
          <p className="font-body text-sm font-bold uppercase tracking-[0.2em] text-brand-terracotta mb-3">Our story</p>
          <h2 className="font-heading text-5xl md:text-6xl leading-[1.05] text-gray-900">
            Balance is the <em className="text-brand-blue">whole recipe.</em>
          </h2>
          <p className="mt-6 font-body text-lg leading-relaxed text-gray-700">
            In Kargil, <em className="font-heading">Nun</em> means salt and <em className="font-heading">Kun</em> means sugar.
            Every great flavour needs a little of both, and that balance is the heartbeat of everything we bake.
          </p>
          <p className="mt-4 font-body text-lg leading-relaxed text-gray-700">
            We started with one rebellious question: <strong className="text-gray-900">why does indulgence have to mean guilty?</strong>
          </p>

          <div className="mt-10 divide-y divide-gray-900/10 border-y border-gray-900/10">
            {pillars.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-6 py-5"
              >
                <span className="font-heading italic text-2xl text-brand-terracotta w-10 shrink-0">{p.n}</span>
                <div>
                  <h3 className="font-heading text-xl text-gray-900">{p.title}</h3>
                  <p className="mt-1 font-body text-[15px] text-gray-600">{p.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
