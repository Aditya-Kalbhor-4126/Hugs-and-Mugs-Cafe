import { Link } from 'react-router-dom';
import { CAFE_INFO, getWhatsAppUrl } from '../data/cafeData';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const waHref = getWhatsAppUrl("Hi Hugs & Mugs! I'd like to connect with the Ulwe cafe.");

  return (
    <footer className="site-footer bg-slate pb-footer-safe md:pb-0">
      {/* Thin striped awning edge inspired by the outdoor awning (usage 2 of 2) */}
      <div className="awning-stripe-rule" aria-hidden="true" />

      <div className="max-w-container mx-auto px-5 md:px-8 lg:px-12 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85">
              {CAFE_INFO.eyebrowTagline}
            </p>
            <p className="text-[14px] leading-relaxed text-white/85 max-w-[300px]">
              Neighborhood corner cafe in Sector 9, Ulwe. {CAFE_INFO.googleRating}★
              rated across {CAFE_INFO.googleReviewCount} Google reviews.
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h2 className="footer-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Explore
            </h2>
            <ul className="space-y-2.5 text-[14.5px]">
              <li>
                <Link to="/" className="transition-colors duration-150">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#about" className="transition-colors duration-150">
                  Our Space
                </Link>
              </li>
              <li>
                <Link to="/menu" className="transition-colors duration-150">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link to="/#gallery" className="transition-colors duration-150">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/#reviews" className="transition-colors duration-150">
                  Reviews
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Actions */}
          <div className="lg:col-span-3">
            <h2 className="footer-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Connect &amp; Order
            </h2>
            <ul className="space-y-2.5 text-[14.5px]">
              <li>
                <a
                  href={CAFE_INFO.googleReserveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150"
                >
                  Reserve a Table ↗
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150"
                >
                  WhatsApp Chat ↗
                </a>
              </li>
              <li>
                <a
                  href={CAFE_INFO.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150"
                >
                  Linktree &amp; Socials ↗
                </a>
              </li>
              <li>
                <a
                  href={CAFE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150"
                >
                  Google Maps Directions ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div className="lg:col-span-3 space-y-2.5 text-[14px]">
            <h2 className="footer-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Location &amp; Hours
            </h2>
            <p className="leading-relaxed text-white/85">{CAFE_INFO.addressFull}</p>
            <p className="tabular-nums-lining text-white/85">{CAFE_INFO.hoursSummary}</p>
            <a
              href={CAFE_INFO.phoneHref}
              className="inline-block font-semibold tabular-nums-lining pt-1 transition-colors duration-150"
            >
              {CAFE_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-white/85">
          <p>
            &copy; {new Date().getFullYear()} {CAFE_INFO.name}, Ulwe. All rights reserved.
          </p>
          <p>Menu prices &amp; GST note to be confirmed upon official menu import.</p>
        </div>
      </div>
    </footer>
  );
}
