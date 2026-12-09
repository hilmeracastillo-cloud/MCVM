import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion, type TargetAndTransition } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { WELCOME_MENU_TILES, type AppView, type Language } from '../data/mcvmData';
import { EditorialImage } from './EditorialImage';
import { WavingVenezuelaFlag } from './WavingVenezuelaFlag';

interface WelcomeMenuProps {
  lang: Language;
  darkMode: boolean;
  onNavigate: (view: AppView) => void;
}

const ORIGINAL_CAROUSEL_SLIDES = [
  {
    src: '/src/assets/mcvm/slides/banner01.jpg',
    position: 'object-center',
  },
  {
    src: '/src/assets/mcvm/slides/paris.jpg',
    position: 'object-[50%_42%]',
  },
  {
    src: '/src/assets/mcvm/posts/los-venezolanos-estan-comprometidos-con-devolver-la-democracia-a-su-patria.jpg',
    position: 'object-[50%_28%]',
  },
];

const TITLE_ENTRANCE_VARIANTS: TargetAndTransition[] = [
  { opacity: 0, y: -36, scale: 0.97 },
  { opacity: 0, x: -48, scale: 0.98 },
  { opacity: 0, x: 48, scale: 0.98 },
  { opacity: 0, scale: 0.9, y: -14 },
];

const BUTTON_ENTRANCE_VARIANTS: TargetAndTransition[] = [
  { opacity: 0, y: 42, scale: 0.94 },
  { opacity: 0, y: -38, scale: 0.94 },
  { opacity: 0, x: -46, rotate: -2.2, scale: 0.95 },
  { opacity: 0, x: 46, rotate: 2.2, scale: 0.95 },
  { opacity: 0, scale: 0.84, y: 18 },
  { opacity: 0, x: -34, y: 32, rotate: -2.5 },
  { opacity: 0, x: 34, y: 32, rotate: 2.5 },
  { opacity: 0, y: 28, rotate: 3, scale: 0.9 },
];

function pickRandomItem<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

