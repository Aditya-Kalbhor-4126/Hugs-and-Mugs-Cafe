import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Search, X } from 'lucide-react';
import {
  CAFE_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  getWhatsAppUrl,
} from '../data/cafeData';
import DietaryMark from '../components/DietaryMark';

type DietFilter = 'all' | 'veg' | 'nonveg';

/**
 * Dedicated QR-code-ready `/menu` page.
 * Styled with a Deep Navy panelled header and wooden-framed Slate chalkboard
 * category headings with large, easy-to-read cream/coffee typography.
 */
export default function MenuPage() {
  const [query, setQuery] = useState('');
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');

  const filteredByCategory = useMemo(() => {
    const q = query.trim().toLowerCase();

    return MENU_CATEGORIES.map((category) => {
      const items = MENU_ITEMS.filter((item) => {
        if (item.categoryId !== category.id) return false;
        if (dietFilter !== 'all' && item.dietary !== dietFilter) return false;
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          category.label.toLowerCase().includes(q) ||
          (item.description?.toLowerCase().includes(q) ?? false)
        );
      });
      return { category, items };
    }).filter((group) => group.items.length > 0);
  }, [query, dietFilter]);

  const totalMatches = filteredByCategory.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  const waMenuHref = getWhatsAppUrl(
    'Hi Hugs & Mugs! I have a question about an item / allergens on your menu.'
  );

  return (
    <div className="bg-cream min-h-screen pt-[62px] md:pt-[74px]">
      {/* Deep Navy Panelled Page Header */}
      <section className="navy-banner bg-navy text-white py-10 md:py-14 border-b border-wood/40">
        <div className="max-w-container mx-auto px-5 md:px-8 lg:px-12">
          <div className="navy-panel-frame rounded-card p-6 sm:p-8 lg:p-10">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-white/90 hover:text-white mb-5 transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.7} />
              Back to Home
            </Link>

            <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white mb-2.5">
              {CAFE_INFO.name} · Sector 9, Ulwe
            </p>
            <h1 className="font-display font-medium text-[36px] md:text-[50px] leading-[1.08] tracking-[-0.025em] text-white">
              Full Cafe Menu
            </h1>
            <p className="mt-3 text-[15.5px] text-white/90 max-w-[620px] leading-relaxed">
              Beverage headings reflect the verified overhead boards at the cafe.
              Items marked <span className="text-white font-semibold">₹ TBD</span> and
              neutral dietary dots are placeholders awaiting the client&apos;s official
              menu spreadsheet.
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Search, Dietary Filter & Category Rail */}
      <div className="sticky top-[62px] md:top-[74px] z-30 bg-cream-soft/95 backdrop-blur-md border-b border-wood/30 shadow-header">
        <div className="max-w-container mx-auto px-5 md:px-8 lg:px-12 py-3.5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 max-w-[440px]">
              <Search
                className="w-4 h-4 text-coffee-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search coffee, pasta, pizza, shakes..."
                aria-label="Search menu items"
                className="w-full h-11 pl-10 pr-10 rounded-btn bg-cream border border-wood/45 text-[14.5px] text-coffee placeholder:text-coffee-muted/75 focus:border-brick focus:outline-none transition-colors duration-200"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-coffee-muted hover:text-coffee transition-colors duration-150"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Veg / Non-Veg Toggle Pills */}
            <div
              role="group"
              aria-label="Filter by dietary preference"
              className="flex items-center gap-2"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'veg', label: 'Veg' },
                  { id: 'nonveg', label: 'Non-Veg' },
                ] as const
              ).map((option) => {
                const active = dietFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setDietFilter(option.id)}
                    aria-pressed={active}
                    className={`h-9 px-3.5 rounded-btn text-[13px] font-semibold border inline-flex items-center gap-1.5 active:scale-[0.97] transition-all duration-150 ${
                      active
                        ? 'bg-slate text-cream border-slate'
                        : 'bg-cream text-coffee border-wood/45 hover:border-brick hover:text-brick'
                    }`}
                  >
                    {option.id === 'veg' && <DietaryMark type="veg" />}
                    {option.id === 'nonveg' && <DietaryMark type="nonveg" />}
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Category Anchors */}
          <nav
            aria-label="Menu categories"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
          >
            {MENU_CATEGORIES.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="px-3.5 py-1.5 rounded-btn bg-cream border border-wood/40 text-[13px] font-medium text-coffee hover:border-brick hover:text-brick active:scale-[0.98] whitespace-nowrap transition-all duration-150"
              >
                {category.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Menu Content with Wooden-Framed Chalkboard Headings */}
      <div className="max-w-container mx-auto px-5 md:px-8 lg:px-12 py-12 md:py-16">
        {totalMatches === 0 ? (
          <div className="bg-cream-soft border border-wood/40 rounded-card p-10 text-center max-w-[520px] mx-auto shadow-warm">
            <p className="font-display text-[24px] text-coffee">No matching items</p>
            <p className="text-[14.5px] text-coffee-muted mt-2">
              Try clearing your search or switching back to &ldquo;All&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setDietFilter('all');
              }}
              className="mt-5 h-11 px-6 rounded-btn bg-brick text-cream text-[14px] font-semibold hover:bg-brick-hover active:scale-[0.98] transition-all duration-200"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {filteredByCategory.map(({ category, items }) => (
              <section
                key={category.id}
                id={category.id}
                style={{ scrollMarginTop: '196px' }}
              >
                {/* Wooden-framed dark chalkboard category heading */}
                <div className="chalkboard-heading px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-[26px] md:text-[32px] font-medium text-white tracking-[-0.015em]">
                    {category.label}
                  </h2>
                </div>

                {category.note && (
                  <p className="mt-3.5 text-[13.5px] text-coffee-muted italic">
                    {category.note}
                  </p>
                )}

                {/* Large, easy-to-read item rows (no unconfirmed veg markers or internal source labels) */}
                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 pb-5 border-b border-dotted border-wood/55"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-[18px] font-semibold text-coffee leading-snug">
                            {item.name}
                          </h3>
                          {item.badge && (
                            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] px-2 py-0.5 rounded-[4px] bg-brick text-white">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="text-[14px] text-coffee-muted mt-1 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>

                      <span className="text-[16px] font-semibold text-coffee tabular-nums-lining shrink-0 mt-0.5">
                        {item.priceLabel}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Bottom Utility Strip */}
        <div className="mt-16 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-cream-soft border border-wood/45 rounded-card p-6 md:p-8 shadow-warm">
          <div>
            <p className="font-display text-[24px] font-medium text-coffee">
              Allergens, Jain options, or group orders?
            </p>
            <p className="text-[14.5px] text-coffee-muted mt-1">
              Message the cafe directly on WhatsApp or visit us in Sector 9, Ulwe.
              <span className="block text-[13px] mt-1">
                [Add official GST / service-charge footnote once confirmed.]
              </span>
            </p>
          </div>
          <a
            href={waMenuHref}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 px-6 rounded-btn bg-brick text-cream hover:bg-brick-hover active:scale-[0.98] inline-flex items-center justify-center gap-2 text-[14.5px] font-semibold shrink-0 shadow-warm transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
