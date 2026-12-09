import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Flame, RotateCcw, EyeOff, Trophy, Move, Shuffle, Award } from 'lucide-react';
import { useApp } from '../context';
import type { GoalBurstDetail } from './GlobalBackground';
import { HoopLeaderboardModal } from './HoopLeaderboardModal';

const STORAGE_BEST_KEY = 'fauzi_bimo_hoop_best_v1';
const GRAVITY = 1380; // px/s^2
const BALL_RADIUS = 14;
const MIN_SPEED = 320; // Pelan
const MAX_SPEED = 1420; // Full Max
const CHARGE_DURATION_MS = 1050;
const GOAL_SPARK_COLORS = ['#F97316', '#FBBF24', '#10B981', '#38BDF8', '#FFFFFF'] as const;

// Verlet Physics Chain-Link Net Grid (7 hooks x 4 hanging rows = 28 physical nodes)
const NET_COLS = 7;
const NET_ROWS = 4;
const NET_TOTAL = NET_COLS * NET_ROWS;
const NET_ROW_Y = [0, 13, 26, 38] as const;
const NET_ROW_HALF_W = [21.5, 18.2, 14.8, 12.2] as const;

interface FloatingScore {
  id: number;
  points: number;
  label: string;
}

interface FlyingBall {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  originX: number;
  originY: number;
  scored: boolean;
  canScore: boolean;
  hitBackboard: boolean;
  alpha: number;
  bounces: number;
  swishTrail: number;
}

interface ForegroundSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  life: number;
  color: string;
}

interface ForegroundWave {
  x: number;
  y: number;
  r: number;
  alpha: number;
  color: string;
}

interface NetConstraint {
  a: number;
  b: number;
  rest: number;
}

function getPowerMeta(power: number, isEn: boolean) {
  if (power < 0.38) {
    return {
      label: isEn ? 'SOFT' : 'PELAN',
      color: '#10B981',
    };
  }
  if (power < 0.76) {
    return {
      label: isEn ? 'MEDIUM' : 'SEDANG',
      color: '#F59E0B',
    };
  }
  return {
    label: 'MAX!',
    color: '#EF4444',
  };
}

function computeShotVelocity(
  startX: number,
  startY: number,
  rimX: number,
  rimY: number,
  power: number,
) {
  const dx = rimX - startX;
  const dy = rimY - startY;
  const dir = dx >= 0 ? 1 : -1;
  const absDx = Math.abs(dx);

  const baseDeg = absDx < 180 ? 72 : absDx < 420 ? 63 : 56;
  const upwardBoost = dy < -80 ? Math.min(12, Math.abs(dy) * 0.025) : 0;
  const rad = ((baseDeg + upwardBoost) * Math.PI) / 180;

  const speed = MIN_SPEED + Math.max(0.08, Math.min(1, power)) * (MAX_SPEED - MIN_SPEED);
  return {
    vx: dir * Math.cos(rad) * speed,
    vy: -Math.sin(rad) * speed,
  };
}

function buildNetConstraints(): NetConstraint[] {
  const list: NetConstraint[] = [];
  const restPos = (r: number, c: number) => {
    const u = c / (NET_COLS - 1); // 0..1
    const x = (u * 2 - 1) * NET_ROW_HALF_W[r];
    const y = NET_ROW_Y[r] + Math.sin(u * Math.PI) * (r === 0 ? 3.5 : 2.2);
    return { x, y };
  };

  for (let r = 0; r < NET_ROWS; r++) {
    for (let c = 0; c < NET_COLS; c++) {
      const idx = r * NET_COLS + c;
      const p1 = restPos(r, c);

      // Horizontal ring links
      if (c < NET_COLS - 1) {
        const p2 = restPos(r, c + 1);
        list.push({ a: idx, b: idx + 1, rest: Math.hypot(p2.x - p1.x, p2.y - p1.y) });
      }
      // Vertical chain drop
      if (r < NET_ROWS - 1) {
        const pDown = restPos(r + 1, c);
        list.push({ a: idx, b: (r + 1) * NET_COLS + c, rest: Math.hypot(pDown.x - p1.x, pDown.y - p1.y) });

        // Criss-cross diamond streetball chain links!
        if (c < NET_COLS - 1) {
          const pDiagR = restPos(r + 1, c + 1);
          list.push({ a: idx, b: (r + 1) * NET_COLS + (c + 1), rest: Math.hypot(pDiagR.x - p1.x, pDiagR.y - p1.y) });
        }
        if (c > 0) {
          const pDiagL = restPos(r + 1, c - 1);
          list.push({ a: idx, b: (r + 1) * NET_COLS + (c - 1), rest: Math.hypot(pDiagL.x - p1.x, pDiagL.y - p1.y) });
        }
      }
    }
  }
  return list;
}

const NET_CONSTRAINTS = buildNetConstraints();

/**
 * Interactive Desktop/Laptop FIBA 3x3 Arcade Basketball Overlay — scoped to #showcase (Prestasi ASN & Bola Basket).
 * Features:
 * - Real 28-node Verlet physics metallic chain-link net that sways with hoop motion and whips physically when a ball scores!
 * - Hold-to-charge shooting (PELAN / SEDANG / MAX!) with live dotted trajectory arc & strict scoring (no floor/pole bounce goals).
 * - Smooth 2D spring-driven movable & roaming hoop + live Global Visitor Leaderboard Modal (Supabase + local fallback).
 */
