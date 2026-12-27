import { useCallback, useEffect, useRef } from 'react';
import {
  motion,
  useAnimationControls,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from 'framer-motion';

type CloudKind = 'mist' | 'left' | 'right';

interface CloudLayerProps {
  progress: MotionValue<number>;
  kind: CloudKind;
  isActive: boolean;
}

const CLOUDS: Record<
  CloudKind,
  { src: string; start: number; end: number; scale: number; x: number; driftX: number; driftY: number; driftSeconds: number }
> = {
  mist: {
    src: '/images/cloud-1.webp',
    start: 0.1,
    end: 0.55,
    scale: 1.35,
    x: 0,
    driftX: 18,
    driftY: -12,
    driftSeconds: 20,
  },
  left: {
    src: '/images/cloud-2.webp',
    start: 0.3,
    end: 0.6,
    scale: 1.6,
    x: -70,
    driftX: -22,
    driftY: 14,
    driftSeconds: 16,
  },
  right: {
    src: '/images/cloud-3.webp',
    start: 0.35,
    end: 0.65,
    scale: 1.75,
    x: 70,
    driftX: 24,
    driftY: -12,
    driftSeconds: 18,
  },
};

function easeInOutRange(value: number, start: number, end: number) {
  const progress = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return progress * progress * (3 - 2 * progress);
}

export default function CloudLayer({ progress, kind, isActive }: CloudLayerProps) {
  const cloud = CLOUDS[kind];
  const idleControls = useAnimationControls();
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const x = useTransform(
    progress,
    (value) => `${cloud.x * easeInOutRange(value, cloud.start, cloud.end)}%`
  );
  const scale = useTransform(
    progress,
    (value) => 1 + (cloud.scale - 1) * easeInOutRange(value, cloud.start, cloud.end)
  );
  const opacity = useTransform(
    progress,
    (value) => 1 - easeInOutRange(value, cloud.start, cloud.end)
  );

  const startIdleDrift = useCallback(() => {
    void idleControls.start({
      x: cloud.driftX,
      y: cloud.driftY,
      transition: {
        duration: cloud.driftSeconds,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatType: 'reverse',
      },
    });
  }, [cloud.driftSeconds, cloud.driftX, cloud.driftY, idleControls]);

  useEffect(() => {
    if (!isActive) {
      idleControls.stop();
      idleControls.set({ x: 0, y: 0 });
      if (idleTimer.current) clearTimeout(idleTimer.current);
      return;
    }

    startIdleDrift();

    return () => {
      idleControls.stop();
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [idleControls, isActive, startIdleDrift]);

  useMotionValueEvent(progress, 'change', () => {
    if (!isActive) return;
    idleControls.stop();
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      idleTimer.current = null;
      startIdleDrift();
    }, 500);
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-[20%] z-[2]"
      style={{ x, scale, opacity, willChange: 'transform, opacity' }}
    >
      <motion.div className="h-full w-full" animate={idleControls}>
        <img
          src={cloud.src}
          alt=""
          draggable={false}
          decoding="async"
          className="h-full w-full select-none object-cover"
          style={{ willChange: 'transform' }}
        />
      </motion.div>
    </motion.div>
  );
}
