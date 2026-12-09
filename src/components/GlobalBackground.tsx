import React from 'react';

/**
 * Global GPU-lightweight Civic Architectural Grid + Soft Ambient Glow + Fine Paper Grain.
 * Uses a single fixed pointer-events-none layer so scrolling across mobile & desktop stays locked at 60fps
 * with zero backdrop-filter repaints and full Light/Dark mode harmony.
 */
export const GlobalBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-clip select-none"
    >
      {/* Layer 1: Soft Executive Atmospheric Radial Glows (static CSS, zero blur filters) */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background: [
            'radial-gradient(62% 48% at 86% 6%, rgba(30, 64, 175, 0.085) 0%, rgba(30, 64, 175, 0.025) 45%, transparent 74%)',
            'radial-gradient(52% 44% at 10% 34%, rgba(16, 185, 129, 0.065) 0%, rgba(16, 185, 129, 0.015) 46%, transparent 72%)',
            'radial-gradient(56% 46% at 84% 76%, rgba(217, 119, 6, 0.055) 0%, transparent 70%)',
            'radial-gradient(60% 45% at 16% 88%, rgba(51, 65, 85, 0.06) 0%, transparent 72%)',
          ].join(', '),
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background: [
            'radial-gradient(60% 48% at 84% 8%, rgba(59, 130, 246, 0.13) 0%, rgba(37, 99, 235, 0.035) 45%, transparent 74%)',
            'radial-gradient(50% 44% at 12% 36%, rgba(16, 185, 129, 0.085) 0%, rgba(16, 185, 129, 0.02) 45%, transparent 72%)',
            'radial-gradient(55% 46% at 82% 78%, rgba(245, 158, 11, 0.06) 0%, transparent 70%)',
            'radial-gradient(58% 44% at 18% 88%, rgba(148, 163, 184, 0.06) 0%, transparent 72%)',
          ].join(', '),
        }}
      />

      {/* Layer 2: Civic Architectural Blueprint Grid with subtle compositor-only scroll drift */}
      <div className="absolute -inset-y-16 inset-x-0 bg-civic-grid bg-civic-drift" />

      {/* Layer 3: Subtle Architectural Compass & Horizon Arcs (crisp lightweight vector) */}
      <svg
        className="absolute -top-24 -right-24 w-[520px] h-[520px] sm:w-[760px] sm:h-[760px] text-slate-900/[0.06] dark:text-blue-200/[0.06]"
        viewBox="0 0 600 600"
        fill="none"
      >
        <circle cx="380" cy="220" r="240" stroke="currentColor" strokeWidth="1" />
        <circle cx="380" cy="220" r="170" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="380" cy="220" r="96" stroke="currentColor" strokeWidth="1" />
        <line x1="110" y1="220" x2="600" y2="220" stroke="currentColor" strokeWidth="1" />
        <line x1="380" y1="0" x2="380" y2="490" stroke="currentColor" strokeWidth="1" />
      </svg>

      <svg
        className="absolute -bottom-28 -left-24 w-[460px] h-[460px] sm:w-[680px] sm:h-[680px] text-emerald-950/[0.05] dark:text-emerald-200/[0.05]"
        viewBox="0 0 600 600"
        fill="none"
      >
        <circle cx="210" cy="390" r="230" stroke="currentColor" strokeWidth="1" />
        <circle cx="210" cy="390" r="150" stroke="currentColor" strokeWidth="1" strokeDasharray="5 7" />
        <line x1="0" y1="390" x2="470" y2="390" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* Layer 4: Fixed Editorial Fine Paper Grain (zero scroll cost) */}
      <div className="absolute inset-0 bg-editorial-grain opacity-[0.028] dark:opacity-[0.04] mix-blend-multiply dark:mix-blend-soft-light" />
    </div>
  );
};
