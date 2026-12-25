import type { DietaryType } from '../data/cafeData';

interface DietaryMarkProps {
  type: DietaryType;
  lightSurface?: boolean;
}

/**
 * Standard Indian FSSAI-inspired Veg / Non-Veg square indicator.
 * Renders a neutral outlined marker when dietary status awaits menu confirmation.
 */
export default function DietaryMark({ type, lightSurface = true }: DietaryMarkProps) {
  if (type === 'veg') {
    return (
      <span
        className={`inline-flex items-center justify-center w-[16px] h-[16px] rounded-[3px] border shrink-0 ${
          lightSurface ? 'border-veg bg-cream-soft' : 'border-[#73C68A] bg-navy'
        }`}
        title="Vegetarian"
        aria-label="Vegetarian"
      >
        <span
          className={`w-[7px] h-[7px] rounded-full ${
            lightSurface ? 'bg-veg' : 'bg-[#73C68A]'
          }`}
        />
      </span>
    );
  }

  if (type === 'nonveg') {
    return (
      <span
        className={`inline-flex items-center justify-center w-[16px] h-[16px] rounded-[3px] border shrink-0 ${
          lightSurface ? 'border-nonveg bg-cream-soft' : 'border-[#E68A8B] bg-navy'
        }`}
        title="Non-Vegetarian"
        aria-label="Non-Vegetarian"
      >
        <span
          className={`w-[7px] h-[7px] rounded-full ${
            lightSurface ? 'bg-nonveg' : 'bg-[#E68A8B]'
          }`}
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center w-[16px] h-[16px] rounded-[3px] border shrink-0 ${
        lightSurface ? 'border-wood/60' : 'border-cream/40'
      }`}
      title="Veg / Non-Veg to be confirmed from official menu"
      aria-label="Dietary tag pending confirmation"
    >
      <span
        className={`w-[5px] h-[5px] rounded-full ${
          lightSurface ? 'bg-coffee-muted/50' : 'bg-cream/45'
        }`}
      />
    </span>
  );
}
