import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FEATURED_ITEM_IDS, MENU_ITEMS } from '../data/cafeData';
import MediaSlot from './MediaSlot';

export default function FeaturedMenu() {
  const featured = FEATURED_ITEM_IDS.map((id) =>
    MENU_ITEMS.find((item) => item.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="py-16 md:py-24 bg-cream border-t border-wood-hairline">
      <div className="max-w-container mx-auto px-5 md:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 md:mb-12">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-brick mb-3">
              House Favorites
            </p>
            <h2 className="font-display font-medium text-[30px] md:text-[42px] leading-[1.12] tracking-[-0.02em] text-coffee">
              Most talked about in Ulwe.
            </h2>
          </div>

          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 text-[14.5px] font-semibold text-coffee border-b-2 border-brick pb-1 self-start sm:self-auto hover:text-brick transition-colors duration-200 shrink-0"
          >
            View Complete Menu
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.75}
            />
          </Link>
        </div>

        {/* Desktop 3-col Grid / Mobile Horizontal Snap Carousel */}
        <div className="flex md:grid md:grid-cols-3 gap-5 md:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0 pb-2 md:pb-0">
          {featured.map((item) => (
            <article
              key={item.id}
              className="group shrink-0 w-[82vw] sm:w-[60vw] md:w-auto snap-start bg-cream-soft border border-wood/40 rounded-card overflow-hidden shadow-warm transition-all duration-200 hover:border-wood hover:-translate-y-0.5 flex flex-col"
            >
              {item.media && (
                <MediaSlot
                  media={item.media}
                  className="aspect-[4/3] w-full"
                  objectPosition={
                    item.id === 'biscoff-freakshake'
                      ? 'center 40%'
                      : item.id === 'bbq-pizza'
                        ? 'center 32%'
                        : item.id === 'red-sauce-pasta'
                          ? 'center 30%'
                          : undefined
                  }
                />
              )}

              <div className="p-5 md:p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-brick">
                    {item.badge || 'House Selection'}
                  </span>
                  <span className="text-[14px] font-semibold text-coffee tabular-nums-lining">
                    {item.priceLabel}
                  </span>
                </div>

                <h3 className="font-display text-[22px] font-medium leading-[1.25] tracking-[-0.01em] text-coffee">
                  {item.name}
                </h3>

                <p className="mt-2 text-[14px] leading-relaxed text-coffee-muted flex-1">
                  {item.description ?? '[1-line dish description from official menu — TBD]'}
                </p>

                <div className="mt-5 pt-4 border-t border-wood-hairline flex items-center justify-end">
                  <Link
                    to={`/menu#${item.categoryId}`}
                    className="text-[13.5px] font-semibold text-brick hover:text-brick-hover inline-flex items-center gap-1 transition-colors duration-150 shrink-0"
                  >
                    See menu
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
