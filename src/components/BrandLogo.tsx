import { CAFE_INFO } from '../data/cafeData';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Editable brand logo component.
 * TODO (Client Asset): Replace the inline SVG clinking-mugs icon + text wordmark with
 * the client's official vector SVG files (`/images/logo-light.svg` & `/images/logo-dark.svg`)
 * once supplied.
 */
export default function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';
  const strokeColor = isLight ? '#FFFFFF' : '#3B1D14';
  const accentColor = isLight ? 'rgba(255,255,255,0.85)' : '#916845';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <g
          className="brand-cup-breathe"
          stroke={strokeColor}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Left cup */}
          <path d="M6.5 17h7.5v6.5a3.75 3.75 0 0 1-7.5 0V17Z" transform="rotate(-10 10 21)" />
          <path d="M6.5 19H5a1.6 1.6 0 0 0 0 3.2h1.5" transform="rotate(-10 10 21)" />
          {/* Right cup */}
          <path d="M22 17h7.5v6.5a3.75 3.75 0 0 1-7.5 0V17Z" transform="rotate(10 26 21)" />
          <path d="M29.5 19H31a1.6 1.6 0 0 1 0 3.2h-1.5" transform="rotate(10 26 21)" />
        </g>
        <path d="M5 29h26" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
        <g
          fill="none"
          stroke={accentColor}
          strokeLinecap="round"
          className="brand-steam"
        >
          <path d="M11.5 15c-1.2-1.6 1-2.7.1-4.3-.6-1.1-.2-2.3.6-3.2" />
          <path d="M17.7 14.5c-1.1-1.6 1.1-2.9.1-4.5-.7-1.2-.2-2.5.7-3.5" />
          <path d="M24 15c-1.2-1.6 1-2.7.1-4.3-.6-1.1-.2-2.3.6-3.2" />
        </g>
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-medium tracking-[-0.02em] ${
            compact ? 'text-[19px]' : 'text-[21px]'
          } ${isLight ? 'text-white' : 'text-coffee'}`}
        >
          {CAFE_INFO.name}
        </span>
        {!compact && (
          <span
            className={`text-[9px] font-semibold uppercase tracking-[0.2em] mt-1 ${
              isLight ? 'text-white/85' : 'text-coffee-muted'
            }`}
          >
            Ulwe
          </span>
        )}
      </span>
    </span>
  );
}
