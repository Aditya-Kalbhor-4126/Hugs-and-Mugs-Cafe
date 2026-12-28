import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { CAFE_INFO, VERIFIED_REVIEWS, type GuestReview } from '../data/cafeData';

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function ReviewRating({ started }: { started: boolean }) {
  const reduceMotion = useReducedMotion();
  const value = useMotionValue(reduceMotion ? CAFE_INFO.googleRating : 0);
  const [display, setDisplay] = useState(reduceMotion ? CAFE_INFO.googleRating : 0);

  useMotionValueEvent(value, 'change', (next) => setDisplay(Math.round(next * 10) / 10));

  useEffect(() => {
    if (!started || reduceMotion) return;
    const controls = animate(value, CAFE_INFO.googleRating, { duration: 1, ease: 'easeOut' });
    return () => controls.stop();
  }, [started, reduceMotion, value]);

  return <span className="review-rating-value text-[16px] font-semibold text-coffee tabular-nums-lining">{display.toFixed(1)}</span>;
}

function ReviewCard({
  review,
  index,
  entered,
  active,
  anyActive,
  onHover,
  onFocus,
  centered,
  mobile,
}: {
  review: GuestReview;
  index: number;
  entered: boolean;
  active: boolean;
  anyActive: boolean;
  onHover: (id: string) => void;
  onFocus: (id: string) => void;
  centered: boolean;
  mobile: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const angles = [-4, -1.5, 1.5, 4];
  const [entranceSettled, setEntranceSettled] = useState(false);

  useEffect(() => {
    if (!entered || reduceMotion) return;
    const timeout = window.setTimeout(() => setEntranceSettled(true), index * 120 + 820);
    return () => window.clearTimeout(timeout);
  }, [entered, index, reduceMotion]);

  return (
    <div
      className={`review-card-shell shrink-0 w-[85vw] sm:w-[68vw] md:w-auto snap-center${active ? ' is-active' : ''}`}
      data-review-id={review.id}
      onMouseEnter={() => onHover(review.id)}
    >
      <motion.article
        tabIndex={0}
        className={`review-card w-full bg-cream border border-wood/35 rounded-card p-6 shadow-warm flex flex-col justify-between${active ? ' is-active' : ''}${centered ? ' is-centered' : ''}`}
        initial={reduceMotion ? false : { opacity: 0, y: -28, rotate: angles[index] }}
        animate={entered ? {
          opacity: anyActive && !active ? 0.4 : 1,
          y: !reduceMotion && active ? -6 : 0,
          rotate: 0,
          scale: reduceMotion
            ? 1
            : anyActive
              ? active ? 1.1 : 0.96
              : mobile && !centered ? 0.95 : 1,
        } : undefined}
        transition={entranceSettled || reduceMotion || anyActive
          ? { duration: 0.3, ease: 'easeOut' }
          : { type: 'spring', stiffness: 145, damping: 18, delay: index * 0.12 }}
        onFocus={() => onFocus(review.id)}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, starIdx) => (
                <motion.span
                  key={starIdx}
                  className="inline-flex"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.55 }}
                  animate={entered || reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.55 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18, delay: reduceMotion ? 0 : index * 0.12 + starIdx * 0.065 + 0.12 }}
                >
                  <Star
                    className={`w-3.5 h-3.5 ${starIdx < review.rating ? 'fill-brick text-brick' : 'text-wood-hairline fill-wood-hairline'}`}
                  />
                </motion.span>
              ))}
            </div>
            <span className="text-[12px] text-coffee-muted">{review.relativeDate}</span>
          </div>

          <blockquote className="text-[14.5px] leading-[1.68] text-coffee">
            &ldquo;{review.quote}&rdquo;
          </blockquote>
        </div>

        <div className="mt-6 pt-4 border-t border-wood-hairline flex items-center gap-3">
          <div
            aria-hidden="true"
            className="w-9 h-9 rounded-full bg-slate text-cream text-[12px] font-semibold flex items-center justify-center shrink-0"
          >
            {getInitials(review.author)}
          </div>
          <div className="min-w-0">
            <p className="text-[13.5px] font-semibold text-coffee truncate">{review.author}</p>
            <p className="review-meta text-[12px] text-coffee-muted">{review.meta}</p>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const entered = useInView(sectionRef, { once: true, amount: 0.12 });
  const reduceMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [touchedId, setTouchedId] = useState<string | null>(null);
  const [centeredIndex, setCenteredIndex] = useState(0);
  const [mobileLayout, setMobileLayout] = useState(false);
  const activeId = hoveredId ?? focusedId ?? touchedId;

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const update = () => setMobileLayout(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!touchedId) return;
    const clearWhenOutside = (event: PointerEvent) => {
      if (!trackRef.current?.contains(event.target as Node)) setTouchedId(null);
    };
    document.addEventListener('pointerdown', clearWhenOutside);
    return () => document.removeEventListener('pointerdown', clearWhenOutside);
  }, [touchedId]);

  const updateCentered = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let nearest = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((card, index) => {
      const bounds = card.getBoundingClientRect();
      const distance = Math.abs(bounds.left + bounds.width / 2 - center);
      if (distance < nearestDistance) {
        nearest = index;
        nearestDistance = distance;
      }
    });
    setCenteredIndex(nearest);
  };

  const handleSectionClick = (event: React.MouseEvent<HTMLElement>) => {
    if (!window.matchMedia('(hover: none)').matches) return;
    const target = event.target as HTMLElement;
    const card = target.closest<HTMLElement>('[data-review-id]');
    setTouchedId(card?.dataset.reviewId ?? null);
  };

  const handleTrackBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusedId(null);
  };

  return (
    <section
      ref={sectionRef}
      id="reviews"
      onClickCapture={handleSectionClick}
      className="py-16 md:py-24 bg-cream-soft border-y border-wood-hairline"
    >
      <div className="max-w-container mx-auto px-5 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <motion.p
              className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-brick mb-3"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={entered ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              What Ulwe Guests Say
            </motion.p>
            <motion.h2
              className="font-display font-medium text-[30px] md:text-[42px] leading-[1.12] tracking-[-0.02em] text-coffee"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={entered ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.08 }}
            >
              Verified reviews from our regulars.
            </motion.h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <motion.div
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-btn bg-cream border border-wood/40"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={entered ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.4, delay: 0.14 }}
            >
              <Star className="w-4 h-4 fill-brick text-brick shrink-0" />
              <ReviewRating started={entered} />
              <span className="text-[13px] text-coffee-muted tabular-nums-lining">
                from {CAFE_INFO.googleReviewCount} Google reviews
              </span>
            </motion.div>

            <a
              href={CAFE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="review-google-link inline-flex items-center gap-1.5 text-[14px] font-semibold text-coffee"
            >
              Read all on Google
              <motion.span className="inline-flex" whileHover={reduceMotion ? undefined : { x: 2, y: -2 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }}>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
              </motion.span>
            </a>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={updateCentered}
          onMouseLeave={() => setHoveredId(null)}
          onFocusCapture={(event) => {
            const card = (event.target as HTMLElement).closest<HTMLElement>('[data-review-id]');
            if (card?.dataset.reviewId) setFocusedId(card.dataset.reviewId);
          }}
          onBlurCapture={handleTrackBlur}
          className="review-track flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-7 md:py-7 pb-2 md:pb-0"
        >
          {VERIFIED_REVIEWS.map((review, index) => (
            <ReviewCard
              key={review.id}
              review={review}
              index={index}
              entered={entered}
              active={activeId === review.id}
              anyActive={Boolean(activeId)}
              onHover={setHoveredId}
              onFocus={setFocusedId}
              centered={centeredIndex === index}
              mobile={mobileLayout}
            />
          ))}
        </div>

        <div className="review-mobile-dots" aria-label="Review cards">
          {VERIFIED_REVIEWS.map((review, index) => (
            <button
              key={review.id}
              type="button"
              aria-label={`Show review ${index + 1}`}
              aria-current={centeredIndex === index ? 'true' : undefined}
              onClick={() => trackRef.current?.children[index]?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'nearest', inline: 'center' })}
            />
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-wood-hairline flex flex-wrap items-center gap-2">
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-coffee-muted mr-2">
            Frequently mentioned:
          </span>
          {CAFE_INFO.reviewTopics.map((topic) => (
            <span
              key={topic.label}
              className="px-3 py-1 rounded-full bg-cream border border-wood/35 text-[12.5px] font-medium text-coffee tabular-nums-lining"
            >
              {topic.label} <span className="text-coffee-muted">({topic.count})</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
