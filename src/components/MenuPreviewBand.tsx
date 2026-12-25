import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/cafeData';

const PREVIEW_CATEGORY_IDS = [
  'specialty-coffee',
  'shakes',
  'frappes',
  'hot-chocolate',
  'plates-mains',
  'cold-brew',
];

/**
 * Menu Categories preview section on the warm Cream (#F6EFE4) background.
 * Only the active chalkboard category heading uses dark Slate (#373F44) with white text.
 * Features a sliding transform-only active underline (250ms) and gentle item fade (200ms).
 */
export default function MenuPreviewBand() {
  const previewCategories = PREVIEW_CATEGORY_IDS.map((id) =>
    MENU_CATEGORIES.find((cat) => cat.id === id)
  ).filter((cat): cat is NonNullable<typeof cat> => Boolean(cat));

  const [activeId, setActiveId] = useState(previewCategories[0]?.id ?? 'specialty-coffee');
  const activeCategory = previewCategories.find((c) => c.id === activeId);
  const visibleItems = MENU_ITEMS.filter((item) => item.categoryId === activeId).slice(0, 6);

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const updateIndicator = useCallback(() => {
    const activeEl = tabRefs.current[activeId];
    if (!activeEl) return;
    setIndicator({ left: activeEl.offsetLeft, width: activeEl.offsetWidth });
  }, [activeId]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  return (
    <section
      aria-label="Menu Preview"
      className="menu-cream-section py-16 md:py-24 relative"
    >
      <div className="max-w-container mx-auto px-5 md:px-8 lg:px-12">
        <div className="menu-cream-card rounded-card p-6 sm:p-9 lg:p-12">
          <div className="max-w-[620px]">
            <p className="menu-cream-muted text-[11.5px] font-semibold uppercase tracking-[0.16em] mb-3">
              From the Bar &amp; Kitchen
            </p>
            <h2 className="font-display font-medium text-[30px] md:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#3B1D14]">
              Explore our menu categories.
            </h2>
            <p className="menu-cream-muted mt-3.5 text-[15.5px] leading-relaxed">
              Beverage headings reflect the hanging boards inside the cafe. Prices and
              full line items will update once the official menu sheet is added.
            </p>
          </div>

          {/* Category Tabs with transform-only sliding underline (250ms) */}
          <div
            role="tablist"
            aria-label="Menu category preview"
            className="relative mt-9 flex items-center gap-6 md:gap-8 overflow-x-auto no-scrollbar border-b border-[#916845]/45"
          >
            {previewCategories.map((category) => {
              const isActive = category.id === activeId;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[category.id] = el;
                  }}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveId(category.id)}
                  className="menu-cream-tab relative pb-3.5 text-[15px] font-medium whitespace-nowrap -mb-px transition-colors duration-200 border-b-transparent"
                  style={indicator.width > 0 ? { borderBottomColor: 'transparent' } : undefined}
                >
                  {category.label}
                </button>
              );
            })}

            {indicator.width > 0 && (
              <span
                aria-hidden="true"
                className="menu-tab-indicator"
                style={{
                  transform: `translateX(${indicator.left}px) scaleX(${indicator.width})`,
                }}
              />
            )}
          </div>

          {/* Active category board kept dark Slate with white text */}
          {activeCategory && (
            <div className="mt-8">
              <div className="chalkboard-heading inline-flex items-center px-5 py-2.5">
                <h3 className="font-display text-[22px] sm:text-[24px] font-medium tracking-[-0.01em] text-white">
                  {activeCategory.label}
                </h3>
              </div>
            </div>
          )}

          {/* Two-Column Large Readable Menu Ledger (200ms fade-in on tab switch) */}
          <div
            key={activeId}
            className="menu-items-enter mt-7 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 min-h-[144px]"
          >
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="flex items-baseline justify-between gap-4 pb-4 border-b border-dotted border-[#916845]/60"
              >
                <div className="min-w-0">
                  <p className="text-[17.5px] font-medium text-[#3B1D14] leading-snug">
                    {item.name}
                  </p>
                  {item.description && (
                    <p className="menu-cream-muted text-[13.5px] mt-1 leading-snug">
                      {item.description}
                    </p>
                  )}
                </div>
                <span className="text-[15.5px] font-semibold text-[#3B1D14] tabular-nums-lining shrink-0">
                  {item.priceLabel}
                </span>
              </div>
            ))}
          </div>

          {activeCategory?.note && (
            <p className="menu-cream-muted mt-5 text-[13px] italic">
              {activeCategory.note}
            </p>
          )}

          <div className="mt-10 pt-6 border-t border-[#916845]/45 flex flex-col sm:flex-row sm:items-center gap-4">
            <Link
              to={`/menu#${activeId}`}
              className="group btn-tactile h-12 px-7 rounded-btn bg-brick text-white hover:bg-brick-hover inline-flex items-center justify-center gap-2 text-[14.5px] font-semibold shadow-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B1D14] focus-visible:outline-offset-2"
            >
              Open full menu
              <ArrowRight
                className="w-4 h-4 text-white transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </Link>
            <span className="menu-cream-muted text-[13.5px]">
              Searchable · QR-table ready
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
