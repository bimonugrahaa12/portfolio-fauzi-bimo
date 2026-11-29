import type React from 'react';
import { useEffect, useState } from 'react';
import {
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type UseScrollOptions,
} from 'motion/react';

const PARALLAX_SPRING = {
  stiffness: 110,
  damping: 26,
  mass: 0.25,
};

function useIsDesktopViewport(): boolean {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

/**
 * Shared scroll-linked vertical offset hook driven cleanly on the GPU compositor.
 * Returns static 0 when prefers-reduced-motion is enabled or when restricted to desktop below 1024px.
 */
export function useSectionParallax(
  targetRef: React.RefObject<HTMLElement | null>,
  offsetRange: [number, number],
  options?: {
    desktopOnly?: boolean;
    offset?: UseScrollOptions['offset'];
  },
): { y: MotionValue<number>; scrollYProgress: MotionValue<number>; active: boolean } {
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useIsDesktopViewport();
  const desktopOnly = options?.desktopOnly ?? false;
  const active = !shouldReduceMotion && (!desktopOnly || isDesktop);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: options?.offset ?? ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, PARALLAX_SPRING);
  const rawY = useTransform(smoothProgress, [0, 1], offsetRange);
  const zeroY = useTransform(smoothProgress, () => 0);

  return {
    y: active ? rawY : zeroY,
    scrollYProgress: smoothProgress,
    active,
  };
}
