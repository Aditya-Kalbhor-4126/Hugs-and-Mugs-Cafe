import { useRef, useState, useSyncExternalStore } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { CAFE_INFO, HERO_MEDIA } from '../data/cafeData';

const DESKTOP_QUERY = '(min-width: 768px)';
const subscribeDesktop = (onChange: () => void) => {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
const getDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;
const getServerDesktop = () => false;
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const heading = 'A corner cafe built for slow mornings, workdays & evening catch-ups.';
const story = CAFE_INFO.storyParagraphs.find(
  (paragraph) => !paragraph.startsWith('[CLIENT STORY PLACEHOLDER')
) ?? '';

type TypingState = { heading: number; story: number; pillars: number[] };

function RopeArt() {
  return (
    <svg className="about-rope-art" viewBox="0 0 300 64" preserveAspectRatio="none" aria-hidden="true">
      <path d="M18 0 62 64M282 0 238 64" stroke="rgba(49,35,25,.22)" strokeWidth="7" strokeLinecap="round" />
      <path d="M18 0 62 64M282 0 238 64" stroke="#9b7959" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M18 0 62 64M282 0 238 64" stroke="#ddc29e" strokeWidth="1" strokeLinecap="round" opacity=".85" />
    </svg>
  );
}

function FeatureColumns({
  counts,
  showCursor,
  reduced,
}: {
  counts: number[];
  showCursor: boolean;
  reduced: boolean;
}) {
  return (
    <div className="about-scroll-features">
      {(() => {
        const featureLengths = CAFE_INFO.spacePillars.map((pillar) => pillar.title.length + pillar.detail.length);
        const currentIndex = featureLengths.findIndex((length, index) => (counts[index] ?? 0) < length);
        return CAFE_INFO.spacePillars.map((pillar, index) => {
          const full = `${pillar.title}${pillar.detail}`;
          const count = reduced ? full.length : counts[index] ?? 0;
          const titleCount = Math.min(pillar.title.length, count);
          const detailCount = Math.max(0, count - pillar.title.length);
          const isCurrent = showCursor && index === currentIndex;
          return (
            <div className="about-scroll-feature" key={pillar.title}>
              <div className="about-scroll-reserve" aria-hidden="true">
                <p>{pillar.title}</p><p>{pillar.detail}</p>
              </div>
              <div className="about-scroll-typed-feature" aria-hidden="true">
                <p className="about-scroll-feature-title">
                  {pillar.title.slice(0, titleCount)}{isCurrent && titleCount < pillar.title.length && <span className="about-typing-cursor" />}
                </p>
                <p className="about-scroll-feature-detail">
                  {pillar.detail.slice(0, detailCount)}{isCurrent && titleCount === pillar.title.length && <span className="about-typing-cursor" />}
                </p>
              </div>
            </div>
          );
        });
      })()}
    </div>
  );
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktop, getServerDesktop);
  const reduceMotion = useReducedMotion();
  const desktopActive = isDesktop && !reduceMotion;
  const inView = useInView(sectionRef, { amount: 0.08 });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const [typing, setTyping] = useState<TypingState>({ heading: 0, story: 0, pillars: [0, 0, 0] });
  const [atEnd, setAtEnd] = useState(false);

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    setAtEnd(progress >= 0.995);
    if (!desktopActive) return;
    const headingProgress = clamp01(progress / 0.26);
    const storyProgress = clamp01((progress - 0.26) / 0.26);
    const featureProgress = clamp01((progress - 0.52) / 0.33);
    const featureLengths = CAFE_INFO.spacePillars.map((pillar) => pillar.title.length + pillar.detail.length);
    const totalChars = featureLengths.reduce((sum, length) => sum + length, 0);
    let remaining = Math.floor(totalChars * featureProgress);
    const pillars = featureLengths.map((length) => {
      const count = Math.min(length, remaining);
      remaining -= count;
      return count;
    });
    setTyping({
      heading: Math.floor(heading.length * headingProgress),
      story: Math.floor(story.length * storyProgress),
      pillars,
    });
  });

  const photoClip = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']
  );
  const rollX = useTransform(scrollYProgress, [0, 0.55, 0.56], ['0%', '100%', '100%']);
  const rollScale = useTransform(scrollYProgress, [0, 0.55], [1, 0.16]);
  const rollOpacity = useTransform(scrollYProgress, [0, 0.5, 0.55, 1], [1, 1, 0, 0]);
  const hangingY = useTransform(scrollYProgress, [0.6, 0.8, 1], ['-42px', '0px', '0px']);
  const hangingOpacity = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);
  const hangingRotate = useTransform(scrollYProgress, [0.8, 0.88, 0.94, 1], [0, 3.1, -1.5, 0]);

  const allTextVisible = reduceMotion || !desktopActive;
  const headingCount = allTextVisible ? heading.length : typing.heading;
  const storyCount = allTextVisible ? story.length : typing.story;
  const headingCurrent = desktopActive && scrollYProgress.get() < 0.26;
  const storyCurrent = desktopActive && scrollYProgress.get() >= 0.26 && scrollYProgress.get() < 0.52;
  const featureCurrent = desktopActive && scrollYProgress.get() >= 0.52 && scrollYProgress.get() < 0.85;
  const revealText = (text: string, count: number, current: boolean) => (
    <>{text.slice(0, count)}{current && count < text.length && <span className="about-typing-cursor" />}</>
  );

  const desktopView = (
    <div className={`about-scroll-view${atEnd && inView ? ' about-at-end' : ''}`}>
      <div className="about-scroll-visual" aria-hidden="true">
        <div className="about-photo-stage">
          <div className="about-main-frame-slot">
            <motion.div className="about-unrolling-frame poster-frame p-2" style={reduceMotion ? { clipPath: 'inset(0% 0% 0% 0%)' } : { clipPath: photoClip }}>
              <div className="h-full w-full overflow-hidden rounded-[6px]">
                <img src={HERO_MEDIA.aboutMain.src} alt="" className="h-full w-full object-cover" />
              </div>
            </motion.div>
            {!reduceMotion && (
              <motion.div className="about-carpet-roll-track" style={{ x: rollX, opacity: rollOpacity }}>
                <motion.div className="about-carpet-roll" style={{ scaleX: rollScale }} />
              </motion.div>
            )}
          </div>

          <motion.div
            className="about-hanging-group"
            style={reduceMotion ? { opacity: 1, y: 0, rotate: 0 } : { opacity: hangingOpacity, y: hangingY, rotate: hangingRotate }}
          >
            <div className={`about-hanging-idle${atEnd && inView && !reduceMotion ? ' is-idling' : ''}`}>
              <RopeArt />
              <div className="about-scroll-frame poster-frame about-scroll-frame-small p-1.5">
                <div className="h-full w-full overflow-hidden rounded-[6px]">
                  <img src={HERO_MEDIA.aboutInset.src} alt="" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="about-scroll-copy">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-brick mb-3.5">Our Space</p>
          <div className="about-typed-block about-heading-block">
            <h2 className="about-copy-heading about-scroll-reserve" aria-hidden="true">{heading}</h2>
            <h2 className="about-copy-heading about-typed-overlay" aria-hidden="true">{revealText(heading, headingCount, headingCurrent)}</h2>
          </div>

          {story && (
            <div className="about-typed-block about-story-block">
              <p className="about-copy-story about-scroll-reserve" aria-hidden="true">{story}</p>
              <p className="about-copy-story about-typed-overlay" aria-hidden="true">{revealText(story, storyCount, storyCurrent)}</p>
            </div>
          )}

          <div className="about-feature-area">
            <div className="about-feature-reserve about-scroll-reserve" aria-hidden="true">
              {CAFE_INFO.spacePillars.map((pillar) => <div key={pillar.title}><p>{pillar.title}</p><p>{pillar.detail}</p></div>)}
            </div>
            <div className="about-feature-overlay">
              <FeatureColumns counts={allTextVisible ? CAFE_INFO.spacePillars.map((pillar) => pillar.title.length + pillar.detail.length) : typing.pillars} showCursor={featureCurrent} reduced={allTextVisible} />
            </div>
          </div>

          <a href="#gallery" className="about-scroll-link group mt-5 inline-flex items-center gap-2 text-[14.5px] font-semibold text-coffee border-b-2 border-brick pb-1">
            Explore Our Space <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </div>
  );

  const mobileView = (
    <div className="about-mobile-view" aria-hidden="true">
      <motion.div
        className="about-mobile-main poster-frame p-2"
        initial={reduceMotion ? false : { opacity: 0, y: 35, scale: 0.92 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: 'spring', stiffness: 95, damping: 18 }}
      >
        <img src={HERO_MEDIA.aboutMain.src} alt="" className="h-full w-full rounded-[6px] object-cover" />
      </motion.div>
      <motion.div
        className="about-mobile-hanging"
        initial={reduceMotion ? false : { opacity: 0, y: -26, rotate: 5 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: 'spring', stiffness: 105, damping: 14, delay: 0.3 }}
      >
        <RopeArt />
        <div className="poster-frame p-1.5"><img src={HERO_MEDIA.aboutInset.src} alt="" className="h-full w-full rounded-[6px] object-cover" /></div>
      </motion.div>
      <div className="about-mobile-copy">
        <motion.p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-brick mb-3.5" initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.42 }}>Our Space</motion.p>
        <motion.h2 className="font-display font-medium text-[30px] md:text-[42px] leading-[1.12] tracking-[-0.02em] text-coffee" initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.45, delay: 0.08 }}>
          {heading}
        </motion.h2>
        {story && <motion.p className="mt-6 text-[15.5px] leading-[1.7] text-coffee-muted" initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: 0.12 }}>{story}</motion.p>}
        <div className="mt-8 pt-6 border-t border-wood-hairline grid grid-cols-1 sm:grid-cols-3 gap-5">
          {CAFE_INFO.spacePillars.map((pillar, index) => (
            <motion.div key={pillar.title} initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.42, delay: index * 0.1 }}>
              <p className="text-[14.5px] font-semibold text-coffee">{pillar.title}</p>
              <p className="text-[13px] text-coffee-muted mt-1 leading-snug">{pillar.detail}</p>
            </motion.div>
          ))}
        </div>
        <a href="#gallery" className="group mt-8 inline-flex items-center gap-2 text-[14.5px] font-semibold text-coffee border-b-2 border-brick pb-1">Explore Our Space <ArrowRight className="w-4 h-4" strokeWidth={1.75} /></a>
      </div>
    </div>
  );

  return (
    <section ref={sectionRef} id="about" className={`about-scroll-section${desktopActive ? ' is-scroll-controlled' : ''}`}>
      <div className="sr-only">
        <p>Our Space</p><h2>{heading}</h2>{story && <p>{story}</p>}
        {CAFE_INFO.spacePillars.map((pillar) => <div key={pillar.title}><h3>{pillar.title}</h3><p>{pillar.detail}</p></div>)}
        <a href="#gallery">Explore Our Space</a>
      </div>
      {isDesktop ? desktopView : mobileView}
    </section>
  );
}
