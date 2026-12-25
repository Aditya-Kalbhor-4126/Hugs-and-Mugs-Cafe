import { ExternalLink, Star } from 'lucide-react';
import { CAFE_INFO, VERIFIED_REVIEWS } from '../data/cafeData';

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export default function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="py-16 md:py-24 bg-cream-soft border-y border-wood-hairline"
    >
      <div className="max-w-container mx-auto px-5 md:px-8 lg:px-12">
        {/* Header & Verified Google Summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-brick mb-3">
              What Ulwe Guests Say
            </p>
            <h2 className="font-display font-medium text-[30px] md:text-[42px] leading-[1.12] tracking-[-0.02em] text-coffee">
              Verified reviews from our regulars.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-btn bg-cream border border-wood/40">
              <Star className="w-4 h-4 fill-brick text-brick shrink-0" />
              <span className="text-[16px] font-semibold text-coffee tabular-nums-lining">
                {CAFE_INFO.googleRating}
              </span>
              <span className="text-[13px] text-coffee-muted tabular-nums-lining">
                from {CAFE_INFO.googleReviewCount} Google reviews
              </span>
            </div>

            <a
              href={CAFE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-coffee hover:text-brick transition-colors duration-200"
            >
              Read all on Google
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </div>

        {/* Verified Ulwe Review Cards (Brick stars — Amber kept strictly on Navy) */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 pb-2 md:pb-0">
          {VERIFIED_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="shrink-0 w-[85vw] sm:w-[68vw] md:w-auto snap-start bg-cream border border-wood/35 rounded-card p-6 shadow-warm flex flex-col justify-between transition-colors duration-200 hover:border-wood/75"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={`w-3.5 h-3.5 ${
                          starIdx < review.rating
                            ? 'fill-brick text-brick'
                            : 'text-wood-hairline fill-wood-hairline'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[12px] text-coffee-muted">
                    {review.relativeDate}
                  </span>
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
                  <p className="text-[13.5px] font-semibold text-coffee truncate">
                    {review.author}
                  </p>
                  <p className="text-[12px] text-coffee-muted truncate">{review.meta}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Real Google Review Topic Chips */}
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
