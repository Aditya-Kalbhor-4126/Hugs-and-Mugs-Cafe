import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Navigation, Star } from 'lucide-react';
import { CAFE_INFO, HERO_MEDIA, getWhatsAppUrl } from '../data/cafeData';
import CloudLayer from './CloudLayer';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const introInView = useInView(sectionRef);
  const progress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    restDelta: 0.001,
  });

  const photoScale = useTransform(
    progress,
    [0, 0.5, 0.8, 1],
    reducedMotion ? [1, 1, 1, 1] : [1, 1, 1.2, 1.2]
  );
  const overlayOpacity = useTransform(
    progress,
    [0, 0.2, 0.5, 0.8, 1],
    reducedMotion ? [0.82, 0.82, 0.82, 0.82, 0.82] : [0, 0.02, 0.12, 0.82, 0.82]
  );
  const creamCoverOpacity = useTransform(
    progress,
    [0, 0.1, 0.45],
    reducedMotion ? [0, 0, 0] : [1, 1, 0]
  );
  const earlyOpacity = useTransform(
    progress,
    [0, 0.16, 0.2, 0.27],
    reducedMotion ? [0, 0, 0, 0] : [1, 1, 0.5, 0]
  );
  const earlyVisibility = useTransform(
    progress,
    [0, 0.25, 0.27],
    reducedMotion ? ['hidden', 'hidden', 'hidden'] : ['visible', 'visible', 'hidden']
  );
  const skipOpacity = useTransform(
    progress,
    [0, 0.1, 0.15],
    reducedMotion ? [1, 1, 1] : [0, 0, 1]
  );
  const skipVisibility = useTransform(
    progress,
    [0, 0.1],
    reducedMotion ? ['visible', 'visible'] : ['hidden', 'visible']
  );
  const mainCopyOpacity = useTransform(
    progress,
    [0.48, 0.56, 0.8, 0.88],
    reducedMotion ? [1, 1, 1, 1] : [0, 1, 1, 1]
  );
  const mainCopyVisibility = useTransform(
    progress,
    [0.48, 0.5],
    reducedMotion ? ['visible', 'visible'] : ['hidden', 'visible']
  );
  const actionsOpacity = useTransform(
    progress,
    [0.78, 0.9, 1],
    reducedMotion ? [1, 1, 1] : [0, 1, 1]
  );
  const actionsVisibility = useTransform(
    progress,
    [0.78, 0.8],
    reducedMotion ? ['visible', 'visible'] : ['hidden', 'visible']
  );

  const waHref = getWhatsAppUrl(
    "Hi Hugs & Mugs! I'd like to reserve a table at the Sector 9, Ulwe cafe."
  );

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="Hugs & Mugs Ulwe Introduction"
        className={`relative bg-cream ${
          reducedMotion
            ? 'min-h-[calc(100svh-62px)] md:min-h-[calc(100svh-74px)]'
            : 'h-[220svh] md:h-[300svh]'
        }`}
      >
        <div
          className={`relative overflow-hidden bg-slate ${
            reducedMotion
              ? 'min-h-[calc(100svh-62px)] md:min-h-[calc(100svh-74px)]'
              : 'sticky top-[62px] md:top-[74px] h-[calc(100svh-62px)] md:h-[calc(100svh-74px)]'
          }`}
        >
          {/* The source stays full-frame on phones so both the sign and doors remain visible. */}
          <motion.img
            src={HERO_MEDIA.desktop.src}
            alt={HERO_MEDIA.desktop.alt}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-contain lg:object-cover"
            style={{
              objectPosition: '50% 20%',
              scale: photoScale,
              transformOrigin: '68% 60%',
            }}
          />

          {/* Darkens gradually as the camera moves toward the entrance. */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(96deg,rgba(40,46,52,0.94)_0%,rgba(40,46,52,0.68)_52%,rgba(40,46,52,0.3)_100%)]"
            style={{ opacity: overlayOpacity }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#282F33]/65 to-transparent"
            style={{ opacity: overlayOpacity }}
          />

          {!reducedMotion && (
            <>
              <motion.div
                aria-hidden="true"
                className="absolute inset-0 z-[1] bg-[#F6EFE4] opacity-100"
                style={{ opacity: creamCoverOpacity }}
              />
              <CloudLayer progress={progress} kind="mist" isActive={introInView} />
              <CloudLayer progress={progress} kind="left" isActive={introInView} />
              <CloudLayer progress={progress} kind="right" isActive={introInView} />
            </>
          )}

          {!reducedMotion && (
            <motion.div
              className="absolute inset-0 z-20 flex flex-col items-center justify-center px-5 text-center text-coffee"
              style={{ opacity: earlyOpacity, visibility: earlyVisibility }}
            >
              <p className="font-display text-[28px] sm:text-[34px] font-medium tracking-[-0.02em]">
                Hugs &amp; Mugs · Ulwe
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em]">
                <span aria-hidden="true" className="h-5 w-px bg-coffee/50" />
                Scroll
              </span>
            </motion.div>
          )}

          <motion.a
            href="#about"
            className="absolute right-4 top-4 z-30 rounded-full border border-white/70 bg-cream/95 px-3.5 py-2 text-[12px] font-semibold text-coffee shadow-warm transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            style={{ opacity: skipOpacity, visibility: skipVisibility }}
          >
            Skip intro
          </motion.a>

          {/* Main hero content remains real, selectable HTML text. */}
          <div
            className={`relative z-10 flex items-end ${
              reducedMotion
                ? 'min-h-[calc(100svh-62px)] md:min-h-[calc(100svh-74px)]'
                : 'min-h-full'
            }`}
          >
            <div className="max-w-container mx-auto w-full px-5 pb-[calc(76px+env(safe-area-inset-bottom))] pt-20 sm:px-8 md:px-8 md:pb-16 lg:px-12 lg:pb-20">
              <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                <motion.div
                  className="max-w-[650px]"
                  style={{ opacity: mainCopyOpacity, visibility: mainCopyVisibility }}
                >
                  <p
                    className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber sm:mb-5 sm:text-[12px]"
                    style={{ color: '#D0AB66' }}
                  >
                    {CAFE_INFO.eyebrowTagline}
                  </p>

                  <h1 className="font-display text-[36px] font-medium leading-[1.06] tracking-[-0.025em] text-white sm:text-[52px] lg:text-[62px]">
                    Pouring warmth in a cup since 2014.
                  </h1>

                  <p className="mt-3 font-display text-[20px] font-normal italic leading-[1.3] tracking-[-0.01em] text-white sm:mt-3.5 sm:text-[25px] lg:text-[28px]">
                    Visit us for a hug in every mug!
                  </p>

                  <motion.div
                    style={{ opacity: actionsOpacity, visibility: actionsVisibility }}
                  >
                    <p className="mt-3.5 max-w-[520px] text-[15px] leading-[1.55] text-white/85 sm:mt-4 sm:text-[17px]">
                      Specialty brews, hearty plates, and handcrafted shakes — served on
                      Sector 9&apos;s corner patio at Bhagwati Imperia.
                    </p>

                    <div className="mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-3.5">
                      <Link
                        to="/menu"
                        className="group inline-flex h-12 items-center justify-center gap-2 rounded-btn bg-brick px-7 text-[14.5px] font-semibold tracking-[0.01em] text-white shadow-warm transition-all duration-200 hover:bg-brick-hover active:scale-[0.98]"
                      >
                        View menu
                        <ArrowRight
                          className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-1"
                          strokeWidth={1.8}
                        />
                      </Link>
                      <a
                        href={CAFE_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-btn border border-white px-7 text-[14.5px] font-semibold text-white transition-all duration-200 hover:bg-white/15 active:scale-[0.98]"
                      >
                        <Navigation className="h-4 w-4 text-white" strokeWidth={1.75} />
                        Get directions
                      </a>
                    </div>

                    <p className="mt-3.5 text-[12px] text-white/85 sm:mt-4 sm:text-[12.5px]">
                      Looking to book a table?{' '}
                      <a
                        href={CAFE_INFO.googleReserveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/85 underline decoration-white/70 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-white"
                      >
                        Reserve via Google
                      </a>
                      {' · '}
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/85 underline decoration-white/70 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-white"
                      >
                        WhatsApp us
                      </a>
                    </p>
                  </motion.div>
                </motion.div>

                <motion.div
                  className="shrink-0 border-t border-white/40 pt-4 lg:border-l lg:border-t-0 lg:pb-1 lg:pl-7 lg:pt-0 lg:text-right"
                  style={{ opacity: actionsOpacity, visibility: actionsVisibility }}
                >
                  <div className="inline-flex items-center gap-1.5 text-white/85">
                    <Star className="h-4 w-4" fill="#FBBC04" color="#FBBC04" />
                    <span className="text-[16px] font-semibold text-white tabular-nums-lining">
                      {CAFE_INFO.googleRating}
                    </span>
                    <span className="text-[12px] text-white/85 tabular-nums-lining sm:text-[13.5px]">
                      · {CAFE_INFO.googleReviewCount} Google reviews
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] text-white/85 tabular-nums-lining">
                    {CAFE_INFO.hoursSummary}
                  </p>
                  <p className="mt-0.5 text-[12px] text-white/85">
                    Sector 9, Ulwe · Navi Mumbai
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="awning-stripe-rule" aria-hidden="true" />
    </>
  );
}
