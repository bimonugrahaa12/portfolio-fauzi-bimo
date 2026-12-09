import React, { useEffect, useRef } from 'react';

const MAX_PULSES = 6;
const LIGHT_COLORS = ['#1D4ED8', '#059669', '#334155', '#D97706'] as const;
const DARK_COLORS = ['#60A5FA', '#34D399', '#CBD5E1', '#FBBF24'] as const;

/**
 * Interactive 60fps Canvas 2D Civic Constellation + Spring Cursor Spotlight + Click Shockwaves.
 * Pre-allocates all TypedArrays (zero hot-loop GC), scales for Retina DPR (capped at 2x),
 * pauses offscreen, and degrades cleanly to a single static render under prefers-reduced-motion.
 */
export const GlobalBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;
    let isDark = document.documentElement.classList.contains('dark');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodeCount = width < 768 ? 34 : 72;
    let linkDist = width < 768 ? 115 : 155;
    let pointerRadius = width < 768 ? 140 : 210;

    // Pre-allocated flat pools (zero allocations in RAF loop)
    const MAX_NODES = 80;
    const px = new Float32Array(MAX_NODES);
    const py = new Float32Array(MAX_NODES);
    const vx = new Float32Array(MAX_NODES);
    const vy = new Float32Array(MAX_NODES);
    const radius = new Float32Array(MAX_NODES);
    const colorIdx = new Uint8Array(MAX_NODES);
    const phase = new Float32Array(MAX_NODES);

    // Click/tap shockwave ring buffer
    const pulseX = new Float32Array(MAX_PULSES);
    const pulseY = new Float32Array(MAX_PULSES);
    const pulseR = new Float32Array(MAX_PULSES);
    const pulseAlpha = new Float32Array(MAX_PULSES);
    let nextPulse = 0;

    // Spring-smoothed pointer spotlight state
    let targetX = width * 0.72;
    let targetY = height * 0.3;
    let curX = targetX;
    let curY = targetY;
    let pointerActive = false;

    // Passive scroll inertia tracking
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const initNodes = () => {
      nodeCount = Math.min(MAX_NODES, width < 768 ? 34 : width < 1200 ? 56 : 74);
      linkDist = width < 768 ? 118 : 158;
      pointerRadius = width < 768 ? 145 : 215;

      for (let i = 0; i < nodeCount; i++) {
        px[i] = Math.random() * width;
        py[i] = Math.random() * height;
        const speed = 0.22 + Math.random() * 0.34;
        const angle = Math.random() * Math.PI * 2;
        vx[i] = Math.cos(angle) * speed;
        vy[i] = Math.sin(angle) * speed;
        radius[i] = 1.6 + Math.random() * 2.1;
        // Weight toward civic blue & emerald, occasional slate/amber accent
        const r = Math.random();
        colorIdx[i] = r < 0.44 ? 0 : r < 0.76 ? 1 : r < 0.92 ? 2 : 3;
        phase[i] = Math.random() * Math.PI * 2;
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const spawnPulse = (x: number, y: number) => {
      const idx = nextPulse;
      nextPulse = (nextPulse + 1) % MAX_PULSES;
      pulseX[idx] = x;
      pulseY[idx] = y;
      pulseR[idx] = 8;
      pulseAlpha[idx] = 0.7;

      // Apply physical radial impulse to nearby nodes
      const blastRadius = pointerRadius * 1.15;
      const blastSq = blastRadius * blastRadius;
      for (let i = 0; i < nodeCount; i++) {
        const dx = px[i] - x;
        const dy = py[i] - y;
        const dSq = dx * dx + dy * dy;
        if (dSq > 1 && dSq < blastSq) {
          const dist = Math.sqrt(dSq);
          const force = (1 - dist / blastRadius) * 3.2;
          vx[i] += (dx / dist) * force;
          vy[i] += (dy / dist) * force;
        }
      }
    };

    const renderFrame = (timeSec: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      const colors = isDark ? DARK_COLORS : LIGHT_COLORS;
      const linkDistSq = linkDist * linkDist;
      const ptrRadSq = pointerRadius * pointerRadius;

      // 1. Smooth spring spotlight following cursor / touch
      const lerp = Math.min(1, dt * 8.5);
      curX += (targetX - curX) * lerp;
      curY += (targetY - curY) * lerp;

      const haloRadius = width < 768 ? 220 : 340;
      const grad = ctx.createRadialGradient(curX, curY, 0, curX, curY, haloRadius);
      if (isDark) {
        grad.addColorStop(0, pointerActive ? 'rgba(59, 130, 246, 0.20)' : 'rgba(59, 130, 246, 0.11)');
        grad.addColorStop(0.45, pointerActive ? 'rgba(16, 185, 129, 0.09)' : 'rgba(16, 185, 129, 0.04)');
        grad.addColorStop(1, 'rgba(9, 11, 16, 0)');
      } else {
        grad.addColorStop(0, pointerActive ? 'rgba(37, 99, 235, 0.14)' : 'rgba(37, 99, 235, 0.075)');
        grad.addColorStop(0.48, pointerActive ? 'rgba(16, 185, 129, 0.08)' : 'rgba(16, 185, 129, 0.035)');
        grad.addColorStop(1, 'rgba(245, 246, 248, 0)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(curX - haloRadius, curY - haloRadius, haloRadius * 2, haloRadius * 2);

      // 2. Update node positions with gentle drift, scroll inertia & pointer repulsion/magnetism
      if (!reducedMotion) {
        const scrollDrift = scrollVelocity * 0.16;
        scrollVelocity *= 0.88;
        const step = dt * 60;

        for (let i = 0; i < nodeCount; i++) {
          let x = px[i] + vx[i] * step;
          let y = py[i] + vy[i] * step - scrollDrift;

          if (pointerActive) {
            const dx = x - curX;
            const dy = y - curY;
            const dSq = dx * dx + dy * dy;
            if (dSq > 4 && dSq < ptrRadSq) {
              const dist = Math.sqrt(dSq);
              const strength = (1 - dist / pointerRadius) * 0.18 * step;
              // Gentle orbital + tactile magnetic nudge
              vx[i] += ((dx / dist) * 0.7 - (dy / dist) * 0.35) * strength;
              vy[i] += ((dy / dist) * 0.7 + (dx / dist) * 0.35) * strength;
            }
          }

          // Clamp velocity smoothly so nodes never explode
          const speedSq = vx[i] * vx[i] + vy[i] * vy[i];
          if (speedSq > 2.2) {
            vx[i] *= 0.94;
            vy[i] *= 0.94;
          } else if (speedSq < 0.04) {
            vx[i] *= 1.02;
            vy[i] *= 1.02;
          }

          // Seamless edge wrap
          if (x < -20) x = width + 20;
          else if (x > width + 20) x = -20;
          if (y < -20) y = height + 20;
          else if (y > height + 20) y = -20;

          px[i] = x;
          py[i] = y;
        }
      }

      // 3. Draw constellation links between nearby nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < nodeCount; i++) {
        const x1 = px[i];
        const y1 = py[i];

        for (let j = i + 1; j < nodeCount; j++) {
          const dx = x1 - px[j];
          const dy = y1 - py[j];
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const ratio = 1 - Math.sqrt(dSq) / linkDist;
            const alpha = ratio * (isDark ? 0.24 : 0.2);
            ctx.strokeStyle = isDark
              ? `rgba(147, 197, 253, ${alpha.toFixed(3)})`
              : `rgba(30, 64, 175, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(px[j], py[j]);
            ctx.stroke();
          }
        }

        // Interactive magnetic lines connecting cursor to nearby nodes
        if (pointerActive) {
          const pdx = x1 - curX;
          const pdy = y1 - curY;
          const pdSq = pdx * pdx + pdy * pdy;
          if (pdSq < ptrRadSq) {
            const pRatio = 1 - Math.sqrt(pdSq) / pointerRadius;
            const pAlpha = pRatio * (isDark ? 0.48 : 0.42);
            ctx.strokeStyle =
              colorIdx[i] === 1
                ? `rgba(16, 185, 129, ${pAlpha.toFixed(3)})`
                : `rgba(37, 99, 235, ${pAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.8 + pRatio * 0.9;
            ctx.beginPath();
            ctx.moveTo(curX, curY);
            ctx.lineTo(x1, y1);
            ctx.stroke();
            ctx.lineWidth = 1;
          }
        }
      }

      // 4. Draw luminous constellation nodes (with subtle hover boost near cursor)
      for (let i = 0; i < nodeCount; i++) {
        const x = px[i];
        const y = py[i];
        let boost = 0;
        if (pointerActive) {
          const dx = x - curX;
          const dy = y - curY;
          const dSq = dx * dx + dy * dy;
          if (dSq < ptrRadSq) {
            boost = 1 - Math.sqrt(dSq) / pointerRadius;
          }
        }

        const pulse = 0.85 + Math.sin(timeSec * 1.8 + phase[i]) * 0.15;
        const r = radius[i] * pulse + boost * 1.8;

        ctx.globalAlpha = (isDark ? 0.58 : 0.52) + boost * 0.42;
        ctx.fillStyle = colors[colorIdx[i]];
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        // Crisp halo ring on energized nodes near pointer
        if (boost > 0.25) {
          ctx.globalAlpha = boost * (isDark ? 0.32 : 0.24);
          ctx.strokeStyle = colors[colorIdx[i]];
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(x, y, r + 4 + boost * 3, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 5. Draw expanding click/tap shockwave rings
      for (let i = 0; i < MAX_PULSES; i++) {
        if (pulseAlpha[i] <= 0.01) continue;
        pulseR[i] += dt * 310;
        pulseAlpha[i] *= Math.pow(0.18, dt);

        ctx.globalAlpha = pulseAlpha[i] * (isDark ? 0.55 : 0.45);
        ctx.strokeStyle = isDark ? '#60A5FA' : '#1D4ED8';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(pulseX[i], pulseY[i], pulseR[i], 0, Math.PI * 2);
        ctx.stroke();

        // Inner dashed echo ring
        if (pulseR[i] > 28) {
          ctx.globalAlpha = pulseAlpha[i] * (isDark ? 0.35 : 0.28);
          ctx.strokeStyle = isDark ? '#34D399' : '#059669';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(pulseX[i], pulseY[i], pulseR[i] * 0.65, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
    };

    resize();

    let animId = 0;
    let prevTime = performance.now();

    const loop = (now: number) => {
      if (document.visibilityState === 'hidden') {
        animId = 0;
        return;
      }
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;
      renderFrame(now / 1000, dt);
      animId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reducedMotion) {
        renderFrame(0, 0.016);
        return;
      }
      if (!animId) {
        prevTime = performance.now();
        animId = requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      pointerActive = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      pointerActive = true;
      if (!reducedMotion) {
        spawnPulse(e.clientX, e.clientY);
      }
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    const onScroll = () => {
      const y = window.scrollY;
      scrollVelocity = Math.max(-28, Math.min(28, y - lastScrollY));
      lastScrollY = y;
    };

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        startLoop();
      } else if (animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion && animId) {
        cancelAnimationFrame(animId);
        animId = 0;
        renderFrame(0, 0.016);
      } else {
        startLoop();
      }
    };

    // Observe light/dark class toggle on <html> without React re-renders
    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
      if (reducedMotion) renderFrame(0, 0.016);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    reducedMotionQuery.addEventListener('change', onMotionChange);

    startLoop();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMotionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-clip select-none"
    >
      {/* Layer 1: Atmospheric executive radial washes */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background: [
            'radial-gradient(62% 50% at 86% 6%, rgba(30, 64, 175, 0.10) 0%, rgba(30, 64, 175, 0.03) 45%, transparent 74%)',
            'radial-gradient(52% 45% at 10% 34%, rgba(16, 185, 129, 0.075) 0%, transparent 72%)',
            'radial-gradient(56% 46% at 84% 76%, rgba(217, 119, 6, 0.06) 0%, transparent 70%)',
          ].join(', '),
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background: [
            'radial-gradient(60% 48% at 84% 8%, rgba(59, 130, 246, 0.15) 0%, rgba(37, 99, 235, 0.04) 45%, transparent 74%)',
            'radial-gradient(50% 44% at 12% 36%, rgba(16, 185, 129, 0.10) 0%, transparent 72%)',
            'radial-gradient(55% 46% at 82% 78%, rgba(245, 158, 11, 0.07) 0%, transparent 70%)',
          ].join(', '),
        }}
      />

      {/* Layer 2: Civic Architectural Blueprint Grid with compositor scroll drift */}
      <div className="absolute -inset-y-16 inset-x-0 bg-civic-grid bg-civic-drift" />

      {/* Layer 3: Subtle Architectural Compass Arcs */}
      <svg
        className="absolute -top-24 -right-24 w-[520px] h-[520px] sm:w-[760px] sm:h-[760px] text-blue-950/[0.065] dark:text-blue-200/[0.07]"
        viewBox="0 0 600 600"
        fill="none"
      >
        <circle cx="380" cy="220" r="240" stroke="currentColor" strokeWidth="1" />
        <circle cx="380" cy="220" r="170" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="380" cy="220" r="96" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* Layer 4: Live Interactive Magnetic Constellation & Shockwave Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Layer 5: Fixed Editorial Paper Grain */}
      <div className="absolute inset-0 bg-editorial-grain opacity-[0.024] dark:opacity-[0.036] mix-blend-multiply dark:mix-blend-soft-light" />
    </div>
  );
};
