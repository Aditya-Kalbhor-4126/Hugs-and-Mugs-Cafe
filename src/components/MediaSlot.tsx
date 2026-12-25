import type { ReactNode } from 'react';
import { Camera } from 'lucide-react';
import type { MediaAsset } from '../data/cafeData';

interface MediaSlotProps {
  media: MediaAsset;
  className?: string;
  hideBadge?: boolean;
  eager?: boolean;
  objectPosition?: string;
  children?: ReactNode;
}

const TONE_CLASSES: Record<MediaAsset['tone'], string> = {
  charcoal: 'bg-gradient-to-br from-[#434C52] via-[#373F44] to-[#282F33] text-white',
  brick: 'bg-gradient-to-br from-[#8F4A20] via-[#6F3819] to-[#3B1D14] text-white',
  espresso: 'bg-gradient-to-br from-[#323D56] via-[#273044] to-[#1A2130] text-white',
  linen: 'bg-gradient-to-br from-[#EFE6D8] via-[#E5D7C3] to-[#D4C0A6] text-coffee/85',
  amber: 'bg-gradient-to-br from-[#916845] via-[#6E4B2E] to-[#3B1D14] text-white',
  stoneware: 'bg-gradient-to-br from-[#E2D4C0] via-[#CDB89E] to-[#A68C6E] text-coffee/85',
};

/**
 * Editorial placeholder frame that renders the real photo automatically once `media.src`
 * is provided in `src/data/cafeData.ts`. Supports eager hero loading, `object-fit: cover`,
 * and custom `object-position` framing.
 */
export default function MediaSlot({
  media,
  className = '',
  hideBadge = false,
  eager = false,
  objectPosition = 'center center',
  children,
}: MediaSlotProps) {
  if (media.src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={media.src}
          alt={media.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={eager ? 'high' : 'auto'}
          style={{ objectPosition }}
          className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
        />
        {children}
      </div>
    );
  }

  const isDark = media.tone !== 'linen' && media.tone !== 'stoneware';

  return (
    <div
      role="img"
      aria-label={`${media.alt} (photo placeholder)`}
      className={`relative overflow-hidden ${TONE_CLASSES[media.tone]} ${className}`}
    >
      {/* Subtle architectural frame lines */}
      <div
        aria-hidden="true"
        className={`absolute inset-3 pointer-events-none border border-dashed rounded-[4px] ${
          isDark ? 'border-white/35' : 'border-wood/40'
        }`}
      />
      {/* Gentle diagonal texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(135deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 16px)',
        }}
      />

      {!hideBadge && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center pointer-events-none">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center mb-2.5 border ${
              isDark ? 'border-white/50 bg-white/10' : 'border-wood/45 bg-cream-soft/75'
            }`}
          >
            <Camera className="w-4 h-4" strokeWidth={1.5} />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] leading-snug max-w-[220px]">
            {media.slotLabel}
          </p>
          <p
            className={`text-[11px] mt-1 tabular-nums-lining ${
              isDark ? 'text-white/85' : 'text-coffee-muted'
            }`}
          >
            Photo Slot · {media.aspectHint}
            {media.priority ? ` · ${media.priority}` : ''}
          </p>
        </div>
      )}

      {children}
    </div>
  );
}
