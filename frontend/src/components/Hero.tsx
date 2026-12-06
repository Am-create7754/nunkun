import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, WheatOff, Candy, Pause, Play } from 'lucide-react';

// Background clips, played one after another (Mixkit free licence). The photo reel
// below sits underneath and shows until the first clip can play.
const HERO_CLIPS = [
  'https://assets.mixkit.co/videos/42467/42467-720.mp4', // hands kneading dough
  'https://assets.mixkit.co/videos/50025/50025-720.mp4', // pastry chef at the oven
];

const reel = [
  { src: '/images/hero.jpg', caption: 'Morning light on the counter' },
  { src: '/images/croissants.jpg', caption: 'Three days of lamination' },
  { src: '/images/sourdough.jpg', caption: '48-hour sourdough' },
  { src: '/images/cinnamon-rolls.jpg', caption: 'Swirled by hand' },
  { src: '/images/macarons.jpg', caption: 'Real pistachio, nothing else' },
];
const SHOT_MS = 5000;

const promises = [
  { label: 'No refined maida', icon: WheatOff },
  { label: 'No white sugar', icon: Candy },
  { label: 'Vegan options daily', icon: Leaf },
];

// Circular "fresh from the oven" sticker with text running round the edge
function OvenSticker() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
      className="w-24 h-24 md:w-32 md:h-32"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-lg">
        <defs>
          <path id="sticker-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="#C96B4B" />
        <text fill="#F7F3EA" fontSize="11" fontFamily="Poppins, sans-serif" fontWeight="600" letterSpacing="3.2">
          <textPath href="#sticker-circle">FRESH OUT AT 7 AM · EVERY DAY ·</textPath>
        </text>
        <text x="60" y="69" textAnchor="middle" fill="#F7F3EA" fontSize="28" fontFamily="'Playfair Display', serif">✦</text>
      </svg>
    </motion.div>
  );
}

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasVideo, setHasVideo] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [shot, setShot] = useState(0);
  const [clip, setClip] = useState(0);

  // As the page scrolls, the hero card shrinks away and the copy drifts up
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Advance the photo reel while it is the thing on screen
  useEffect(() => {
    if (hasVideo || !playing) return;
    const t = setInterval(() => setShot(s => (s + 1) % reel.length), SHOT_MS);
    return () => clearInterval(t);
  }, [hasVideo, playing]);

  // Respect reduced-motion: start paused
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  const togglePlay = () => {
    const next = !playing;
    setPlaying(next);
    if (videoRef.current) {
      if (next) videoRef.current.play().catch(() => {});
      else videoRef.current.pause();
    }
  };

  return (
    <section ref={sectionRef} className="w-full px-3 md:px-6 pt-3 md:pt-4">
      <motion.div
        style={{ scale: cardScale }}
        className="relative w-full h-[calc(100svh-120px)] min-h-[600px] max-h-[920px] overflow-hidden rounded-[28px] md:rounded-[40px] bg-gray-900 origin-top"
      >
        {/* Photo reel (always underneath, so there is never a blank frame) */}
        <AnimatePresence initial={false}>
          <motion.div
            key={shot}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          >
            <motion.img
              src={reel[shot].src}
              alt=""
              className="h-full w-full object-cover"
              initial={{ scale: 1.15, x: shot % 2 ? '-2%' : '2%' }}
              animate={playing ? { scale: 1.02, x: '0%' } : {}}
              transition={{ duration: SHOT_MS / 1000 + 1.4, ease: 'linear' }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Real video, faded in only once it can play */}
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${hasVideo ? 'opacity-100' : 'opacity-0'}`}
          src={HERO_CLIPS[clip]}
          autoPlay
          muted
          playsInline
          onEnded={() => setClip(c => (c + 1) % HERO_CLIPS.length)}
          preload="auto"
          onCanPlay={() => setHasVideo(true)}
          onError={() => setHasVideo(false)}
          aria-hidden="true"
        />

        {/* Grade: darker on the left/bottom so the type always reads */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        <div
          className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27160%27 height=%27160%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%272%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")' }}
        />

        {/* Copy */}
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="relative z-10 flex h-full flex-col justify-end md:justify-center px-6 pb-28 md:pb-0 md:px-16 lg:px-24 max-w-[1400px] mx-auto"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-4 py-1.5 font-body text-[12px] md:text-[13px] text-white/90"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Plant-forward bakery · Lodhi Estate, Delhi
          </motion.p>

          <h1 className="mt-5 font-heading text-white text-[54px] leading-[0.95] sm:text-7xl md:text-8xl xl:text-[124px] tracking-tight">
            {['Where salt', 'meets'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}{i === 1 && (
                    <em className="text-brand-clay"> sugar.</em>
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-6 max-w-lg font-body text-base md:text-xl leading-relaxed text-white/80"
          >
            Slow-fermented breads and honest pastries, baked without the white nonsense.
            Order for tomorrow morning, or design a cake that's entirely yours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="mt-8 flex flex-col sm:flex-row gap-3"
          >
            <Link
              to="/menu"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-body font-medium text-gray-900 shadow-xl hover:bg-brand-cream transition-colors"
            >
              Explore the menu
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/menu?custom=1"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 backdrop-blur-md px-7 py-4 font-body font-medium text-white hover:bg-white/20 transition-colors"
            >
              Design a custom cake
            </Link>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.05 }}
            className="mt-8 hidden sm:flex flex-wrap gap-x-6 gap-y-3"
          >
            {promises.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-2 font-body text-sm text-white/80">
                <Icon size={16} strokeWidth={1.75} className="text-brand-clay" />
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Sticker */}
        <div className="absolute top-5 right-5 md:top-10 md:right-10 z-10">
          <OvenSticker />
        </div>

        {/* Bottom bar: reel caption + progress, today's pick, play/pause */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5 md:p-8">
          <div className="hidden md:block min-w-0">
            {!hasVideo && (
              <>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={shot}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.4 }}
                    className="font-heading italic text-white/90 text-lg mb-3"
                  >
                    {reel[shot].caption}
                  </motion.p>
                </AnimatePresence>
                <div className="flex gap-1.5">
                  {reel.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setShot(i)}
                      aria-label={`Show shot ${i + 1}`}
                      className="relative h-1 w-10 overflow-hidden rounded-full bg-white/25"
                    >
                      {i === shot && (
                        <motion.span
                          key={`${shot}-${playing}`}
                          className="absolute inset-y-0 left-0 bg-white"
                          initial={{ width: '0%' }}
                          animate={{ width: playing ? '100%' : '0%' }}
                          transition={{ duration: playing ? SHOT_MS / 1000 : 0, ease: 'linear' }}
                        />
                      )}
                      {i < shot && <span className="absolute inset-0 bg-white/70" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="flex items-end gap-3 ml-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <Link
                to="/menu"
                className="hidden sm:flex items-center gap-3 rounded-2xl bg-white/90 backdrop-blur-md p-2.5 pr-5 shadow-xl hover:bg-white transition-colors"
              >
                <img src="/images/croissant-single.jpg" alt="" className="h-14 w-14 rounded-xl object-cover" />
                <div>
                  <p className="font-body text-[10px] font-bold uppercase tracking-widest text-brand-terracotta">Today's pick</p>
                  <p className="font-heading text-base leading-tight text-gray-900">Classic Butter Croissant</p>
                  <p className="font-body text-xs text-gray-500">₹190 · order for tomorrow</p>
                </div>
              </Link>
            </motion.div>
            <button
              onClick={togglePlay}
              aria-label={playing ? 'Pause background' : 'Play background'}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-black/30 backdrop-blur-md text-white hover:bg-black/50 transition-colors"
            >
              {playing ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
