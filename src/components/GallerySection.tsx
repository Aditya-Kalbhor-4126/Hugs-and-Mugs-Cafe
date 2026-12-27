import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Instagram, X } from 'lucide-react';
import { CAFE_INFO, GALLERY_ITEMS } from '../data/cafeData';
import MediaSlot from './MediaSlot';

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="gallery" className="py-16 md:py-24 lg:py-28 bg-cream">
      <div className="max-w-container mx-auto px-5 md:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 md:mb-12">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-brick mb-3">
              Atmosphere &amp; Plates
            </p>
            <h2 className="font-display font-medium text-[30px] md:text-[42px] leading-[1.12] tracking-[-0.02em] text-coffee">
              Inside our Sector 9 corner.
            </h2>
          </div>

          <a
            href={CAFE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-coffee-muted hover:text-coffee transition-colors duration-200 self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4 text-brick" strokeWidth={1.65} />
            <span>{CAFE_INFO.instagramHandle}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" strokeWidth={1.65} />
          </a>
        </div>

        {/* Simple Poster-Style Framed Gallery (inspired by framed posters on the brick wall) */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-4 md:gap-5">
          {GALLERY_ITEMS.slice(0, 5).map((item, idx) => {
            const colSpan =
              idx === 0
                ? 'col-span-1 lg:col-span-4 lg:row-span-2'
                : idx === 1
                ? 'col-span-1 lg:col-span-4'
                : idx === 2
                ? 'col-span-2 lg:col-span-4'
                : idx === 3
                ? 'col-span-1 lg:col-span-4 lg:row-span-1'
                : idx === 4
                ? 'col-span-1 lg:col-span-4'
                : 'col-span-2 lg:col-span-12';

            const aspectClass =
              idx === 0
                ? 'aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[420px]'
                : idx === 5
                ? 'aspect-[16/9] lg:aspect-[21/7]'
                : 'aspect-[4/3]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group poster-frame p-2 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] flex flex-col ${colSpan}`}
                aria-label={`Open gallery image: ${item.caption}`}
              >
                <div className="relative rounded-[4px] overflow-hidden w-full flex-1">
                  <MediaSlot
                    media={item.media}
                    className={`w-full ${aspectClass}`}
                    objectPosition={item.id === 'gal-stoneware' ? 'center 45%' : undefined}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 bg-gradient-to-t from-slate/90 via-slate/45 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cream/85">
                      {item.category}
                    </p>
                    <p className="text-[13px] text-cream mt-0.5 leading-snug">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
          <div className="col-span-2 lg:col-span-12 min-w-0">
            <div className="poster-frame p-2">
              <img
                src="/images/hugs-and-mugs-drinks-banner.jpg"
                alt="Five Hugs & Mugs Café cold drinks in a horizontal banner"
                loading="lazy"
                decoding="async"
                className="block aspect-[21/5] w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal (Slate + Cream + Wood frame) */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[70] bg-slate/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-11 h-11 rounded-full border border-white/50 text-white hover:bg-white/15 active:scale-[0.95] flex items-center justify-center transition-all duration-150"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(
                  (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                );
              }}
              aria-label="Previous image"
              className="hidden sm:flex absolute left-5 w-11 h-11 rounded-full border border-white/50 text-white hover:bg-white/15 active:scale-[0.95] items-center justify-center transition-all duration-150"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[900px] flex flex-col items-center gap-4"
            >
              <div className="w-full poster-frame p-2">
                <MediaSlot
                  media={activeItem.media}
                  className="aspect-[16/10] w-full max-h-[70vh] rounded-[4px]"
                  objectPosition={
                    activeItem.id === 'gal-stoneware' ? 'center 45%' : undefined
                  }
                />
              </div>
              <div className="w-full flex items-center justify-between gap-4 text-white">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
                    {activeItem.category}
                  </p>
                  <p className="text-[15px] text-white mt-0.5">{activeItem.caption}</p>
                </div>
                <span className="text-[13px] text-white/85 tabular-nums-lining shrink-0">
                  {activeIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length);
              }}
              aria-label="Next image"
              className="hidden sm:flex absolute right-5 w-11 h-11 rounded-full border border-white/50 text-white hover:bg-white/15 active:scale-[0.95] items-center justify-center transition-all duration-150"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
