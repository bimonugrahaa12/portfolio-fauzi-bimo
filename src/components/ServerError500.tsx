import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Moon,
  RefreshCw,
  ServerCrash,
  Sun,
} from 'lucide-react';
import { useApp } from '../context';
import { GlobalBackground } from './GlobalBackground';

interface ServerError500Props {
  onRetry?: () => void;
  onGoHome?: () => void;
  errorRef?: string;
}

/**
 * Executive HTTP 500 Server Error page matching Fauzi Bimo Nugroho's portfolio system:
 * - Civic Architectural Grid + Soft Ambient Glow canvas (Light & Dark Mode)
 * - Double-Bezel machined card container with bespoke civic-server / 3x3 arc signal emblem
 * - What -> Why -> How UX writing (calm, honest, zero blame, no raw stack traces)
 * - Live connection retry probe + zero dead-end direct official channels
 */
export const ServerError500: React.FC<ServerError500Props> = ({
  onRetry,
  onGoHome,
  errorRef,
}) => {
  const { language, setLanguage, theme, toggleTheme } = useApp();
  const isEn = language === 'en';
  const shouldReduceMotion = useReducedMotion();

  const [checking, setChecking] = useState(false);
  const [retryFeedback, setRetryFeedback] = useState<'idle' | 'unreachable'>('idle');
  const [copiedRef, setCopiedRef] = useState(false);
  const [capturedAt] = useState(() => new Date());

  const incidentMeta = useMemo(() => {
    const timeLabel = capturedAt.toLocaleTimeString(isEn ? 'en-GB' : 'id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const code =
      errorRef ||
      `SRV-500-${String(capturedAt.getHours()).padStart(2, '0')}${String(capturedAt.getMinutes()).padStart(2, '0')}`;
    return { timeLabel, code };
  }, [capturedAt, errorRef, isEn]);

  const handleRetry = async () => {
    if (checking) return;
    setChecking(true);
    setRetryFeedback('idle');

    try {
      const res = await fetch('/', { method: 'HEAD', cache: 'no-store' });
      if (res.ok) {
        if (onRetry) {
          onRetry();
          return;
        }
        window.location.href = '/';
        return;
      }
      setRetryFeedback('unreachable');
    } catch {
      setRetryFeedback('unreachable');
    } finally {
      setChecking(false);
    }
  };

  const handleGoHome = () => {
    if (onGoHome) {
      onGoHome();
      return;
    }
    window.location.href = '/';
  };

  const handleCopyDiagnostic = async () => {
    const summary = `HTTP 500 | Ref: ${incidentMeta.code} | URL: ${window.location.href}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2200);
    } catch {
      // Ignore clipboard denial cleanly
    }
  };

  return (
    <div className="min-h-dvh bg-[#F5F6F8] dark:bg-[#090B10] text-[#111111] dark:text-[#EDEDF0] flex flex-col relative overflow-x-clip transition-colors duration-300">
      {/* Same signature Civic Architectural Grid + Soft Ambient Glow + Interactive Canvas */}
      <GlobalBackground />

      {/* Minimal Floating Top Brand & Theme/Language Bar */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 flex items-center justify-between gap-3">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleGoHome();
          }}
          className="inline-flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-4 rounded-xl"
        >
          <span className="w-9 h-9 rounded-xl bg-[#111111] dark:bg-white text-white dark:text-[#111111] flex items-center justify-center text-xs font-extrabold tracking-tight shadow-sm group-hover:scale-105 transition-transform">
            FB
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-white leading-tight">
              Fauzi Bimo
            </span>
            <span className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-tight hidden sm:inline">
              {isEn ? 'DPMPTSP Civil Servant & FIBA 3×3 Athlete' : 'ASN DPMPTSP & Atlet FIBA 3×3'}
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div className="inline-flex items-center p-1 rounded-full bg-white/90 dark:bg-[#14161E]/90 border border-black/[0.08] dark:border-white/[0.1] shadow-xs">
            <button
              type="button"
              onClick={() => setLanguage('id')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                language === 'id'
                  ? 'bg-[#111111] dark:bg-white text-white dark:text-[#111111]'
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-[#111111] dark:bg-white text-white dark:text-[#111111]'
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isEn ? 'Toggle color theme' : 'Ganti tema warna'}
            className="w-9 h-9 rounded-full bg-white/90 dark:bg-[#14161E]/90 border border-black/[0.08] dark:border-white/[0.1] flex items-center justify-center text-neutral-700 dark:text-neutral-200 hover:scale-105 active:scale-95 transition-transform shadow-xs cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Centered Double-Bezel Error Card */}
      <main className="relative z-10 flex-grow flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
        <motion.section
          aria-labelledby="error-500-title"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          className="w-full max-w-2xl rounded-[2rem] p-2 bg-black/[0.035] dark:bg-white/[0.045] ring-1 ring-black/[0.06] dark:ring-white/[0.1] shadow-[0_24px_64px_-24px_rgba(15,23,42,0.14)] dark:shadow-[0_24px_64px_-20px_rgba(0,0,0,0.65)]"
        >
          {/* Inner Machined Core */}
          <div className="rounded-[calc(2rem-0.5rem)] bg-white/95 dark:bg-[#12141C]/95 border border-black/[0.05] dark:border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] p-6 sm:p-10 space-y-7">
            {/* Top Status Pill + Bespoke Architectural Server-Signal Emblem */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-amber-500/10 dark:bg-amber-400/10 border border-amber-500/25 text-xs font-medium text-amber-800 dark:text-amber-300">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  {!shouldReduceMotion && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  )}
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                </span>
                <span>
                  {isEn
                    ? 'Status 500 · Server connection interrupted'
                    : 'Status 500 · Koneksi server terganggu'}
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-neutral-400 dark:text-neutral-500 tabular-nums">
                <ServerCrash className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{incidentMeta.code}</span>
                <span>·</span>
                <span>{incidentMeta.timeLabel}</span>
              </span>
            </div>

            {/* Center Split: Monumental 500 Numeral + Bespoke Civic-Node / Court-Arc Emblem */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-8 space-y-3">
                <div
                  aria-hidden="true"
                  className="text-[clamp(3.75rem,12vw,5.75rem)] font-semibold tracking-tighter leading-none tabular-nums font-display bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-400 dark:from-white dark:via-neutral-200 dark:to-neutral-500 bg-clip-text text-transparent select-none"
                >
                  500
                </div>

                <h1
                  id="error-500-title"
                  className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 dark:text-white font-display leading-snug"
                >
                  {isEn
                    ? 'Server connection is temporarily unavailable'
                    : 'Koneksi ke server sedang terganggu'}
                </h1>

                {/* What -> Why -> How error copy */}
                <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {isEn
                    ? 'This portfolio page could not reach our server right now. It is usually a brief network or server maintenance interruption on our side. Try reloading in a moment, or reach Fauzi Bimo directly through the official links below.'
                    : 'Halaman portofolio belum dapat terhubung ke server layanan saat ini. Gangguan ini umumnya bersifat sementara karena pemeliharaan atau kendala jaringan di sisi server. Coba muat ulang beberapa saat lagi, atau hubungi langsung melalui kanal resmi di bawah.'}
                </p>
              </div>

              {/* Minimalist Bespoke Vector Emblem: Server Stack <-> Disconnected Signal + 3x3 Arc */}
              <div className="hidden sm:flex sm:col-span-4 justify-center" aria-hidden="true">
                <div className="relative w-36 h-36 rounded-3xl bg-neutral-100/90 dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 144 144" className="w-full h-full">
                    {/* Subtle blueprint court arcs inside emblem */}
                    <circle
                      cx="72"
                      cy="72"
                      r="56"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeDasharray="4 6"
                      className="text-slate-900/12 dark:text-blue-200/15"
                    />
                    <circle
                      cx="72"
                      cy="72"
                      r="38"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-orange-600/20 dark:text-orange-400/20"
                    />

                    {/* Top Web Node */}
                    <rect
                      x="44"
                      y="30"
                      width="56"
                      height="24"
                      rx="7"
                      className="fill-white dark:fill-[#1A1D28] stroke-neutral-300 dark:stroke-white/20"
                      strokeWidth="1.5"
                    />
                    <circle cx="55" cy="42" r="2.8" fill="#10B981" />
                    <line
                      x1="64"
                      y1="42"
                      x2="89"
                      y2="42"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      className="text-neutral-400 dark:text-neutral-500"
                    />

                    {/* Broken connection gap with amber timeout slash */}
                    <line
                      x1="72"
                      y1="56"
                      x2="72"
                      y2="65"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeDasharray="2 3"
                      className="text-amber-500"
                    />
                    <circle
                      cx="72"
                      cy="72"
                      r="8"
                      className="fill-amber-500/15 stroke-amber-500"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 69 69 L 75 75 M 75 69 L 69 75"
                      stroke="#F59E0B"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <line
                      x1="72"
                      y1="80"
                      x2="72"
                      y2="89"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeDasharray="2 3"
                      className="text-amber-500"
                    />

                    {/* Bottom Server Node */}
                    <rect
                      x="44"
                      y="90"
                      width="56"
                      height="24"
                      rx="7"
                      className="fill-white dark:fill-[#1A1D28] stroke-neutral-300 dark:stroke-white/20"
                      strokeWidth="1.5"
                    />
                    <circle cx="55" cy="102" r="2.8" fill="#F97316" />
                    <line
                      x1="64"
                      y1="102"
                      x2="89"
                      y2="102"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      className="text-neutral-400 dark:text-neutral-500"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Inline honest feedback if live retry still failed */}
            {retryFeedback === 'unreachable' && (
              <div
                role="status"
                className="px-4 py-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-amber-900 dark:text-amber-200"
              >
                {isEn
                  ? 'The server is still unreachable right now. Wait a few seconds and try reloading again, or send an email directly.'
                  : 'Server masih belum merespons saat ini. Tunggu beberapa detik lalu coba muat ulang lagi, atau kirim email langsung.'}
              </div>
            )}

            {/* Action Buttons (Button-in-Button trailing icon architecture) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleRetry}
                disabled={checking}
                className="group w-full sm:w-auto min-h-12 inline-flex items-center justify-between sm:justify-center gap-3 pl-5 pr-2.5 py-2.5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-[#111111] hover:bg-neutral-800 dark:hover:bg-neutral-200 active:scale-[0.98] disabled:opacity-65 transition-all duration-200 text-xs sm:text-sm font-semibold shadow-md shadow-black/10 dark:shadow-none cursor-pointer"
              >
                <span>
                  {checking
                    ? isEn
                      ? 'Checking connection...'
                      : 'Memeriksa koneksi...'
                    : isEn
                      ? 'Reload page'
                      : 'Muat ulang halaman'}
                </span>
                <span className="w-7 h-7 rounded-full bg-white/15 dark:bg-black/10 flex items-center justify-center shrink-0">
                  <RefreshCw
                    className={`w-3.5 h-3.5 text-white dark:text-[#111111] ${checking ? 'animate-spin' : 'group-hover:rotate-45 transition-transform duration-300'}`}
                  />
                </span>
              </button>

              <button
                type="button"
                onClick={handleGoHome}
                className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-neutral-100 dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/[0.1] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200/70 dark:hover:bg-white/[0.12] active:scale-[0.98] transition-all duration-200 text-xs sm:text-sm font-medium cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span>{isEn ? 'Back to homepage' : 'Kembali ke beranda'}</span>
              </button>
            </div>

            {/* Zero Dead-End Official Contact & Civic Continuity Strip */}
            <div className="pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  {isEn
                    ? 'Need urgent licensing assistance or community coordination?'
                    : 'Butuh konsultasi perizinan atau koordinasi komunitas sekarang?'}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="mailto:bimonugroho.12jan@gmail.com"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-white/[0.06] hover:bg-neutral-200/80 dark:hover:bg-white/[0.12] text-xs font-medium text-neutral-800 dark:text-neutral-200 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>bimonugroho.12jan@gmail.com</span>
                  </a>
                  <a
                    href="https://jakevo.jakarta.go.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-white/[0.06] hover:bg-neutral-200/80 dark:hover:bg-white/[0.12] text-xs font-medium text-neutral-700 dark:text-neutral-300 transition-colors"
                  >
                    <span>JAKEVO DKI</span>
                    <ArrowUpRight className="w-3 h-3 shrink-0" />
                  </a>
                  <a
                    href="https://oss.go.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-white/[0.06] hover:bg-neutral-200/80 dark:hover:bg-white/[0.12] text-xs font-medium text-neutral-700 dark:text-neutral-300 transition-colors"
                  >
                    <span>OSS-RBA</span>
                    <ArrowUpRight className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyDiagnostic}
                className="self-start sm:self-end inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                {copiedRef ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {isEn ? 'Reference copied' : 'Kode disalin'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Copy reference' : 'Salin info gangguan'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Subtle Footer Attribution */}
      <footer className="relative z-10 py-5 px-4 text-center text-[11px] text-neutral-400 dark:text-neutral-500">
        Fauzi Bimo Nugroho · UP PMPTSP Kelurahan Bintaro &amp; FIBA 3×3
      </footer>
    </div>
  );
};