export const BasketballCourtGame: React.FC = () => {
  const { language } = useApp();
  const isEn = language === 'en';
  const shouldReduceMotion = useReducedMotion();

  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [inShowcaseSection, setInShowcaseSection] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [roamMode, setRoamMode] = useState(false);
  const [score, setScore] = useState(0);
  const [goalsMade, setGoalsMade] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestSessionStreak, setBestSessionStreak] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_BEST_KEY);
      return saved ? Math.max(0, Number.parseInt(saved, 10) || 0) : 0;
    } catch {
      return 0;
    }
  });
  const [goalPulseKey, setGoalPulseKey] = useState(0);
  const [floatingScores, setFloatingScores] = useState<FloatingScore[]>([]);
  const [isDraggingHoop, setIsDraggingHoop] = useState(false);
  const [facingRightState, setFacingRightState] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [submittedScoreMark, setSubmittedScoreMark] = useState<number>(0);

  const cursorBallRef = useRef<HTMLDivElement>(null);
  const gameCanvasRef = useRef<HTMLCanvasElement>(null);
  const rimZoneRef = useRef<HTMLDivElement>(null);
  const hoopWrapperRef = useRef<HTMLElement>(null);

  const initialX = typeof window === 'undefined' ? 1080 : Math.max(24, window.innerWidth - 186);
  const initialY = typeof window === 'undefined' ? 500 : Math.max(110, window.innerHeight - 236);
  const hoopPosRef = useRef({ x: initialX, y: initialY });
  const hoopTargetRef = useRef({ x: initialX, y: initialY });
  const hoopVelRef = useRef({ vx: 0, vy: 0 });
  const roamClockRef = useRef(0);

  const facingRightRef = useRef(false);
  const draggingHoopRef = useRef(false);
  const dragOffsetRef = useRef({ dx: 0, dy: 0 });
  const roamModeRef = useRef(roamMode);
  const streakRef = useRef(0);
  const lastGoalAtRef = useRef(0);
  const ballsRef = useRef<FlyingBall[]>([]);
  const sparksRef = useRef<ForegroundSpark[]>([]);
  const wavesRef = useRef<ForegroundWave[]>([]);

  const isActive = isDesktopPointer && inShowcaseSection;

  // Allow opening Leaderboard modal from ShowcaseCards button (works on mobile too!)
  useEffect(() => {
    const onOpenLeaderboard = () => setLeaderboardOpen(true);
    window.addEventListener('open-hoop-leaderboard', onOpenLeaderboard);
    return () => window.removeEventListener('open-hoop-leaderboard', onOpenLeaderboard);
  }, []);

  useEffect(() => {
    roamModeRef.current = roamMode;
    if (!roamMode) {
      hoopTargetRef.current = { x: hoopPosRef.current.x, y: hoopPosRef.current.y };
    }
  }, [roamMode]);

  useEffect(() => {
    const mqPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mqWidth = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktopPointer(mqPointer.matches && mqWidth.matches);
    update();
    mqPointer.addEventListener('change', update);
    mqWidth.addEventListener('change', update);
    return () => {
      mqPointer.removeEventListener('change', update);
      mqWidth.removeEventListener('change', update);
    };
  }, []);

  // Activate game strictly when the user is viewing #showcase (Prestasi ASN & Bola Basket)
  useEffect(() => {
    if (!isDesktopPointer) return;
    const showcaseEl = document.getElementById('showcase');
    if (!showcaseEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInShowcaseSection(entry.isIntersecting);
      },
      {
        threshold: 0.14,
        rootMargin: '-64px 0px -64px 0px',
      },
    );
    observer.observe(showcaseEl);
    return () => observer.disconnect();
  }, [isDesktopPointer]);

  useEffect(() => {
    const onResize = () => {
      const clampX = (x: number) => Math.max(20, Math.min(window.innerWidth - 180, x));
      const clampY = (y: number) => Math.max(92, Math.min(window.innerHeight - 228, y));
      hoopTargetRef.current = {
        x: clampX(hoopTargetRef.current.x),
        y: clampY(hoopTargetRef.current.y),
      };
      hoopPosRef.current = {
        x: clampX(hoopPosRef.current.x),
        y: clampY(hoopPosRef.current.y),
      };
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const relocateHoopRandomly = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const minX = 28;
    const maxX = Math.max(minX + 40, w - 190);
    const minY = 98;
    const maxY = Math.max(minY + 40, h - 234);

    const cur = hoopPosRef.current;
    let nextX = cur.x;
    let nextY = cur.y;

    for (let attempt = 0; attempt < 10; attempt++) {
      const candidateX = minX + Math.random() * (maxX - minX);
      const candidateY = minY + Math.random() * (maxY - minY);
      const dist = Math.hypot(candidateX - cur.x, candidateY - cur.y);
      if (dist > 220 && dist < Math.min(w * 0.72, 760)) {
        nextX = candidateX;
        nextY = candidateY;
        break;
      }
    }
    hoopTargetRef.current = { x: nextX, y: nextY };
  }, []);

  const handleHoopDragStart = (e: React.PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();
    draggingHoopRef.current = true;
    setIsDraggingHoop(true);
    dragOffsetRef.current = {
      dx: e.clientX - hoopPosRef.current.x,
      dy: e.clientY - hoopPosRef.current.y,
    };
  };

  useEffect(() => {
    if (!isDraggingHoop) return;
    const onMove = (e: PointerEvent) => {
      if (!draggingHoopRef.current) return;
      const nx = Math.max(16, Math.min(window.innerWidth - 176, e.clientX - dragOffsetRef.current.dx));
      const ny = Math.max(88, Math.min(window.innerHeight - 224, e.clientY - dragOffsetRef.current.dy));
      hoopTargetRef.current = { x: nx, y: ny };
    };
    const onUp = () => {
      draggingHoopRef.current = false;
      setIsDraggingHoop(false);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [isDraggingHoop]);

  // Main 60fps RAF engine: Verlet Chain-Link Net + Smooth Spring Hoop + Power Shot + Ball Physics + Foreground Celebration
  useEffect(() => {
    if (!isActive || !enabled) {
      document.body.classList.remove('select-none');
      ballsRef.current = [];
      sparksRef.current = [];
      wavesRef.current = [];
      return;
    }

    const canvas = gameCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isDark = document.documentElement.classList.contains('dark');
    const themeObs = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    // Pre-allocated Verlet Chain-Link Net coordinates (zero GC allocation in hot loop!)
    const netX = new Float32Array(NET_TOTAL);
    const netY = new Float32Array(NET_TOTAL);
    const netOldX = new Float32Array(NET_TOTAL);
    const netOldY = new Float32Array(NET_TOTAL);
    let netInitialized = false;
    let netSwishFlash = 0;

    const resetNetToRim = (rimX: number, rimY: number) => {
      for (let r = 0; r < NET_ROWS; r++) {
        for (let c = 0; c < NET_COLS; c++) {
          const idx = r * NET_COLS + c;
          const u = c / (NET_COLS - 1);
          const x = rimX + (u * 2 - 1) * NET_ROW_HALF_W[r];
          const y = rimY + NET_ROW_Y[r] + Math.sin(u * Math.PI) * (r === 0 ? 3.5 : 2.2);
          netX[idx] = x;
          netY[idx] = y;
          netOldX[idx] = x;
          netOldY[idx] = y;
        }
      }
      netInitialized = true;
    };

    const whipNetOnGoal = (ballVx: number, rimX: number) => {
      netSwishFlash = 1;
      for (let r = 1; r < NET_ROWS; r++) {
        const amp = r * 2.8;
        for (let c = 0; c < NET_COLS; c++) {
          const idx = r * NET_COLS + c;
          const side = netX[idx] >= rimX ? 1 : -1;
          // Flare chains outward + whip downward with ball's horizontal spin!
          netOldX[idx] -= side * amp * 1.45 + Math.max(-7, Math.min(7, ballVx * 0.015));
          netOldY[idx] -= amp * 1.8;
        }
      }
    };

    let targetX = -120;
    let targetY = -120;
    let curX = -120;
    let curY = -120;
    let cursorRot = 0;
    let pointerVisible = false;
    let overInteractive = false;

    let pointerDownAt = 0;
    let isHolding = false;
    let isCharging = false;
    let chargePower = 0;
    let chargeDir = 1;

    let animId = 0;
    let prevNow = performance.now();

    const getRimGeometry = () => {
      const el = rimZoneRef.current;
      const facingRight = facingRightRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        return {
          cx: rect.left + rect.width * 0.5,
          cy: rect.top + rect.height * 0.5,
          facingRight,
        };
      }
      return {
        cx: hoopPosRef.current.x + (facingRight ? 96 : 60),
        cy: hoopPosRef.current.y + 112,
        facingRight,
      };
    };

    const spawnForegroundCelebration = (rimX: number, rimY: number, pts: number) => {
      if (shouldReduceMotion) return;
      wavesRef.current.push(
        { x: rimX, y: rimY, r: 10, alpha: 0.95, color: '#F97316' },
        { x: rimX, y: rimY, r: 4, alpha: 0.85, color: pts >= 3 ? '#FBBF24' : '#10B981' },
      );

      const count = pts >= 3 ? 46 : 34;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI * 0.95 + Math.random() * Math.PI * 1.9;
        const speed = 130 + Math.random() * 320;
        sparksRef.current.push({
          x: rimX + (Math.random() - 0.5) * 20,
          y: rimY + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 135,
          size: 4 + Math.random() * 4.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 14,
          life: 1,
          color: GOAL_SPARK_COLORS[i % GOAL_SPARK_COLORS.length],
        });
      }
    };

    const registerGoal = (ball: FlyingBall, rimX: number, rimY: number) => {
      const now = performance.now();
      const withinCombo = now - lastGoalAtRef.current < 8000;
      const nextStreak = withinCombo ? streakRef.current + 1 : 1;
      streakRef.current = nextStreak;
      lastGoalAtRef.current = now;

      const shotDist = Math.hypot(rimX - ball.originX, rimY - ball.originY);
      const isThree = shotDist > 480;
      const pts = isThree || nextStreak >= 3 ? 3 : 2;

      let label = `SWISH! +${pts}`;
      if (nextStreak >= 3) {
        label = `ON FIRE! +${pts}`;
      } else if (isThree) {
        label = isEn ? `3-POINTER! +${pts}` : `3 POIN! +${pts}`;
      } else if (ball.hitBackboard) {
        label = `BANK SHOT! +${pts}`;
      }

      setScore((prev) => {
        const nextScore = prev + pts;
        setBestScore((prevBest) => {
          if (nextScore > prevBest) {
            try {
              window.localStorage.setItem(STORAGE_BEST_KEY, String(nextScore));
            } catch {
              // Ignore storage errors
            }
            return nextScore;
          }
          return prevBest;
        });
        return nextScore;
      });
      setGoalsMade((prev) => prev + 1);
      setStreak(nextStreak);
      setBestSessionStreak((prev) => Math.max(prev, nextStreak));
      setGoalPulseKey((prev) => prev + 1);

      whipNetOnGoal(ball.vx, rimX);
      spawnForegroundCelebration(rimX, rimY, pts);

      window.dispatchEvent(
        new CustomEvent<GoalBurstDetail>('fiba-goal-burst', {
          detail: { x: rimX, y: rimY, points: pts },
        }),
      );

      const id = Date.now() + Math.random();
      setFloatingScores((prev) => [...prev.slice(-3), { id, points: pts, label }]);
      window.setTimeout(() => {
        setFloatingScores((prev) => prev.filter((item) => item.id !== id));
      }, 1350);

      if (!roamModeRef.current && !draggingHoopRef.current) {
        window.setTimeout(() => {
          if (!draggingHoopRef.current && !roamModeRef.current) {
            relocateHoopRandomly();
          }
        }, 850);
      }
    };

    const stepAndDrawChainNet = (rimX: number, rimY: number, dt: number, balls: FlyingBall[]) => {
      if (!netInitialized) {
        resetNetToRim(rimX, rimY);
      }

      // Pin top row (Row 0) directly to the 7 attachment hooks around the orange steel rim
      for (let c = 0; c < NET_COLS; c++) {
        const u = c / (NET_COLS - 1);
        const hx = rimX + (u * 2 - 1) * NET_ROW_HALF_W[0];
        const hy = rimY + Math.sin(u * Math.PI) * 3.5;
        netX[c] = hx;
        netY[c] = hy;
        netOldX[c] = hx;
        netOldY[c] = hy;
      }

      if (shouldReduceMotion) {
        resetNetToRim(rimX, rimY);
      } else {
        // Verlet integration with realistic gravity + air damping for hanging metal/rope chain links
        const gravStep = 980 * dt * dt;
        const drag = 0.965;
        for (let i = NET_COLS; i < NET_TOTAL; i++) {
          const vx = (netX[i] - netOldX[i]) * drag;
          const vy = (netY[i] - netOldY[i]) * drag;
          netOldX[i] = netX[i];
          netOldY[i] = netY[i];
          netX[i] += vx;
          netY[i] += vy + gravStep;
        }

        // Physical collision between flying basketballs and individual chain nodes!
        for (let bIdx = 0; bIdx < balls.length; bIdx++) {
          const b = balls[bIdx];
          const hitR = BALL_RADIUS + 8;
          const hitRSq = hitR * hitR;
          for (let i = NET_COLS; i < NET_TOTAL; i++) {
            const dx = netX[i] - b.x;
            const dy = netY[i] - b.y;
            const dSq = dx * dx + dy * dy;
            if (dSq > 0.25 && dSq < hitRSq) {
              const dist = Math.sqrt(dSq);
              const overlap = (hitR - dist) * 0.72;
              netX[i] += (dx / dist) * overlap + b.vx * dt * 0.14;
              netY[i] += (dy / dist) * overlap + b.vy * dt * 0.14;
            }
          }
        }

        // Relax distance constraints (4 iterations keeps chain links taut & diamond-woven!)
        for (let iter = 0; iter < 4; iter++) {
          for (let k = 0; k < NET_CONSTRAINTS.length; k++) {
            const con = NET_CONSTRAINTS[k];
            const a = con.a;
            const b = con.b;
            const dx = netX[b] - netX[a];
            const dy = netY[b] - netY[a];
            const d = Math.hypot(dx, dy) || 0.001;
            const diff = (d - con.rest) / d;
            const aPinned = a < NET_COLS;
            const bPinned = b < NET_COLS;
            if (aPinned && bPinned) continue;
            if (aPinned) {
              netX[b] -= dx * diff;
              netY[b] -= dy * diff;
            } else if (bPinned) {
              netX[a] += dx * diff;
              netY[a] += dy * diff;
            } else {
              const half = diff * 0.5;
              netX[a] += dx * half;
              netY[a] += dy * half;
              netX[b] -= dx * half;
              netY[b] -= dy * half;
            }
          }
        }
      }

      if (netSwishFlash > 0) {
        netSwishFlash = Math.max(0, netSwishFlash - dt * 1.9);
      }

      // Draw soft silhouette outline first, then bright metallic chain-link diamonds + little rim hooks
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Subtle contrast backing for Light Mode crispness
      ctx.strokeStyle = isDark ? 'rgba(15, 23, 42, 0.45)' : 'rgba(15, 23, 42, 0.22)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let k = 0; k < NET_CONSTRAINTS.length; k++) {
        const con = NET_CONSTRAINTS[k];
        if (con.a < NET_COLS && con.b < NET_COLS) continue;
        ctx.moveTo(netX[con.a], netY[con.a]);
        ctx.lineTo(netX[con.b], netY[con.b]);
      }
      ctx.stroke();

      // Main streetball chain / braided cord strands (flashes golden on swish!)
      ctx.strokeStyle =
        netSwishFlash > 0.15
          ? `rgba(251, 191, 36, ${(0.72 + netSwishFlash * 0.28).toFixed(2)})`
          : isDark
            ? 'rgba(226, 232, 240, 0.88)'
            : 'rgba(100, 116, 139, 0.86)';
      ctx.lineWidth = 1.45;
      ctx.setLineDash([2.8, 1.4]); // gives authentic metallic chain-link texture!
      ctx.beginPath();
      for (let k = 0; k < NET_CONSTRAINTS.length; k++) {
        const con = NET_CONSTRAINTS[k];
        if (con.a < NET_COLS && con.b < NET_COLS) continue;
        ctx.moveTo(netX[con.a], netY[con.a]);
        ctx.lineTo(netX[con.b], netY[con.b]);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Tiny metallic chain junction knots so links catch light as they sway
      ctx.fillStyle =
        netSwishFlash > 0.15
          ? '#FDE68A'
          : isDark
            ? 'rgba(241, 245, 249, 0.92)'
            : 'rgba(71, 85, 105, 0.9)';
      for (let i = NET_COLS; i < NET_TOTAL; i++) {
        ctx.beginPath();
        ctx.arc(netX[i], netY[i], 1.35, 0, Math.PI * 2);
        ctx.fill();
      }

      // Top steel hooks connecting chain net to the orange rim
      ctx.fillStyle = '#F97316';
      for (let c = 0; c < NET_COLS; c++) {
        ctx.beginPath();
        ctx.arc(netX[c], netY[c], 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Front lip of orange steel rim drawn OVER the net hooks so balls drop visibly INSIDE the hoop
      ctx.strokeStyle = '#EA580C';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.ellipse(rimX, rimY, 23, 5.2, 0, 0, Math.PI);
      ctx.stroke();

      ctx.restore();
    };

    const drawBasketball = (
      x: number,
      y: number,
      r: number,
      rotDeg: number,
      alpha: number,
      swishGlow: number,
    ) => {
      ctx.save();
      ctx.globalAlpha = alpha;

      if (swishGlow > 0.05) {
        const aura = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 2.4);
        aura.addColorStop(0, `rgba(251, 191, 36, ${(swishGlow * 0.7).toFixed(2)})`);
        aura.addColorStop(0.55, `rgba(249, 115, 22, ${(swishGlow * 0.35).toFixed(2)})`);
        aura.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(x, y, r * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.translate(x, y);
      ctx.rotate((rotDeg * Math.PI) / 180);

      ctx.beginPath();
      ctx.arc(1.5, 3, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.fill();

      const grad = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.15, 0, 0, r);
      grad.addColorStop(0, '#FDBA74');
      grad.addColorStop(0.4, '#F97316');
      grad.addColorStop(0.88, '#C2410C');
      grad.addColorStop(1, '#7C2D12');

      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = '#431407';
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-r + 1, 0);
      ctx.lineTo(r - 1, 0);
      ctx.moveTo(0, -r + 1);
      ctx.lineTo(0, r - 1);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(-r * 0.72, 0, r * 0.68, -0.82, 0.82);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(r * 0.72, 0, r * 0.68, Math.PI - 0.82, Math.PI + 0.82);
      ctx.stroke();

      ctx.restore();
    };

    const drawPowerAndTrajectory = (ballX: number, ballY: number, rimX: number, rimY: number, power: number) => {
      const meta = getPowerMeta(power, isEn);
      const { vx, vy } = computeShotVelocity(ballX, ballY, rimX, rimY, power);

      const dotCount = 15;
      const maxPreviewTime = 0.28 + power * 0.62;
      for (let i = 1; i <= dotCount; i++) {
        const t = (i / dotCount) * maxPreviewTime;
        const tx = ballX + vx * t;
        const ty = ballY + vy * t + 0.5 * GRAVITY * t * t;
        const fade = 1 - i / (dotCount + 2);
        const dotR = 2.1 + (1 - i / dotCount) * 2.2;

        ctx.save();
        ctx.globalAlpha = fade * 0.84;
        ctx.fillStyle = meta.color;
        ctx.beginPath();
        ctx.arc(tx, ty, dotR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.save();
      ctx.beginPath();
      ctx.arc(ballX, ballY, BALL_RADIUS + 7, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * power);
      ctx.strokeStyle = meta.color;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.stroke();

      const barW = 76;
      const barH = 8;
      const bx = ballX - barW * 0.5;
      const by = ballY + BALL_RADIUS + 16;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.84)';
      ctx.beginPath();
      ctx.roundRect(bx - 4, by - 3, barW + 8, barH + 20, 8);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.beginPath();
      ctx.roundRect(bx, by, barW, barH, 4);
      ctx.fill();

      ctx.fillStyle = meta.color;
      ctx.beginPath();
      ctx.roundRect(bx, by, Math.max(4, barW * power), barH, 4);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 9.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${meta.label} ${Math.round(power * 100)}%`, ballX, by + 17);
      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - prevNow) / 1000, 0.05);
      prevNow = now;

      ctx.clearRect(0, 0, width, height);

      // 1. Silky 2D Spring Physics for Hoop Movement
      const curH = hoopPosRef.current;
      const velH = hoopVelRef.current;

      if (roamModeRef.current && !draggingHoopRef.current && !shouldReduceMotion) {
        roamClockRef.current += dt;
        const t = roamClockRef.current;
        const minX = 28;
        const maxX = Math.max(minX + 40, width - 192);
        const minY = 98;
        const maxY = Math.max(minY + 40, height - 236);
        const centerX = (minX + maxX) * 0.5;
        const centerY = (minY + maxY) * 0.5;
        const ampX = (maxX - minX) * 0.46;
        const ampY = (maxY - minY) * 0.44;
        hoopTargetRef.current = {
          x: centerX + Math.sin(t * 0.46) * ampX,
          y: centerY + Math.sin(t * 0.78 + 0.7) * ampY,
        };
      }

      const tgtH = hoopTargetRef.current;
      if (shouldReduceMotion) {
        curH.x = tgtH.x;
        curH.y = tgtH.y;
        velH.vx = 0;
        velH.vy = 0;
      } else {
        const stiffness = draggingHoopRef.current ? 260 : roamModeRef.current ? 16 : 22;
        const damping = draggingHoopRef.current ? 28 : roamModeRef.current ? 7.2 : 8.8;
        const ax = (tgtH.x - curH.x) * stiffness - velH.vx * damping;
        const ay = (tgtH.y - curH.y) * stiffness - velH.vy * damping;
        velH.vx += ax * dt;
        velH.vy += ay * dt;
        curH.x += velH.vx * dt;
        curH.y += velH.vy * dt;
      }

      const hoopEl = hoopWrapperRef.current;
      if (hoopEl) {
        const tiltDeg = shouldReduceMotion ? 0 : Math.max(-5.5, Math.min(5.5, velH.vx * 0.008));
        hoopEl.style.transform = `translate3d(${curH.x.toFixed(2)}px, ${curH.y.toFixed(2)}px, 0) rotate(${tiltDeg.toFixed(2)}deg)`;
      }

      const hoopMidX = curH.x + 78;
      if (!facingRightRef.current && hoopMidX < width * 0.45) {
        facingRightRef.current = true;
        setFacingRightState(true);
      } else if (facingRightRef.current && hoopMidX > width * 0.55) {
        facingRightRef.current = false;
        setFacingRightState(false);
      }

      const rim = getRimGeometry();

      // 2. Cursor-following basketball
      const ballEl = cursorBallRef.current;
      if (ballEl) {
        if (!pointerVisible) {
          ballEl.style.opacity = '0';
        } else {
          const lerp = shouldReduceMotion ? 1 : Math.min(1, dt * 18);
          const dx = targetX - curX;
          const dy = targetY - curY;
          curX += dx * lerp;
          curY += dy * lerp;

          if (!shouldReduceMotion) {
            cursorRot += isCharging ? 2.5 + chargePower * 8 : dx * 0.55 + Math.abs(dy) * 0.12;
          }

          const chargeScale = isCharging ? 1 + chargePower * 0.22 : overInteractive ? 0.72 : 1;
          const opacity = isCharging ? 1 : overInteractive ? 0.32 : 0.96;

          ballEl.style.opacity = String(opacity);
          ballEl.style.transform = `translate3d(${(curX + 12).toFixed(1)}px, ${(curY + 12).toFixed(1)}px, 0) scale(${chargeScale.toFixed(2)}) rotate(${cursorRot.toFixed(1)}deg)`;
        }
      }

      // 3. Hold-to-charge power meter
      if (isHolding && !draggingHoopRef.current) {
        if (!isCharging && now - pointerDownAt >= 90) {
          isCharging = true;
          chargePower = 0.08;
          chargeDir = 1;
          document.body.classList.add('select-none');
        }
        if (isCharging) {
          const rate = 1000 / CHARGE_DURATION_MS;
          chargePower += chargeDir * dt * rate;
          if (chargePower >= 1) {
            chargePower = 1;
            chargeDir = -0.85;
          } else if (chargePower <= 0.18 && chargeDir < 0) {
            chargePower = 0.18;
            chargeDir = 1;
          }
          drawPowerAndTrajectory(curX + 26, curY + 26, rim.cx, rim.cy, chargePower);
        }
      }

      // 4. Update flying basketballs (strict scoring: floor bounces & pole hits NEVER score!)
      const balls = ballsRef.current;
      const backboardX = rim.facingRight ? rim.cx - 26 : rim.cx + 26;
      const poleX = rim.facingRight ? rim.cx - 64 : rim.cx + 64;
      const rimLeftX = rim.cx - 22;
      const rimRightX = rim.cx + 22;

      for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i];
        const prevY = b.y;
        const prevX = b.x;

        b.vy += GRAVITY * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.rot += b.vRot * dt;
        if (b.swishTrail > 0) b.swishTrail = Math.max(0, b.swishTrail - dt * 1.4);

        const inBoardY = b.y > rim.cy - 54 && b.y < rim.cy + 8;
        if (inBoardY) {
          if (!rim.facingRight && prevX + BALL_RADIUS <= backboardX && b.x + BALL_RADIUS >= backboardX && b.vx > 0) {
            b.x = backboardX - BALL_RADIUS;
            b.vx = -b.vx * 0.6;
            b.vy *= 0.85;
            b.hitBackboard = true;
          } else if (rim.facingRight && prevX - BALL_RADIUS >= backboardX && b.x - BALL_RADIUS <= backboardX && b.vx < 0) {
            b.x = backboardX + BALL_RADIUS;
            b.vx = -b.vx * 0.6;
            b.vy *= 0.85;
            b.hitBackboard = true;
          }
        }

        if (b.y > rim.cy - 10 && b.y < rim.cy + 98 && Math.abs(b.x - poleX) < BALL_RADIUS + 6) {
          b.vx = b.x < poleX ? -Math.abs(b.vx) * 0.55 - 40 : Math.abs(b.vx) * 0.55 + 40;
          b.canScore = false;
        }

        const lips = [rimLeftX, rimRightX];
        for (const lx of lips) {
          const ldx = b.x - lx;
          const ldy = b.y - rim.cy;
          const lDist = Math.hypot(ldx, ldy);
          const minD = BALL_RADIUS + 4;
          if (lDist > 0.1 && lDist < minD) {
            const nx = ldx / lDist;
            const ny = ldy / lDist;
            b.x = lx + nx * minD;
            b.y = rim.cy + ny * minD;
            const dot = b.vx * nx + b.vy * ny;
            if (dot < 0) {
              b.vx = (b.vx - 2 * dot * nx) * 0.58;
              b.vy = (b.vy - 2 * dot * ny) * 0.58;
            }
          }
        }

        if (
          !b.scored &&
          b.canScore &&
          b.bounces === 0 &&
          b.vy > 0 &&
          prevY <= rim.cy + 2 &&
          b.y >= rim.cy - 2 &&
          Math.abs(b.x - rim.cx) < 22
        ) {
          b.scored = true;
          b.canScore = false;
          b.swishTrail = 1;
          b.vx *= 0.25;
          b.vy = Math.min(b.vy * 0.58, 320);
          b.x = rim.cx + (b.x - rim.cx) * 0.3;
          registerGoal(b, rim.cx, rim.cy);
        }

        if (b.y + BALL_RADIUS > height - 6) {
          b.y = height - 6 - BALL_RADIUS;
          b.vy = -Math.abs(b.vy) * 0.5;
          b.vx *= 0.82;
          b.bounces += 1;
          b.canScore = false;
        }

        if (b.bounces >= 2 || b.scored) {
          b.alpha -= dt * (b.scored ? 0.85 : 1.25);
        }
        if (b.alpha <= 0.02 || b.x < -120 || b.x > width + 120 || b.y > height + 160) {
          balls.splice(i, 1);
          continue;
        }

        drawBasketball(b.x, b.y, BALL_RADIUS, b.rot, Math.max(0, Math.min(1, b.alpha)), b.swishTrail);
      }

      // 5. Step & draw physical hanging chain-link net OVER balls so balls drop cleanly through the chains!
      stepAndDrawChainNet(rim.cx, rim.cy, dt, balls);

      // 6. Render foreground GOAL shockwaves
      const waves = wavesRef.current;
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.r += dt * 360;
        w.alpha *= Math.pow(0.08, dt);
        if (w.alpha <= 0.02) {
          waves.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = w.alpha;
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 7. Render foreground GOAL confetti burst
      const sparks = sparksRef.current;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vy += 620 * dt;
        s.vx *= 0.985;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rot += s.vRot * dt;
        s.life -= dt * 1.1;
        if (s.life <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.min(1, s.life * 1.3);
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.fillStyle = s.color;
        ctx.fillRect(-s.size * 0.5, -s.size * 0.35, s.size, s.size * 0.72);
        ctx.restore();
      }

      animId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!pointerVisible) {
        curX = e.clientX;
        curY = e.clientY;
        pointerVisible = true;
      }
      const el = e.target as HTMLElement | null;
      overInteractive = !!el?.closest('a, button, input, textarea, select, [role="button"], [role="dialog"], [data-hoop-ui="true"]');
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (draggingHoopRef.current) return;
      const el = e.target as HTMLElement | null;
      if (el?.closest('a, button, input, textarea, select, [role="button"], [role="dialog"], [data-hoop-ui="true"]')) {
        return;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      curX = e.clientX;
      curY = e.clientY;
      pointerVisible = true;
      pointerDownAt = performance.now();
      isHolding = true;
      isCharging = false;
      chargePower = 0;
    };

    const releaseShot = () => {
      if (!isHolding) return;
      const wasCharging = isCharging;
      const finalPower = chargePower;
      isHolding = false;
      isCharging = false;
      chargePower = 0;
      document.body.classList.remove('select-none');

      if (wasCharging && pointerVisible) {
        const rim = getRimGeometry();
        const startX = curX + 26;
        const startY = curY + 26;
        const { vx, vy } = computeShotVelocity(startX, startY, rim.cx, rim.cy, finalPower);
        const spinDir = vx >= 0 ? 1 : -1;

        ballsRef.current.push({
          id: Date.now() + Math.random(),
          x: startX,
          y: startY,
          vx,
          vy,
          rot: cursorRot,
          vRot: spinDir * (260 + finalPower * 420),
          originX: startX,
          originY: startY,
          scored: false,
          canScore: true,
          hitBackboard: false,
          alpha: 1,
          bounces: 0,
          swishTrail: 0,
        });
        if (ballsRef.current.length > 5) {
          ballsRef.current.shift();
        }
      }
    };

    const onPointerLeave = () => {
      pointerVisible = false;
      releaseShot();
    };

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', releaseShot, { passive: true });
    window.addEventListener('pointercancel', releaseShot, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      themeObs.disconnect();
      document.body.classList.remove('select-none');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', releaseShot);
      window.removeEventListener('pointercancel', releaseShot);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [isActive, enabled, isEn, shouldReduceMotion, relocateHoopRandomly]);

  const handleReset = () => {
    setScore(0);
    setGoalsMade(0);
    setStreak(0);
    setBestSessionStreak(0);
    setSubmittedScoreMark(0);
    streakRef.current = 0;
  };

  const hasSubmittedCurrent = score > 0 && submittedScoreMark === score;
  const facingRight = facingRightState;

  return (
    <>
      {/* Global Leaderboard Modal (accessible even on mobile via ShowcaseCards pill!) */}
      <HoopLeaderboardModal
        isOpen={leaderboardOpen}
        onClose={() => setLeaderboardOpen(false)}
        currentScore={score}
        goalsMade={goalsMade}
        bestStreak={Math.max(1, bestSessionStreak)}
        hasSubmittedCurrent={hasSubmittedCurrent}
        onScoreSubmitted={() => setSubmittedScoreMark(score)}
      />

      {isActive && !enabled && (
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="fixed bottom-5 right-5 z-30 flex items-center gap-2"
          data-hoop-ui="true"
        >
          <button
            type="button"
            onClick={() => setLeaderboardOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/95 dark:bg-[#14151B]/95 border border-black/10 dark:border-white/15 shadow-lg text-xs font-semibold text-neutral-800 dark:text-neutral-100 hover:scale-[1.03] active:scale-[0.97] transition-transform cursor-pointer"
          >
            <Award className="w-3.5 h-3.5 text-orange-500" />
            <span>{isEn ? 'Top' : 'Peringkat'}</span>
          </button>
          <button
            type="button"
            onClick={() => setEnabled(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 dark:bg-[#14151B]/95 border border-black/10 dark:border-white/15 shadow-lg text-xs font-semibold text-neutral-800 dark:text-neutral-100 hover:scale-[1.03] active:scale-[0.97] transition-transform cursor-pointer"
            aria-label={isEn ? 'Show FIBA 3x3 Mini Hoop' : 'Tampilkan Ring Basket Interaktif'}
          >
            <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 inline-block shadow-inner" />
            <span>{isEn ? 'Play 3×3 Hoop' : 'Main Ring 3×3'}</span>
            {score > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-400 font-bold tabular-nums">
                {score}
              </span>
            )}
          </button>
        </motion.div>
      )}

      {isActive && enabled && (
        <>
          {/* 1. Foreground Canvas (z-40): Shot Trajectory + Flying Balls + Physical Verlet Chain Net + GOAL Confetti */}
          <canvas
            ref={gameCanvasRef}
            aria-hidden="true"
            className="fixed inset-0 z-40 pointer-events-none select-none"
          />

          {/* 2. Cursor-Following Spinning Basketball */}
          <div
            ref={cursorBallRef}
            aria-hidden="true"
            style={{ opacity: 0, willChange: 'transform, opacity' }}
            className="fixed top-0 left-0 z-40 pointer-events-none select-none w-7 h-7 transition-opacity duration-150"
          >
            <svg viewBox="0 0 36 36" className="w-full h-full drop-shadow-[0_4px_8px_rgba(234,88,12,0.4)]">
              <defs>
                <radialGradient id="fibaBallGrad" cx="35%" cy="30%" r="68%">
                  <stop offset="0%" stopColor="#FDBA74" />
                  <stop offset="38%" stopColor="#F97316" />
                  <stop offset="85%" stopColor="#C2410C" />
                  <stop offset="100%" stopColor="#7C2D12" />
                </radialGradient>
              </defs>
              <circle cx="18" cy="18" r="16.5" fill="url(#fibaBallGrad)" stroke="#431407" strokeWidth="1.2" />
              <path d="M 1.8 18 L 34.2 18" stroke="#431407" strokeWidth="1.2" fill="none" />
              <path d="M 18 1.8 L 18 34.2" stroke="#431407" strokeWidth="1.2" fill="none" />
              <path d="M 6.5 6.5 C 12.5 12, 12.5 24, 6.5 29.5" stroke="#431407" strokeWidth="1.2" fill="none" />
              <path d="M 29.5 6.5 C 23.5 12, 23.5 24, 29.5 29.5" stroke="#431407" strokeWidth="1.2" fill="none" />
            </svg>
          </div>

          {/* 3. Smooth Spring-Driven FIBA 3x3 Hoop Stanchion + Scoreboard */}
          <aside
            ref={hoopWrapperRef}
            aria-label={isEn ? 'Interactive Movable FIBA 3x3 Basketball Hoop' : 'Ring Basket Interaktif FIBA 3x3'}
            style={{ willChange: 'transform' }}
            className="fixed top-0 left-0 z-30 flex flex-col items-center pointer-events-none select-none"
          >
            {/* Bold Celebratory GOAL Callouts */}
            <div className="relative h-9 w-48 flex justify-center items-end pointer-events-none">
              <AnimatePresence>
                {floatingScores.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14, scale: 0.6 }}
                    animate={{ opacity: 1, y: -30, scale: 1.18 }}
                    exit={{ opacity: 0, y: -56, scale: 0.9 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute px-3.5 py-1.5 rounded-full text-xs font-black tracking-wider shadow-xl whitespace-nowrap border ${
                      item.points >= 3
                        ? 'bg-gradient-to-r from-orange-500 via-amber-400 to-emerald-500 text-white border-white/40'
                        : 'bg-orange-500 text-white border-orange-300/60'
                    }`}
                  >
                    {item.label}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Interactive Scoreboard + Leaderboard + Drag/Roam Controls */}
            <div
              data-hoop-ui="true"
              className="pointer-events-auto mb-1.5 flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl bg-white/94 dark:bg-[#12141B]/94 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.12] shadow-lg text-[11px]"
            >
              <button
                type="button"
                onPointerDown={handleHoopDragStart}
                title={isEn ? 'Drag hoop anywhere' : 'Geser ring ke mana saja'}
                aria-label={isEn ? 'Drag hoop anywhere' : 'Geser ring ke mana saja'}
                className="p-1 rounded-lg text-neutral-400 hover:text-orange-500 hover:bg-orange-500/10 transition-colors cursor-grab active:cursor-grabbing"
              >
                <Move className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <motion.span
                  key={score}
                  initial={{ scale: 1.55, color: '#F97316' }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="font-extrabold text-sm text-neutral-900 dark:text-white tabular-nums min-w-[1.2rem] text-center"
                >
                  {score}
                </motion.span>
              </div>

              {streak >= 2 && (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-400 font-bold tabular-nums">
                  <Flame className="w-3 h-3" />
                  {streak}x
                </span>
              )}

              {bestScore > 0 && (
                <span className="text-[10px] text-neutral-400 dark:text-neutral-500 font-medium tabular-nums border-l border-black/10 dark:border-white/10 pl-1.5">
                  B:{bestScore}
                </span>
              )}

              <div className="flex items-center gap-0.5 border-l border-black/10 dark:border-white/10 pl-1">
                {/* Leaderboard / Save Score Button */}
                <button
                  type="button"
                  onClick={() => setLeaderboardOpen(true)}
                  title={isEn ? 'Open Top Shooters Leaderboard' : 'Buka Papan Peringkat & Simpan Skor'}
                  aria-label={isEn ? 'Open Leaderboard' : 'Buka Papan Peringkat'}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    score >= 2 && !hasSubmittedCurrent
                      ? 'bg-orange-500 text-white shadow-xs hover:bg-orange-600'
                      : 'text-neutral-600 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                >
                  <Award className="w-3 h-3" />
                  <span>
                    {score >= 2 && !hasSubmittedCurrent
                      ? isEn
                        ? 'Save'
                        : 'Simpan'
                      : isEn
                        ? 'Rank'
                        : 'Top'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setRoamMode((v) => !v)}
                  title={
                    roamMode
                      ? isEn
                        ? 'Stop roaming hoop'
                        : 'Hentikan ring bergerak'
                      : isEn
                        ? 'Make hoop roam smoothly'
                        : 'Mode ring melayang otomatis'
                  }
                  aria-label={isEn ? 'Toggle moving hoop' : 'Aktifkan mode ring bergerak'}
                  className={`px-1.5 py-1 rounded-lg text-[10px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    roamMode
                      ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 shadow-xs'
                      : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
                  }`}
                >
                  <Shuffle className="w-3 h-3" />
                  <span>{roamMode ? (isEn ? 'Auto' : 'Gerak') : isEn ? 'Roam' : 'Acak'}</span>
                </button>

                {score > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    title={isEn ? 'Reset score' : 'Reset skor'}
                    aria-label={isEn ? 'Reset score' : 'Reset skor'}
                    className="p-1 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setEnabled(false)}
                  title={isEn ? 'Hide hoop mini-game' : 'Sembunyikan ring basket'}
                  aria-label={isEn ? 'Hide hoop mini-game' : 'Sembunyikan ring basket'}
                  className="p-1 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <EyeOff className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Draggable FIBA 3x3 Hoop Stanchion (live physical chain net renders on foreground canvas right below orange rim!) */}
            <motion.div
              key={`hoop-flash-${goalPulseKey}`}
              data-hoop-ui="true"
              onPointerDown={handleHoopDragStart}
              initial={goalPulseKey > 0 && !shouldReduceMotion ? { scale: 1.07 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 360, damping: 18 }}
              title={isEn ? 'Drag to move hoop anywhere' : 'Tahan & geser ring ke mana saja'}
              className="relative w-[156px] h-[168px] pointer-events-auto cursor-grab active:cursor-grabbing"
            >
              {score === 0 && (
                <div
                  className={`pointer-events-none absolute top-[18px] px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide bg-white/92 dark:bg-[#14161F]/92 text-neutral-700 dark:text-neutral-200 border border-black/[0.08] dark:border-white/[0.1] shadow-xs whitespace-nowrap ${
                    facingRight ? 'left-[152px]' : '-left-[166px]'
                  }`}
                >
                  {isEn ? 'Hold click to shoot →' : 'Klik tahan & lepas untuk tembak →'}
                </div>
              )}

              {/* Rim Anchor Box (Verlet chain net pins directly to this center!) */}
              <div
                ref={rimZoneRef}
                className="absolute top-[54px] w-[58px] h-[24px] rounded-full pointer-events-none"
                style={{ left: facingRight ? '67px' : '31px' }}
              />

              <span
                className="pointer-events-none absolute top-[14px] text-[8px] font-extrabold tracking-wider text-slate-500 dark:text-slate-400 z-10"
                style={{ left: facingRight ? '106px' : '29px' }}
              >
                3×3
              </span>

              <svg
                viewBox="0 0 156 168"
                className="w-full h-full overflow-visible transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: facingRight ? 'scaleX(-1)' : 'scaleX(1)' }}
              >
                <ellipse
                  cx="116"
                  cy="161"
                  rx="34"
                  ry="6"
                  className="fill-slate-900/15 dark:fill-black/45"
                />
                <path
                  d="M 92 158 L 146 158 L 142 142 L 106 142 Z"
                  className="fill-neutral-900 dark:fill-neutral-800 stroke-black/20 dark:stroke-white/15"
                  strokeWidth="1.2"
                />
                <rect
                  x="120"
                  y="52"
                  width="12"
                  height="92"
                  rx="4"
                  className="fill-neutral-800 dark:fill-neutral-700"
                />
                <rect x="122" y="88" width="8" height="44" rx="2" fill="#F97316" opacity="0.92" />
                <path
                  d="M 124 58 L 88 46 L 88 56 L 124 68 Z"
                  className="fill-neutral-800 dark:fill-neutral-700"
                />

                {/* Tempered Acrylic Backboard with LED GOAL Flash */}
                <motion.rect
                  key={`board-${goalPulseKey}`}
                  x="22"
                  y="10"
                  width="76"
                  height="56"
                  rx="6"
                  initial={
                    goalPulseKey > 0
                      ? {
                          stroke: '#10B981',
                          strokeWidth: 4.5,
                          filter: 'drop-shadow(0 0 14px rgba(249,115,22,0.9))',
                        }
                      : false
                  }
                  animate={{
                    stroke: 'rgba(148,163,184,0.88)',
                    strokeWidth: 1.8,
                    filter: 'drop-shadow(0 0 0px rgba(249,115,22,0))',
                  }}
                  transition={{ duration: 0.75 }}
                  className="fill-white/80 dark:fill-slate-900/72"
                />
                <motion.rect
                  key={`sq-${goalPulseKey}`}
                  x="44"
                  y="34"
                  width="32"
                  height="24"
                  rx="2"
                  fill="none"
                  initial={goalPulseKey > 0 ? { stroke: '#FBBF24', strokeWidth: 3.4 } : false}
                  animate={{ stroke: '#EA580C', strokeWidth: 2 }}
                  transition={{ duration: 0.65 }}
                  opacity="0.95"
                />

                {/* Back half of Orange Steel Rim (front half renders on z-40 Canvas over the swinging chain links!) */}
                <motion.g
                  key={`rim-${goalPulseKey}`}
                  style={{ transformOrigin: '60px 66px' }}
                  initial={goalPulseKey > 0 && !shouldReduceMotion ? { y: 4, scaleX: 1.05 } : false}
                  animate={{ y: 0, scaleX: 1 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 14 }}
                >
                  <ellipse
                    cx="60"
                    cy="66"
                    rx="23"
                    ry="5.2"
                    fill="none"
                    stroke="#C2410C"
                    strokeWidth="3.6"
                  />
                </motion.g>
              </svg>
            </motion.div>
          </aside>
        </>
      )}
    </>
  );
};
