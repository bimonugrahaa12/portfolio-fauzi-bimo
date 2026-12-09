import React, { useEffect, useRef } from 'react';

const MAX_PULSES = 6;
const MAX_SPARKS = 48;
const LIGHT_COLORS = ['#1D4ED8', '#059669', '#334155', '#EA580C'] as const;
const DARK_COLORS = ['#60A5FA', '#34D399', '#CBD5E1', '#FB923C'] as const;
const GOAL_SPARK_COLORS = ['#F97316', '#FBBF24', '#10B981', '#3B82F6', '#FFFFFF'] as const;

export interface GoalBurstDetail {
  x: number;
  y: number;
  points: number;
}

/**
 * Interactive 60fps Canvas 2D Civic Constellation + FIBA 3x3 Half-Court Blueprint
 * + Spring Cursor Spotlight + Click Shockwaves + Goal Confetti Celebration.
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
    let nodeCount = width < 768 ? 32 : 68;
    let linkDist = width < 768 ? 115 : 155;
    let pointerRadius = width < 768 ? 140 : 210;

    // Pre-allocated constellation pools (zero allocations in RAF loop)
    const MAX_NODES = 76;
    const px = new Float32Array(MAX_NODES);
    const py = new Float32Array(MAX_NODES);
    const vx = new Float32Array(MAX_NODES);
    const vy = new Float32Array(MAX_NODES);
    const radius = new Float32Array(MAX_NODES);
    const colorIdx = new Uint8Array(MAX_NODES);
    const phase = new Float32Array(MAX_NODES);

    // Click / goal shockwave ring buffer
    const pulseX = new Float32Array(MAX_PULSES);
    const pulseY = new Float32Array(MAX_PULSES);
    const pulseR = new Float32Array(MAX_PULSES);
    const pulseAlpha = new Float32Array(MAX_PULSES);
    const pulseGold = new Uint8Array(MAX_PULSES);
    let nextPulse = 0;

    // Pre-allocated goal celebration spark pool
    const sx = new Float32Array(MAX_SPARKS);
    const sy = new Float32Array(MAX_SPARKS);
    const svx = new Float32Array(MAX_SPARKS);
    const svy = new Float32Array(MAX_SPARKS);
    const sLife = new Float32Array(MAX_SPARKS);
    const sSize = new Float32Array(MAX_SPARKS);
    const sCol = new Uint8Array(MAX_SPARKS);

    // Spring-smoothed pointer spotlight state
    let targetX = width * 0.72;
    let targetY = height * 0.3;
    let curX = targetX;
    let curY = targetY;
    let pointerActive = false;

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const initNodes = () => {
      nodeCount = Math.min(MAX_NODES, width < 768 ? 32 : width < 1200 ? 52 : 68);
      linkDist = width < 768 ? 118 : 156;
      pointerRadius = width < 768 ? 145 : 215;

      for (let i = 0; i < nodeCount; i++) {
        px[i] = Math.random() * width;
        py[i] = Math.random() * height;
        const speed = 0.22 + Math.random() * 0.34;
        const angle = Math.random() * Math.PI * 2;
        vx[i] = Math.cos(angle) * speed;
        vy[i] = Math.sin(angle) * speed;
        radius[i] = 1.6 + Math.random() * 2.0;
        const r = Math.random();
        colorIdx[i] = r < 0.42 ? 0 : r < 0.72 ? 1 : r < 0.88 ? 2 : 3;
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

    const spawnPulse = (x: number, y: number, isGoal = false) => {
      const idx = nextPulse;
      nextPulse = (nextPulse + 1) % MAX_PULSES;
      pulseX[idx] = x;
      pulseY[idx] = y;
      pulseR[idx] = isGoal ? 12 : 8;
      pulseAlpha[idx] = isGoal ? 0.95 : 0.65;
      pulseGold[idx] = isGoal ? 1 : 0;

      const blastRadius = pointerRadius * (isGoal ? 1.6 : 1.15);
      const blastSq = blastRadius * blastRadius;
      for (let i = 0; i < nodeCount; i++) {
        const dx = px[i] - x;
        const dy = py[i] - y;
        const dSq = dx * dx + dy * dy;
        if (dSq > 1 && dSq < blastSq) {
          const dist = Math.sqrt(dSq);
          const force = (1 - dist / blastRadius) * (isGoal ? 5.2 : 3.0);
          vx[i] += (dx / dist) * force;
          vy[i] += (dy / dist) * force;
        }
      }
    };

    const spawnGoalCelebration = (x: number, y: number, points: number) => {
      spawnPulse(x, y, true);
      const count = points >= 3 ? MAX_SPARKS : 32;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * 0.9 + Math.random() * Math.PI * 1.8;
        const speed = 120 + Math.random() * 270;
        sx[i] = x + (Math.random() - 0.5) * 16;
        sy[i] = y + (Math.random() - 0.5) * 10;
        svx[i] = Math.cos(angle) * speed;
        svy[i] = Math.sin(angle) * speed - 90;
        sLife[i] = 1;
        sSize[i] = 2.6 + Math.random() * 3.4;
        sCol[i] = i % GOAL_SPARK_COLORS.length;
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
        grad.addColorStop(0.45, pointerActive ? 'rgba(249, 115, 22, 0.08)' : 'rgba(16, 185, 129, 0.04)');
        grad.addColorStop(1, 'rgba(9, 11, 16, 0)');
      } else {
        grad.addColorStop(0, pointerActive ? 'rgba(37, 99, 235, 0.13)' : 'rgba(37, 99, 235, 0.07)');
        grad.addColorStop(0.48, pointerActive ? 'rgba(234, 88, 12, 0.075)' : 'rgba(16, 185, 129, 0.035)');
        grad.addColorStop(1, 'rgba(245, 246, 248, 0)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(curX - haloRadius, curY - haloRadius, haloRadius * 2, haloRadius * 2);

      // 2. Update node positions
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
              vx[i] += ((dx / dist) * 0.7 - (dy / dist) * 0.35) * strength;
              vy[i] += ((dy / dist) * 0.7 + (dx / dist) * 0.35) * strength;
            }
          }

          const speedSq = vx[i] * vx[i] + vy[i] * vy[i];
          if (speedSq > 2.2) {
            vx[i] *= 0.94;
            vy[i] *= 0.94;
          } else if (speedSq < 0.04) {
            vx[i] *= 1.02;
            vy[i] *= 1.02;
          }

          if (x < -20) x = width + 20;
          else if (x > width + 20) x = -20;
          if (y < -20) y = height + 20;
          else if (y > height + 20) y = -20;

          px[i] = x;
          py[i] = y;
        }
      }

      // 3. Draw constellation links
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
            const alpha = ratio * (isDark ? 0.22 : 0.18);
            ctx.strokeStyle = isDark
              ? `rgba(147, 197, 253, ${alpha.toFixed(3)})`
              : `rgba(30, 64, 175, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(px[j], py[j]);
            ctx.stroke();
          }
        }

        if (pointerActive) {
          const pdx = x1 - curX;
          const pdy = y1 - curY;
          const pdSq = pdx * pdx + pdy * pdy;
          if (pdSq < ptrRadSq) {
            const pRatio = 1 - Math.sqrt(pdSq) / pointerRadius;
            const pAlpha = pRatio * (isDark ? 0.45 : 0.38);
            ctx.strokeStyle =
              colorIdx[i] === 3
                ? `rgba(249, 115, 22, ${pAlpha.toFixed(3)})`
                : colorIdx[i] === 1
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

      // 4. Draw luminous constellation nodes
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
        const r = radius[i] * pulse + boost * 1.7;

        ctx.globalAlpha = (isDark ? 0.56 : 0.5) + boost * 0.42;
        ctx.fillStyle = colors[colorIdx[i]];
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        if (boost > 0.25) {
          ctx.globalAlpha = boost * (isDark ? 0.3 : 0.22);
          ctx.strokeStyle = colors[colorIdx[i]];
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(x, y, r + 4 + boost * 3, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 5. Draw expanding click & goal shockwaves
      for (let i = 0; i < MAX_PULSES; i++) {
        if (pulseAlpha[i] <= 0.01) continue;
        const isGoal = pulseGold[i] === 1;
        pulseR[i] += dt * (isGoal ? 420 : 310);
        pulseAlpha[i] *= Math.pow(isGoal ? 0.14 : 0.18, dt);

        ctx.globalAlpha = pulseAlpha[i] * (isDark ? 0.65 : 0.55);
        ctx.strokeStyle = isGoal ? '#F97316' : isDark ? '#60A5FA' : '#1D4ED8';
        ctx.lineWidth = isGoal ? 2.4 : 1.5;
        ctx.beginPath();
        ctx.arc(pulseX[i], pulseY[i], pulseR[i], 0, Math.PI * 2);
        ctx.stroke();

        if (pulseR[i] > 28) {
          ctx.globalAlpha = pulseAlpha[i] * (isDark ? 0.45 : 0.35);
          ctx.strokeStyle = isGoal ? '#FBBF24' : isDark ? '#34D399' : '#059669';
          ctx.lineWidth = isGoal ? 1.5 : 1;
          ctx.beginPath();
          ctx.arc(pulseX[i], pulseY[i], pulseR[i] * 0.65, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 6. Draw goal celebration sparks / confetti with gravity
      for (let i = 0; i < MAX_SPARKS; i++) {
        if (sLife[i] <= 0.02) continue;
        svy[i] += 540 * dt; // gravity
        svx[i] *= 0.985;
        sx[i] += svx[i] * dt;
        sy[i] += svy[i] * dt;
        sLife[i] -= dt * 1.15;

        if (sLife[i] > 0) {
          ctx.globalAlpha = Math.min(1, sLife[i] * 1.2);
          ctx.fillStyle = GOAL_SPARK_COLORS[sCol[i]];
          const sz = sSize[i] * (0.5 + sLife[i] * 0.5);
          ctx.fillRect(sx[i] - sz * 0.5, sy[i] - sz * 0.5, sz, sz * 1.35);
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
        spawnPulse(e.clientX, e.clientY, false);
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

    const onGoalBurst = (e: Event) => {
      const custom = e as CustomEvent<GoalBurstDetail>;
      if (!reducedMotion && custom.detail) {
        spawnGoalCelebration(custom.detail.x, custom.detail.y, custom.detail.points);
      }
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
    window.addEventListener('fiba-goal-burst', onGoalBurst);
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
      window.removeEventListener('fiba-goal-burst', onGoalBurst);
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMotionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-clip select-none"
    >
      {/* Layer 1: Atmospheric executive + hardwood court radial washes */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background: [
            'radial-gradient(62% 50% at 86% 6%, rgba(30, 64, 175, 0.09) 0%, rgba(30, 64, 175, 0.025) 45%, transparent 74%)',
            'radial-gradient(52% 45% at 10% 34%, rgba(16, 185, 129, 0.065) 0%, transparent 72%)',
            'radial-gradient(52% 48% at 90% 85%, rgba(234, 88, 12, 0.09) 0%, rgba(217, 119, 6, 0.025) 44%, transparent 72%)',
          ].join(', '),
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background: [
            'radial-gradient(60% 48% at 84% 8%, rgba(59, 130, 246, 0.14) 0%, rgba(37, 99, 235, 0.04) 45%, transparent 74%)',
            'radial-gradient(50% 44% at 12% 36%, rgba(16, 185, 129, 0.09) 0%, transparent 72%)',
            'radial-gradient(52% 48% at 90% 85%, rgba(249, 115, 22, 0.12) 0%, rgba(245, 158, 11, 0.03) 44%, transparent 72%)',
          ].join(', '),
        }}
      />

      {/* Layer 2: Civic Architectural Blueprint Grid with compositor scroll drift */}
      <div className="absolute -inset-y-16 inset-x-0 bg-civic-grid bg-civic-drift" />

      {/* Layer 3: Full-Viewport FIBA 3x3 Half-Court Architectural Blueprint Lines */}
      <svg
        className="absolute inset-0 w-full h-full text-orange-900/[0.14] dark:text-orange-300/[0.15]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Outer court boundary frame */}
        <rect x="44" y="44" width="1352" height="812" rx="18" stroke="currentColor" strokeWidth="1.5" />

        {/* Left-side half-court center circle & centerline */}
        <line x1="44" y1="450" x2="210" y2="450" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 8" />
        <circle cx="44" cy="450" r="145" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="44" cy="450" r="52" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 6" />

        {/* Right-side FIBA 3x3 Three-Point Arc & Key (leading toward the bottom-right hoop!) */}
        <path
          d="M 1396 150 L 1220 150 A 395 395 0 0 0 1220 856 L 1396 856"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        {/* Painted key / lane outline */}
        <rect
          x="1040"
          y="470"
          width="356"
          height="290"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="currentColor"
          fillOpacity="0.025"
        />
        {/* Free throw circle */}
        <circle cx="1040" cy="615" r="105" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M 1040 510 A 105 105 0 0 1 1040 720"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="6 6"
        />
        {/* Restricted area arc near baseline */}
        <path
          d="M 1345 560 A 58 58 0 0 0 1345 670"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        {/* Subtle lane hash marks */}
        <line x1="1125" y1="460" x2="1125" y2="470" stroke="currentColor" strokeWidth="1.5" />
        <line x1="1195" y1="460" x2="1195" y2="470" stroke="currentColor" strokeWidth="1.5" />
        <line x1="1265" y1="460" x2="1265" y2="470" stroke="currentColor" strokeWidth="1.5" />
        <line x1="1125" y1="760" x2="1125" y2="770" stroke="currentColor" strokeWidth="1.5" />
        <line x1="1195" y1="760" x2="1195" y2="770" stroke="currentColor" strokeWidth="1.5" />
        <line x1="1265" y1="760" x2="1265" y2="770" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* Layer 4: Live Interactive Magnetic Constellation + Goal Confetti Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Layer 5: Fixed Editorial Paper Grain */}
      <div className="absolute inset-0 bg-editorial-grain opacity-[0.024] dark:opacity-[0.036] mix-blend-multiply dark:mix-blend-soft-light" />
    </div>
  );
};