function buildRandomizedButtonEntrances(count: number): TargetAndTransition[] {
  const pool = [...BUTTON_ENTRANCE_VARIANTS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return Array.from({ length: count }, (_, idx) => pool[idx % pool.length]);
}

export function WelcomeMenu({ lang, darkMode, onNavigate }: WelcomeMenuProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  // Generate fresh randomized entrance choreography on each mount of the Welcome Menu
  const entrancePlan = useMemo(
    () => ({
      titleInitial: pickRandomItem(TITLE_ENTRANCE_VARIANTS),
      buttonInitials: buildRandomizedButtonEntrances(WELCOME_MENU_TILES.length),
    }),
    []
  );

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % ORIGINAL_CAROUSEL_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const settledState: TargetAndTransition = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
  };

  return (
    <section
      aria-labelledby="welcome-heading"
      className="relative h-full w-full overflow-hidden flex flex-col"
    >
      {/* Animated Waving Venezuelan Flag Backdrop */}
      <WavingVenezuelaFlag darkMode={darkMode} />

      {/* Floating Foreground Content Container */}
      <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-5 lg:px-10 py-3 sm:py-4 flex flex-col">
        {/* Step 0: Floating Title Banner with randomized entrance */}
        <motion.div
          initial={prefersReducedMotion ? false : entrancePlan.titleInitial}
          animate={settledState}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="relative shrink-0 mb-3 sm:mb-4 rounded-xl overflow-hidden border border-white/50 dark:border-white/20 bg-[#101824] shadow-[0_12px_30px_rgba(6,12,24,0.38)] px-5 sm:px-8 py-4 sm:py-5 text-center"
        >
          {/* Vivid cross-fading original homepage slides */}
          {ORIGINAL_CAROUSEL_SLIDES.map((slide, idx) => (
            <img
              key={slide.src}
              src={slide.src}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              loading={idx === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 w-full h-full object-cover ${slide.position} transition-opacity duration-700 ease-out ${
                idx === slideIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}

          {/* Light, balanced scrim keeping photos bright while preserving crisp text contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/28 via-black/22 to-black/38"
          />

          <div className="relative z-10">
            <h1
              id="welcome-heading"
              className="font-editorial text-xl sm:text-2xl lg:text-[28px] font-semibold leading-tight tracking-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.75)]"
            >
              {lang === 'es'
                ? 'Movimiento Ciudadano Venezolanos en el Mundo'
                : 'Venezuelans in the World Civic Movement'}
            </h1>
            <p className="mt-1 text-sm sm:text-base font-medium text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.85)]">
              {lang === 'es'
                ? 'Juntos defendamos nuestros derechos en el mundo'
                : 'Together, let us defend our rights around the world'}
            </p>
          </div>
        </motion.div>

        {/* Steps 1..6: Sequential randomized entrance for each floating photographic button */}
        <div
          role="navigation"
          aria-label={lang === 'es' ? 'Menú principal fotográfico' : 'Photographic main menu'}
          className="flex-1 min-h-0 grid grid-cols-2 md:grid-cols-3 md:grid-rows-2 gap-3.5 sm:gap-4 content-center items-center"
        >
          {WELCOME_MENU_TILES.map((tile, idx) => (
            <motion.div
              key={tile.id}
              initial={prefersReducedMotion ? false : entrancePlan.buttonInitials[idx]}
              animate={settledState}
              transition={{
                duration: 0.48,
                delay: 0.24 + idx * 0.13,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-[132px] sm:h-[146px] md:h-full md:min-h-0 md:max-h-[220px]"
            >
              <button
                type="button"
                onClick={() => onNavigate(tile.id)}
                className="group relative w-full h-full overflow-hidden rounded-xl border border-t-white/65 border-l-white/40 border-r-black/35 border-b-black/60 bg-[#141B25] text-left flex flex-col justify-between shadow-[0_6px_0_rgba(8,14,28,0.65),0_18px_32px_-4px_rgba(4,9,20,0.62)] hover:shadow-[0_8px_0_rgba(8,14,28,0.62),0_24px_42px_-4px_rgba(4,9,20,0.72)] hover:-translate-y-1 active:translate-y-[3px] active:shadow-[0_2px_0_rgba(8,14,28,0.72),0_6px_14px_rgba(4,9,20,0.55)] transition-all duration-150 focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                {/* Authentic MCVM site photograph */}
                <EditorialImage
                  src={tile.image}
                  priority
                  alt={lang === 'es' ? tile.imageAlt : tile.imageAltEn}
                  fallbackTitle={lang === 'es' ? tile.title : tile.titleEn}
                  className={`absolute inset-0 w-full h-full object-cover ${tile.imagePosition || 'object-center'} transition-transform duration-300 ease-out group-hover:scale-[1.04]`}
                />

                {/* Measured contrast scrim ensuring >= 4.5:1 legibility */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080D15]/92 via-[#080D15]/40 to-[#080D15]/18 group-hover:from-[#0C1D38]/92 group-hover:via-[#080D15]/30 transition-colors duration-200"
                />

                {/* Inner 3D sculpted bevel sheen (top light edge + bottom dark recess) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_2px_2px_rgba(255,255,255,0.45),inset_1px_0_1px_rgba(255,255,255,0.22),inset_0_-4px_6px_rgba(0,0,0,0.58)]"
                />

                {/* Top-right arrow affordance */}
                <div className="relative z-10 px-3.5 pt-3 flex items-center justify-end">
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 rounded-md bg-white/18 backdrop-blur-xs text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-[#14181F]"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Bottom row: crisp title + full subtitle without ellipsis */}
                <div className="relative z-10 px-3.5 pb-3">
                  <h2 className="font-editorial text-base sm:text-lg lg:text-xl font-medium text-white leading-snug">
                    {lang === 'es' ? tile.title : tile.titleEn}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#D7DFEC] leading-snug">
                    {lang === 'es' ? tile.subtitle : tile.subtitleEn}
                  </p>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
