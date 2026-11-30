import React from 'react';

interface ParallaxLayerProps {
  children: React.ReactNode;
  direction?: 'up' | 'down';
  desktopOnly?: boolean;
  className?: string;
}

/**
 * Wraps a visual column or card cluster using compositor-only CSS scroll timelines
 * so scroll stays locked at 60fps on mobile and desktop without JS RAF loops.
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  direction = 'up',
  desktopOnly = true,
  className = '',
}) => {
  const animClass = desktopOnly
    ? direction === 'up'
      ? 'parallax-col-up'
      : 'parallax-col-down'
    : direction === 'up'
      ? 'parallax-media-track-reverse'
      : 'parallax-media-track';

  return (
    <div className={className}>
      <div className={`h-full ${animClass}`}>{children}</div>
    </div>
  );
};

interface ParallaxMediaProps {
  children: React.ReactNode;
  reverse?: boolean;
  className?: string;
}

/**
 * Glides photography inside an overflow-hidden frame via native CSS view() timeline
 * off the main thread for butter-smooth mobile scrolling.
 */
export const ParallaxMedia: React.FC<ParallaxMediaProps> = ({
  children,
  reverse = false,
  className = '',
}) => {
  return (
    <div
      className={`w-full h-full ${
        reverse ? 'parallax-media-track-reverse' : 'parallax-media-track'
      } ${className}`}
    >
      {children}
    </div>
  );
};
