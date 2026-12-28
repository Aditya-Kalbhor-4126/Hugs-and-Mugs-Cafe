import { useRef, useSyncExternalStore } from 'react';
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

const DESKTOP_QUERY = '(min-width: 768px)';

function subscribeToDesktopBreakpoint(onChange: () => void) {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function getIsDesktop() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function subscribeToViewport(onChange: () => void) {
  window.addEventListener('resize', onChange);
  return () => window.removeEventListener('resize', onChange);
}

function getViewportSnapshot() {
  return `${window.innerWidth}:${window.innerHeight}`;
}

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function easeRange(value: number, start: number, end: number) {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

function interpolate(value: number, stops: number[], values: number[]) {
  if (value <= stops[0]) return values[0];
  for (let index = 1; index < stops.length; index += 1) {
    if (value <= stops[index]) {
      const amount = (value - stops[index - 1]) / (stops[index] - stops[index - 1]);
      return values[index - 1] + (values[index] - values[index - 1]) * amount;
    }
  }
  return values[values.length - 1];
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const isDesktop = useSyncExternalStore(
    subscribeToDesktopBreakpoint,
    getIsDesktop,
    () => false
  );
  const viewportSnapshot = useSyncExternalStore(
    subscribeToViewport,
    getViewportSnapshot,
    () => '1440:900'
  );
  const [viewportWidth, viewportHeight] = viewportSnapshot.split(':').map(Number);
  const isLandscape = viewportWidth > viewportHeight;
  const currentIntroEnd = isDesktop ? 0.5 : 3 / 7;
  const sceneHeight = Math.max(1, viewportHeight - (isDesktop ? 74 : 62));
  const photoFrameWidth = Math.max(viewportWidth, viewportHeight * 1.5);
  const photoFrameHeight = photoFrameWidth / 1.5;
  const doorwayWidthAtZoom = photoFrameWidth * 0.076 * 2.2;
  const doorwayHeightAtZoom = photoFrameHeight * 0.2827 * 2.2;
  const wideDoorwayInsets = [
    (Math.max(0, (sceneHeight - doorwayHeightAtZoom) / 2) / sceneHeight) * 100,
    (Math.max(0, (viewportWidth - doorwayWidthAtZoom) / 2) / viewportWidth) * 100,
    (Math.max(0, (sceneHeight - doorwayHeightAtZoom) / 2) / sceneHeight) * 100,
    (Math.max(0, (viewportWidth - doorwayWidthAtZoom) / 2) / viewportWidth) * 100,
  ];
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
  const introProgress = useTransform(progress, (value) => clamp(value / currentIntroEnd));
  const getSequenceProgress = (value: number) =>
    clamp((value - currentIntroEnd) / (1 - currentIntroEnd));

  const photoScale = useTransform(progress, (value) => {
    const intro = clamp(value / currentIntroEnd);
    if (reducedMotion) return 1;
    if (value <= currentIntroEnd) {
      return interpolate(intro, [0, 0.5, 0.8, 1], [1, 1, 1.2, 1.2]);
    }
    return 1.2 + easeRange(getSequenceProgress(value), 0.05, 0.38);
  });
  const photoX = useTransform(progress, (value) => {
    if (reducedMotion || value <= currentIntroEnd) return '0%';
    return `${-21 * easeRange(getSequenceProgress(value), 0.05, 0.38)}%`;
  });
  const photoY = useTransform(progress, (value) => {
    if (reducedMotion || value <= currentIntroEnd) return '0%';
    return `${-10.5 * easeRange(getSequenceProgress(value), 0.05, 0.38)}%`;
  });
  const overlayOpacity = useTransform(progress, (value) => {
    if (reducedMotion) return 0.82;
    const introOpacity = interpolate(
      clamp(value / currentIntroEnd),
      [0, 0.2, 0.5, 0.8, 1],
      [0, 0.02, 0.12, 0.82, 0.82]
    );
    const fade = value <= currentIntroEnd ? 1 : 1 - easeRange(getSequenceProgress(value), 0, 0.12);
    return introOpacity * fade;
  });
  const creamCoverOpacity = useTransform(progress, (value) => {
    if (reducedMotion) return 0;
    return interpolate(clamp(value / currentIntroEnd), [0.1, 0.45], [1, 0]);
  });
  const earlyOpacity = useTransform(progress, (value) => {
    if (reducedMotion) return 0;
    return interpolate(
      clamp(value / currentIntroEnd),
      [0, 0.16, 0.2, 0.27],
      [1, 1, 0.5, 0]
    );
  });
  const earlyVisibility = useTransform(progress, (value) =>
    reducedMotion || value / currentIntroEnd >= 0.27 ? 'hidden' : 'visible'
  );
  const skipOpacity = useTransform(progress, (value) =>
    reducedMotion
      ? 1
      : interpolate(clamp(value / currentIntroEnd), [0, 0.1, 0.15], [0, 0, 1])
  );
  const skipVisibility = useTransform(progress, (value) =>
    reducedMotion || value / currentIntroEnd >= 0.1 ? 'visible' : 'hidden'
  );
  const mainCopyOpacity = useTransform(progress, (value) => {
    if (reducedMotion) return 1;
    const introOpacity = interpolate(
      clamp(value / currentIntroEnd),
      [0.48, 0.56, 0.8, 0.88],
      [0, 1, 1, 1]
    );
    const fade = value <= currentIntroEnd ? 1 : 1 - easeRange(getSequenceProgress(value), 0, 0.12);
    return introOpacity * fade;
  });
  const mainCopyVisibility = useTransform(progress, (value) =>
    reducedMotion || value / currentIntroEnd >= 0.49 ? 'visible' : 'hidden'
  );
  const actionsOpacity = useTransform(progress, (value) => {
    if (reducedMotion) return 1;
    const introOpacity = interpolate(
      clamp(value / currentIntroEnd),
      [0.78, 0.9, 1],
      [0, 1, 1]
    );
    const fade = value <= currentIntroEnd ? 1 : 1 - easeRange(getSequenceProgress(value), 0, 0.12);
    return introOpacity * fade;
  });
  const actionsVisibility = useTransform(progress, (value) => {
    if (reducedMotion) return 'visible';
    const isRevealed = value / currentIntroEnd >= 0.79;
    const isFadingOut = value > currentIntroEnd && getSequenceProgress(value) >= 0.12;
    return isRevealed && !isFadingOut ? 'visible' : 'hidden';
  });

  const leftDoorRotation = useTransform(progress, (value) =>
    reducedMotion ? 0 : 98 * easeRange(getSequenceProgress(value), 0.24, 0.52)
  );
  const rightDoorRotation = useTransform(progress, (value) =>
    reducedMotion ? 0 : -98 * easeRange(getSequenceProgress(value), 0.27, 0.55)
  );
  const leftDoorShade = useTransform(progress, (value) =>
    reducedMotion ? 0 : 0.28 * easeRange(getSequenceProgress(value), 0.24, 0.64)
  );
  const rightDoorShade = useTransform(progress, (value) =>
    reducedMotion ? 0 : 0.28 * easeRange(getSequenceProgress(value), 0.27, 0.67)
  );
  const doorEdgeOpacity = useTransform(progress, (value) =>
    reducedMotion ? 0 : 0.82 * easeRange(getSequenceProgress(value), 0.2, 0.48)
  );
  const warmSpillOpacity = useTransform(progress, (value) => {
    if (reducedMotion) return 0;
    const open = easeRange(getSequenceProgress(value), 0.2, 0.62);
    const leave = 1 - easeRange(getSequenceProgress(value), 0.68, 0.8);
    return open * leave * 0.72;
  });
  const facadeOpacity = useTransform(progress, (value) =>
    reducedMotion ? 1 : 1 - easeRange(getSequenceProgress(value), 0.68, 0.79)
  );
  const interiorClip = useTransform(progress, () => {
    return reducedMotion
      ? 'inset(46.33% 25.24% 25.4% 67.16%)'
      : 'inset(46.05% 25.04% 25.12% 66.96%)';
  });
  const doorwayInteriorOpacity = useTransform(progress, (value) =>
    reducedMotion || value <= currentIntroEnd
      ? 0
      : easeRange(getSequenceProgress(value), 0, 0.04) *
        (1 - easeRange(getSequenceProgress(value), 0.68, 0.79))
  );
  const interiorWideOpacity = useTransform(progress, (value) =>
    reducedMotion ? 0 : easeRange(getSequenceProgress(value), 0.68, 0.79)
  );
  const interiorWideClip = useTransform(progress, (value) => {
    const reveal = reducedMotion ? 0 : easeRange(getSequenceProgress(value), 0.68, 0.94);
    const [top, right, bottom, left] = wideDoorwayInsets.map((inset) => inset * (1 - reveal));
    return `inset(${top}% ${right}% ${bottom}% ${left}%)`;
  });
  const interiorWideScale = useTransform(progress, (value) =>
    reducedMotion ? 1 : 1.15 - 0.15 * easeRange(getSequenceProgress(value), 0.68, 0.94)
  );
  const interiorWidePan = useTransform(progress, (value) => {
    if (reducedMotion) return '0%';
    const pan = easeRange(getSequenceProgress(value), 0.68, 0.94);
    return isLandscape ? `${3 - 6 * pan}%` : `${20 - 40 * pan}%`;
  });
  const interiorStep = useTransform(progress, (value) => {
    if (reducedMotion) return 0;
    const sequence = getSequenceProgress(value);
    return -4 * easeRange(sequence, 0.68, 0.78) + 4 * easeRange(sequence, 0.83, 0.93);
  });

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
            : 'h-[380svh] md:h-[500svh]'
        }`}
      >
        <div
          className={`relative overflow-hidden bg-slate ${
            reducedMotion
              ? 'min-h-[calc(100svh-62px)] md:min-h-[calc(100svh-74px)]'
              : 'sticky top-[62px] md:top-[74px] h-[calc(100svh-62px)] md:h-[calc(100svh-74px)]'
          }`}
        >
          <div className="absolute inset-0 overflow-hidden">
            <div
              className={
                reducedMotion
                  ? 'absolute inset-0'
                  : 'absolute left-1/2 top-1/2 aspect-[3/2] w-[max(100vw,150svh)] -translate-x-1/2 -translate-y-1/2'
              }
            >
              <motion.div
                className="relative h-full w-full"
                style={{
                  scale: photoScale,
                  x: photoX,
                  y: photoY,
                  opacity: facadeOpacity,
                  transformOrigin: '71% 60.5%',
                }}
              >
                <img
                  src={HERO_MEDIA.desktop.src}
                  alt={HERO_MEDIA.desktop.alt}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className={`absolute inset-0 h-full w-full ${
                    reducedMotion ? 'object-contain lg:object-cover' : 'object-cover'
                  }`}
                  style={{ objectPosition: '50% 20%' }}
                />

                {!reducedMotion && (
                  <>
                    <motion.img
                      src="/images/gallery-interior.jpeg"
                      alt=""
                      aria-hidden="true"
                      loading="eager"
                      decoding="async"
                      className="absolute inset-0 z-[1] h-full w-full object-cover"
                      style={{
                        clipPath: interiorClip,
                        opacity: doorwayInteriorOpacity,
                      }}
                    />

                    <motion.div
                      aria-hidden="true"
                      className="absolute z-[2]"
                      style={{
                        left: '61%',
                        top: '40%',
                        width: '21%',
                        height: '44%',
                        opacity: warmSpillOpacity,
                        background:
                          'radial-gradient(ellipse, rgba(245,190,118,0.72) 0%, rgba(218,161,88,0.34) 42%, rgba(218,161,88,0) 75%)',
                      }}
                    />

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-[3]"
                      style={{ perspective: '1100px', transformStyle: 'preserve-3d' }}
                    >
                      <motion.div
                        className="absolute z-[1]"
                        style={{
                          left: '67.16%',
                          top: '46.33%',
                          width: 'calc(3.6% + 2px)',
                          height: '28.27%',
                          rotateY: leftDoorRotation,
                          transformOrigin: 'left center',
                          transformStyle: 'preserve-3d',
                        }}
                      >
                        <img
                          src="/images/door-left.webp"
                          alt=""
                          draggable={false}
                          loading="eager"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-fill"
                        />
                        <motion.div
                          aria-hidden="true"
                          className="absolute inset-0 bg-black/35"
                          style={{ opacity: leftDoorShade }}
                        />
                        <motion.div
                          aria-hidden="true"
                          className="absolute right-0 top-0 h-full w-[2px] bg-gradient-to-l from-black/70 via-amber/40 to-white/25"
                          style={{ opacity: doorEdgeOpacity }}
                        />
                      </motion.div>

                      <motion.div
                        className="absolute z-[1]"
                        style={{
                          left: 'calc(70.76% - 2px)',
                          top: '46.67%',
                          width: 'calc(4% + 2px)',
                          height: '27.93%',
                          rotateY: rightDoorRotation,
                          transformOrigin: 'right center',
                          transformStyle: 'preserve-3d',
                        }}
                      >
                        <img
                          src="/images/door-right.webp"
                          alt=""
                          draggable={false}
                          loading="eager"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-fill"
                        />
                        <motion.div
                          aria-hidden="true"
                          className="absolute inset-0 bg-black/35"
                          style={{ opacity: rightDoorShade }}
                        />
                        <motion.div
                          aria-hidden="true"
                          className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-r from-black/70 via-amber/40 to-white/25"
                          style={{ opacity: doorEdgeOpacity }}
                        />
                      </motion.div>
                    </div>
                  </>
                )}
              </motion.div>
            </div>
          </div>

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
              <CloudLayer progress={introProgress} kind="mist" isActive={introInView} />
              <CloudLayer progress={introProgress} kind="left" isActive={introInView} />
              <CloudLayer progress={introProgress} kind="right" isActive={introInView} />
            </>
          )}

          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 z-[5] flex items-center justify-center overflow-hidden"
              style={{ clipPath: interiorWideClip, opacity: interiorWideOpacity }}
            >
              <motion.img
                src="/images/gallery-interior.jpeg"
                alt=""
                loading="eager"
                decoding="async"
                className="h-full min-w-full w-auto max-w-none object-cover lg:w-full"
                style={{
                  scale: interiorWideScale,
                  x: interiorWidePan,
                  y: interiorStep,
                }}
              />
            </motion.div>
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
