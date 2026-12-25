import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from './BrandLogo';
import { CAFE_INFO, getWhatsAppUrl } from '../data/cafeData';

const NAV_LINKS = [
  { label: 'About', to: '/#about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/#gallery' },
  { label: 'Reviews', to: '/#reviews' },
  { label: 'Visit', to: '/#visit' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const waHref = getWhatsAppUrl(
    "Hi Hugs & Mugs! I'd like to enquire about seating / reserve a table at the Ulwe cafe."
  );

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[60] text-coffee border-b transition-all duration-200 ease-out ${
          scrolled && !drawerOpen ? 'header-frosted' : 'header-solid'
        }`}
      >
        <div className="max-w-container mx-auto px-5 md:px-8 lg:px-12 h-[62px] md:h-[74px] flex items-center justify-between gap-4">
          <Link
            to="/"
            aria-label={`${CAFE_INFO.name} Home`}
            className="relative shrink-0 inline-flex items-center rounded-[4px] transition-opacity duration-200 hover:opacity-85"
          >
            {/* Subtle looping steam wisps rising above the header cups icon (logo untouched) */}
            <svg
              aria-hidden="true"
              width="24"
              height="14"
              viewBox="0 0 24 14"
              fill="none"
              className="absolute -top-2 left-[1px] pointer-events-none overflow-visible"
            >
              <path
                d="M7 13c-1.2-2.2 1.2-4.2 0-6.5-.8-1.5.2-2.8.8-3.8"
                stroke="#5C4A42"
                strokeWidth="1.2"
                strokeLinecap="round"
                className="steam-wisp"
              />
              <path
                d="M12.5 13c-1.1-2.3 1.3-4.6 0-7-.7-1.4.2-2.6.9-3.6"
                stroke="#5C4A42"
                strokeWidth="1.15"
                strokeLinecap="round"
                className="steam-wisp steam-wisp-2"
              />
              <path
                d="M18 13c-1-2 1.1-3.8 0-6-.6-1.3.1-2.5.7-3.4"
                stroke="#5C4A42"
                strokeWidth="1.1"
                strokeLinecap="round"
                className="steam-wisp steam-wisp-3"
              />
            </svg>
            <BrandLogo variant="dark" compact />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7 lg:gap-8">
            {NAV_LINKS.map((item) => {
              const active = item.to === '/menu' && pathname === '/menu';
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`relative text-[14.5px] font-medium tracking-[0.01em] py-1.5 text-coffee transition-colors duration-200 ${
                    active ? 'font-semibold' : 'hover:text-brick'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-brick rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="w-10 h-10 rounded-btn inline-flex items-center justify-center border border-coffee/35 text-coffee hover:border-brick hover:text-brick active:scale-[0.97] transition-all duration-200"
            >
              <MessageCircle className="w-[18px] h-[18px]" strokeWidth={1.7} />
            </a>
            <Link
              to="/menu"
              className="h-10 px-5 rounded-btn inline-flex items-center bg-brick text-white hover:bg-brick-hover active:scale-[0.98] text-[13.5px] font-semibold tracking-[0.01em] transition-all duration-200"
            >
              View menu
            </Link>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            className="md:hidden w-11 h-11 rounded-btn inline-flex items-center justify-center text-coffee hover:bg-cream-muted active:scale-[0.96] transition-all duration-150"
          >
            {drawerOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Full-Height Warm Cream Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[55] md:hidden bg-cream pt-[78px] pb-24 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-wood-hairline">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                  className="py-5 font-display text-[28px] font-medium text-coffee tracking-[-0.02em] hover:text-brick active:text-brick transition-colors duration-150"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-7 border-t border-wood/40 space-y-3 text-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-coffee-muted">
                {CAFE_INFO.eyebrowTagline}
              </p>
              <p className="text-coffee leading-relaxed">{CAFE_INFO.addressShort}</p>
              <p className="text-coffee-muted tabular-nums-lining">{CAFE_INFO.hoursSummary}</p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex items-center justify-center h-11 px-4 rounded-btn border border-wood text-coffee font-semibold text-sm hover:bg-cream-muted transition-colors duration-200"
                >
                  {CAFE_INFO.phoneDisplay}
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-11 px-4 rounded-btn bg-brick text-white hover:bg-brick-hover font-semibold text-sm gap-2 transition-colors duration-200"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
