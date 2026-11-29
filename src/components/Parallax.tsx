import React, { useRef } from 'react';
import { motion, useReducedMotion, useTransform } from 'motion/react';
import { useSectionParallax } from '../lib/useParallax';

interface ParallaxLayerProps {
  children: React.ReactNode;
  offset?: number;
  desktopOnly?: boolean;
  className?: string;
}

/**
 * Wraps a visual column or card cluster to glide visibly on scroll without altering layout geometry.
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  offset = 36,
  desktopOnly = false,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { y } = useSectionParallax(ref, [-offset, offset], { desktopOnly });

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full">
        {children}
      </motion.div>
    </div>
  );
};

interface ParallaxMediaProps {
  children: React.ReactNode;
  distance?: number;
  scale?: number;
  className?: string;
}

/**
 * Moves photography/backdrops noticeably inside an overflow-hidden frame during scroll.
 * Default overscale (1.22x) covers the full vertical travel distance so frame edges stay full.
 */
export const ParallaxMedia: React.FC<ParallaxMediaProps> = ({
  children,
  distance = 32,
  scale = 1.22,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { y, scrollYProgress } = useSectionParallax(ref, [-distance, distance]);
  const dynamicScale = useTransform(scrollYProgress, [0, 0.5, 1], [scale, scale + 0.04, scale]);

  return (
    <div ref={ref} className={`w-full h-full ${className}`}>
      <motion.div
        style={shouldReduceMotion ? undefined : { y, scale: dynamicScale }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};
