import { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  ParkingCircle,
  Phone,
} from 'lucide-react';
import { CAFE_INFO, getWhatsAppUrl } from '../data/cafeData';

function getIsOpenNowIST(): boolean {
  try {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      hour12: false,
    });
    const hour = Number(formatter.format(new Date()));
    return hour >= CAFE_INFO.hoursOpenHour24 && hour < CAFE_INFO.hoursCloseHour24;
  } catch {
    return false;
  }
}

export default function VisitSection() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  const isOpenNow = useMemo(() => getIsOpenNowIST(), []);
  const waHref = getWhatsAppUrl(
    "Hi Hugs & Mugs! I'd like to check seating availability or ask about a group booking at Ulwe."
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.addressFull);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in restricted browsers — fall back silently
    }
  };

  return (
    <section id="visit" className="py-16 md:py-24 lg:py-28 bg-cream">
      <div className="max-w-container mx-auto px-5 md:px-8 lg:px-12">
        <div className="max-w-[560px] mb-10 md:mb-12">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-brick mb-3">
            Visit &amp; Hours
          </p>
          <h2 className="font-display font-medium text-[30px] md:text-[42px] leading-[1.12] tracking-[-0.02em] text-coffee">
            Find us on the corner in Sector 9, Ulwe.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Details Stack (first on mobile for instant utility) */}
          <div className="lg:col-span-5 lg:order-2 flex flex-col justify-between gap-6">
            <div className="bg-cream-soft border border-wood/40 rounded-card p-6 md:p-7 shadow-warm space-y-6">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-brick shrink-0 mt-0.5" strokeWidth={1.6} />
                <div className="flex-1 min-w-0">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-coffee-muted">
                    Address
                  </p>
                  <p className="text-[15.5px] text-coffee leading-relaxed mt-1">
                    {CAFE_INFO.addressFull}
                  </p>
                  <p className="text-[12.5px] text-coffee-muted mt-1">
                    Plus Code: {CAFE_INFO.plusCode}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brick hover:text-brick-hover transition-colors duration-150"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Address copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy address
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5 pt-5 border-t border-wood-hairline">
                <Clock className="w-5 h-5 text-brick shrink-0 mt-0.5" strokeWidth={1.6} />
                <div className="flex-1">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-coffee-muted">
                      Opening Hours
                    </p>
                    {CAFE_INFO.hoursConfirmedByClient ? (
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          isOpenNow
                            ? 'bg-veg/10 text-veg'
                            : 'bg-slate/10 text-coffee-muted'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isOpenNow ? 'bg-veg' : 'bg-coffee-muted'
                          }`}
                        />
                        {isOpenNow ? 'Open Now' : 'Closed'}
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-cream-muted text-coffee-muted">
                        Confirm holiday hours
                      </span>
                    )}
                  </div>
                  <p className="text-[15.5px] text-coffee font-medium tabular-nums-lining mt-1">
                    {CAFE_INFO.hoursSummary}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5 pt-5 border-t border-wood-hairline">
                <Phone className="w-5 h-5 text-brick shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-coffee-muted">
                    Phone
                  </p>
                  <a
                    href={CAFE_INFO.phoneHref}
                    className="text-[16px] font-semibold text-coffee hover:text-brick tabular-nums-lining mt-1 inline-block transition-colors duration-150"
                  >
                    {CAFE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Parking & Accessibility (Honest) */}
              <div className="flex items-start gap-3.5 pt-5 border-t border-wood-hairline">
                <ParkingCircle
                  className="w-5 h-5 text-brick shrink-0 mt-0.5"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-coffee-muted">
                    Parking &amp; Access
                  </p>
                  <p className="text-[14px] text-coffee mt-1">{CAFE_INFO.parkingNote}</p>
                  <p className="text-[12.5px] text-coffee-muted mt-1 leading-relaxed">
                    {CAFE_INFO.accessibilityHonestNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={CAFE_INFO.googleReserveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-5 rounded-btn bg-slate text-cream hover:bg-navy active:scale-[0.98] inline-flex items-center justify-center gap-2 text-[14.5px] font-semibold transition-all duration-200"
                >
                  Reserve a Table
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" strokeWidth={1.7} />
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-5 rounded-btn bg-brick text-cream hover:bg-brick-hover active:scale-[0.98] inline-flex items-center justify-center gap-2 text-[14.5px] font-semibold shadow-warm transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                  WhatsApp Us
                </a>
              </div>

              {/* Delivery Strip (Restrained — Zomato & Swiggy active per Google Maps) */}
              <div className="px-4 py-3 rounded-btn bg-cream-muted border border-wood/35 flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
                <span className="font-medium text-coffee-muted">Order delivery:</span>
                <div className="flex items-center gap-3">
                  {CAFE_INFO.zomatoUrl ? (
                    <a
                      href={CAFE_INFO.zomatoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-coffee hover:text-brick underline underline-offset-4 transition-colors duration-150"
                    >
                      Zomato ↗
                    </a>
                  ) : (
                    <span
                      className="font-semibold text-coffee-muted"
                      title="Paste exact Zomato URL in src/data/cafeData.ts"
                    >
                      Zomato [Link TBD]
                    </span>
                  )}
                  <span className="text-wood/50">|</span>
                  {CAFE_INFO.swiggyUrl ? (
                    <a
                      href={CAFE_INFO.swiggyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-coffee hover:text-brick underline underline-offset-4 transition-colors duration-150"
                    >
                      Swiggy ↗
                    </a>
                  ) : (
                    <span
                      className="font-semibold text-coffee-muted"
                      title="Paste exact Swiggy URL in src/data/cafeData.ts"
                    >
                      Swiggy [Link TBD]
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Performance-Safe Lazy Google Map Card framed in Wood */}
          <div className="lg:col-span-7 lg:order-1 poster-frame overflow-hidden flex flex-col min-h-[340px] lg:min-h-[480px] p-0">
            {mapLoaded ? (
              <iframe
                title="Hugs & Mugs Ulwe Location Map"
                src="https://maps.google.com/maps?q=Hugs%20And%20Mugs%20Bhagwati%20Imperia%20Sector%209%20Ulwe&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[380px] border-0 flex-1"
              />
            ) : (
              <div className="relative flex-1 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFE7DA] via-[#E6DAC6] to-[#D8C7AF]">
                {/* Stylized minimal road grid background */}
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
                  viewBox="0 0 600 400"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <path d="M-20 120 Q 240 160 620 90" stroke="#FCF8F2" strokeWidth="14" fill="none" />
                  <path d="M-20 280 Q 280 230 620 310" stroke="#FCF8F2" strokeWidth="10" fill="none" />
                  <path d="M180 -20 L 260 420" stroke="#FCF8F2" strokeWidth="12" fill="none" />
                  <path d="M410 -20 L 350 420" stroke="#FCF8F2" strokeWidth="8" fill="none" />
                  <path d="M0 200 L 600 200" stroke="#916845" strokeWidth="1.5" strokeDasharray="6 6" fill="none" />
                </svg>

                <div className="relative z-10 flex flex-col items-center max-w-[320px]">
                  <div className="w-12 h-12 rounded-full bg-brick text-cream flex items-center justify-center shadow-warm mb-3.5">
                    <MapPin className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <p className="font-display text-[22px] font-medium text-coffee">
                    {CAFE_INFO.name}
                  </p>
                  <p className="text-[13.5px] text-coffee-muted mt-1">
                    Bhagwati Imperia · Sector 9, Ulwe
                  </p>
                  <p className="text-[12px] text-coffee-muted mt-0.5 tabular-nums-lining">
                    {CAFE_INFO.plusCode}
                  </p>

                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="mt-5 h-10 px-5 rounded-btn bg-slate text-cream hover:bg-navy active:scale-[0.98] text-[13.5px] font-semibold transition-all duration-200"
                  >
                    Load interactive map
                  </button>
                </div>
              </div>
            )}

            {/* Persistent Native Directions Strip */}
            <div className="bg-cream-soft border-t border-wood/35 px-5 py-3.5 flex items-center justify-between gap-4">
              <span className="text-[13px] text-coffee-muted truncate">
                {CAFE_INFO.addressShort}
              </span>
              <a
                href={CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-brick hover:text-brick-hover whitespace-nowrap shrink-0 transition-colors duration-150"
              >
                <Navigation className="w-3.5 h-3.5" strokeWidth={1.8} />
                Get directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
