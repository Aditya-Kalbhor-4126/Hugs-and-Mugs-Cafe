import { ArrowRight } from 'lucide-react';
import { CAFE_INFO, HERO_MEDIA } from '../data/cafeData';
import MediaSlot from './MediaSlot';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-28 bg-cream">
      <div className="max-w-container mx-auto px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Asymmetrical Editorial Photo Pair in simple wood frames */}
          <div className="lg:col-span-6 relative">
            <div className="poster-frame p-2 w-full sm:w-[88%]">
              <MediaSlot
                media={HERO_MEDIA.aboutMain}
                className="aspect-[4/5] w-full rounded-[6px]"
              />
            </div>

            {/* Overlapping Bar Inset (hidden cleanly on small phones to avoid crowding) */}
            <div className="hidden sm:block absolute -bottom-8 right-0 w-[44%] max-w-[230px] poster-frame p-1.5">
              <MediaSlot
                media={HERO_MEDIA.aboutInset}
                className="aspect-square w-full rounded-[6px]"
              />
            </div>
          </div>

          {/* Editorial Story & Pillars */}
          <div className="lg:col-span-5 lg:col-start-8 sm:pt-8 lg:pt-0">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-brick mb-3.5">
              Our Space
            </p>
            <h2 className="font-display font-medium text-[30px] md:text-[42px] leading-[1.12] tracking-[-0.02em] text-coffee">
              A corner cafe built for slow mornings, workdays &amp; evening catch-ups.
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.7] text-coffee-muted">
              {CAFE_INFO.storyParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'px-4 py-3.5 rounded-frame bg-cream-soft border border-dashed border-wood/70 text-coffee text-[14.5px]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* 3 Clean Wood-Hairline Pillars */}
            <div className="mt-8 pt-6 border-t border-wood-hairline grid grid-cols-1 sm:grid-cols-3 gap-5">
              {CAFE_INFO.spacePillars.map((pillar) => (
                <div key={pillar.title}>
                  <p className="text-[14.5px] font-semibold text-coffee">{pillar.title}</p>
                  <p className="text-[13px] text-coffee-muted mt-1 leading-snug">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#gallery"
              className="group mt-8 inline-flex items-center gap-2 text-[14.5px] font-semibold text-coffee border-b-2 border-brick pb-1 hover:text-brick transition-colors duration-200"
            >
              Explore Our Space
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
