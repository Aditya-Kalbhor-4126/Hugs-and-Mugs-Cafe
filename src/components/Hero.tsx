import { Link } from 'react-router-dom';
import { ArrowRight, Navigation, Star } from 'lucide-react';
import { CAFE_INFO, HERO_MEDIA, getWhatsAppUrl } from '../data/cafeData';
import MediaSlot from './MediaSlot';

export default function Hero() {
  const waHref = getWhatsAppUrl(
    "Hi Hugs & Mugs! I'd like to reserve a table at the Sector 9, Ulwe cafe."
  );

  return (
    <div className="pt-[62px] md:pt-[74px] bg-slate">
      <section
        aria-label="Hugs & Mugs Ulwe Introduction"
        className="relative min-h-[76svh] max-h-[820px] flex flex-col justify-end overflow-hidden bg-slate"
      >
        {/* Full-bleed Hero Media (swap real cafe photo in src/data/cafeData.ts) */}
        <div className="absolute inset-0">
          <MediaSlot
            media={HERO_MEDIA.desktop}
            hideBadge
            eager
            objectPosition="center center"
            className="w-full h-full"
          />
          {/* Calm evening scrim keeping high AA+ contrast for cream text */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(40,46,52,0.9) 0%, rgba(40,46,52,0.62) 52%, rgba(40,46,52,0.28) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#282F33]/65 to-transparent"
          />

          {/* Subtle photo slot note (auto-hides once real photo `src` is provided) */}
          {!('src' in HERO_MEDIA.desktop && HERO_MEDIA.desktop.src) && (
            <div
              aria-hidden="true"
              className="hidden sm:flex items-center gap-2 absolute top-6 right-8 lg:right-12 px-3 py-1.5 rounded-btn border border-white/50 bg-slate/80 backdrop-blur-sm text-[11px] font-medium tracking-[0.05em] text-white"
            >
              <span>Hero Photo Slot · 16:9 Real Cafe Photo (P0)</span>
            </div>
          )}
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 max-w-container w-full mx-auto px-5 md:px-8 lg:px-12 pt-20 pb-12 md:pb-16 lg:pb-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-[650px]">
              <p
                className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.18em] mb-5"
                style={{ color: '#D0AB66' }}
              >
                {CAFE_INFO.eyebrowTagline}
              </p>

              <h1 className="font-display font-medium text-white text-[38px] sm:text-[52px] lg:text-[62px] leading-[1.06] tracking-[-0.025em]">
                Pouring warmth in a cup since 2014.
              </h1>

              <p className="mt-3.5 font-display italic font-normal text-[21px] sm:text-[25px] lg:text-[28px] leading-[1.3] tracking-[-0.01em] text-white">
                Visit us for a hug in every mug!
              </p>

              <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-white/85 max-w-[520px]">
                Specialty brews, hearty plates, and handcrafted shakes — served on Sector
                9&apos;s corner patio at Bhagwati Imperia.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <Link
                  to="/menu"
                  className="group h-12 px-7 rounded-btn bg-brick hover:bg-brick-hover active:scale-[0.98] text-white inline-flex items-center justify-center gap-2 text-[14.5px] font-semibold tracking-[0.01em] shadow-warm transition-all duration-200"
                >
                  View menu
                  <ArrowRight
                    className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.8}
                  />
                </Link>
                <a
                  href={CAFE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-7 rounded-btn border border-white text-white hover:bg-white/15 active:scale-[0.98] inline-flex items-center justify-center gap-2 text-[14.5px] font-semibold tracking-[0.01em] transition-all duration-200"
                >
                  <Navigation className="w-4 h-4 text-white" strokeWidth={1.75} />
                  Get directions
                </a>
              </div>

              <p className="mt-4 text-[12.5px] text-white/85">
                Looking to book a table?{' '}
                <a
                  href={CAFE_INFO.googleReserveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-white underline underline-offset-4 decoration-white/70 hover:decoration-white transition-colors duration-150"
                >
                  Reserve via Google
                </a>
                {' · '}
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-white underline underline-offset-4 decoration-white/70 hover:decoration-white transition-colors duration-150"
                >
                  WhatsApp us
                </a>
              </p>
            </div>

            {/* Verified Google Rating & Hours */}
            <div className="lg:text-right border-t lg:border-t-0 lg:border-l border-white/40 pt-5 lg:pt-0 lg:pl-7 shrink-0">
              <div className="inline-flex items-center gap-1.5 text-white/85">
                <Star className="w-4 h-4" fill="#FBBC04" color="#FBBC04" />
                <span className="text-[16px] font-semibold text-white tabular-nums-lining">
                  {CAFE_INFO.googleRating}
                </span>
                <span className="text-[13.5px] text-white/85 tabular-nums-lining">
                  · {CAFE_INFO.googleReviewCount} Google reviews
                </span>
              </div>
              <p className="mt-1.5 text-[13.5px] text-white/85 tabular-nums-lining">
                {CAFE_INFO.hoursSummary}
              </p>
              <p className="mt-0.5 text-[12.5px] text-white/85">
                Sector 9, Ulwe · Navi Mumbai
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Thin striped awning edge inspired by the outdoor awning (usage 1 of 2) */}
      <div className="awning-stripe-rule" aria-hidden="true" />
    </div>
  );
}
