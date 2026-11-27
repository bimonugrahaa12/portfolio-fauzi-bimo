import React, { useEffect, useMemo, useRef } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';

interface AnimatedCounterProps {
  /** Metric string such as "+200", "+50", or "120%". */
  value: string;
  /** Animation duration in seconds. */
  duration?: number;
  /** Optional delay in seconds before counting starts. */
  delay?: number;
  /** Optional extra CSS classes. */
  className?: string;
}

/**
 * Animates numeric KPI values cleanly from 0 up to their target once visible,
 * using MotionValue + tabular numerals while respecting reduced-motion preferences.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  duration = 1.8,
  delay = 0.12,
  className = '',
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 'some' });
  const shouldReduceMotion = useReducedMotion();

  const parsed = useMemo(() => {
    const match = /^([^\d]*)(\d+)(.*)$/.exec(value.trim());
    if (!match) {
      return null;
    }
    return {
      prefix: match[1],
      target: Number(match[2]),
      suffix: match[3],
    };
  }, [value]);

  const count = useMotionValue(shouldReduceMotion && parsed ? parsed.target : 0);
  const formatted = useTransform(count, (latest) =>
    parsed ? `${parsed.prefix}${Math.round(latest)}${parsed.suffix}` : value
  );

  useEffect(() => {
    if (!parsed) {
      return;
    }

    if (shouldReduceMotion) {
      count.set(parsed.target);
      return;
    }

    if (!isInView) {
      return;
    }

    count.set(0);
    const controls = animate(count, parsed.target, {
      duration,
      delay,
      ease: [0.42, 0, 0.2, 1],
    });

    return () => {
      controls.stop();
    };
  }, [count, delay, duration, isInView, parsed, shouldReduceMotion]);

  if (!parsed) {
    return <span className={`tabular-nums ${className}`}>{value}</span>;
  }

  return (
    <span ref={containerRef} className={`inline-flex items-baseline tabular-nums ${className}`}>
      <span className="sr-only">{value}</span>
      <motion.span aria-hidden="true">{formatted}</motion.span>
    </span>
  );
};
