import { Link } from 'react-router-dom';
import { BookOpen, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CAFE_INFO, getWhatsAppUrl } from '../data/cafeData';

/**
 * Slim 56px sticky bottom bar on mobile (< 768px) replacing cluttered floating widgets.
 * Gives cafe guests one-tap access to Call, Directions, Menu & WhatsApp.
 */
export default function MobileQuickBar() {
  const waHref = getWhatsAppUrl(
    "Hi Hugs & Mugs! I'd like to enquire about seating or the menu at Ulwe."
  );

  return (
    <nav
      aria-label="Quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-cream-soft/95 backdrop-blur-md border-t border-wood/40 pb-safe shadow-header"
    >
      <div className="grid grid-cols-4 h-[56px]">
        <a
          href={CAFE_INFO.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 text-coffee hover:text-brick active:scale-[0.95] transition-all duration-150"
        >
          <Phone className="w-[18px] h-[18px]" strokeWidth={1.65} />
          <span className="text-[10.5px] font-semibold tracking-[0.02em]">Call</span>
        </a>
        <a
          href={CAFE_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-coffee hover:text-brick active:scale-[0.95] transition-all duration-150"
        >
          <MapPin className="w-[18px] h-[18px]" strokeWidth={1.65} />
          <span className="text-[10.5px] font-semibold tracking-[0.02em]">Directions</span>
        </a>
        <Link
          to="/menu"
          className="flex flex-col items-center justify-center gap-0.5 text-brick active:scale-[0.95] transition-all duration-150"
        >
          <BookOpen className="w-[18px] h-[18px]" strokeWidth={1.75} />
          <span className="text-[10.5px] font-semibold tracking-[0.02em]">Menu</span>
        </Link>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-coffee hover:text-brick active:scale-[0.95] transition-all duration-150"
        >
          <MessageCircle className="w-[18px] h-[18px]" strokeWidth={1.65} />
          <span className="text-[10.5px] font-semibold tracking-[0.02em]">WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
