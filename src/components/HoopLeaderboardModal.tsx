import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, CheckCircle2, Cloud, Flame, HardDrive, Loader2, Send, Trophy, X } from 'lucide-react';
import { useApp } from '../context';
import {
  fetchHoopLeaderboard,
  submitHoopScore,
  type HoopLeaderboardEntry,
} from '../lib/supabase';

const PLAYER_NAME_KEY = 'fauzi_bimo_player_name_v1';

interface HoopLeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentScore: number;
  goalsMade: number;
  bestStreak: number;
  hasSubmittedCurrent: boolean;
  onScoreSubmitted: () => void;
}

export const HoopLeaderboardModal: React.FC<HoopLeaderboardModalProps> = ({
  isOpen,
  onClose,
  currentScore,
  goalsMade,
  bestStreak,
  hasSubmittedCurrent,
  onScoreSubmitted,
}) => {
  const { language } = useApp();
  const isEn = language === 'en';

  const [entries, setEntries] = useState<HoopLeaderboardEntry[]>([]);
  const [source, setSource] = useState<'supabase' | 'local'>('local');
  const [loading, setLoading] = useState(false);
  const [playerName, setPlayerName] = useState<string>(() => {
    try {
      return window.localStorage.getItem(PLAYER_NAME_KEY) || '';
    } catch {
      return '';
    }
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [justSavedId, setJustSavedId] = useState<string | null>(null);

  const loadBoard = useCallback(async () => {
    setLoading(true);
    const res = await fetchHoopLeaderboard();
    setEntries(res.entries);
    setSource(res.source);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    void (async () => {
      setLoading(true);
      const res = await fetchHoopLeaderboard();
      if (!cancelled) {
        setEntries(res.entries);
        setSource(res.source);
        setLoading(false);
      }
    })();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const trimmed = playerName.trim();
    if (trimmed.length < 2) {
      setErrorMsg(isEn ? 'Enter at least 2 characters.' : 'Masukkan minimal 2 huruf nama kamu.');
      return;
    }

    setSubmitting(true);
    try {
      window.localStorage.setItem(PLAYER_NAME_KEY, trimmed);
    } catch {
      // Ignore storage errors
    }

    const res = await submitHoopScore({
      playerName: trimmed,
      score: currentScore,
      goalsMade: Math.max(1, goalsMade),
      bestStreak: Math.max(1, bestStreak),
    });
    setSubmitting(false);

    if (!res.success) {
      setErrorMsg(res.message || (isEn ? 'Failed to save score.' : 'Gagal menyimpan skor.'));
      return;
    }

    if (res.entry) {
      setJustSavedId(res.entry.id);
    }
    onScoreSubmitted();
    await loadBoard();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isEn ? 'FIBA 3x3 Top Shooters Leaderboard' : 'Papan Peringkat Top Shooter FIBA 3x3'}
          data-hoop-ui="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-xs"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md max-h-[86dvh] flex flex-col rounded-3xl bg-white dark:bg-[#12141C] border border-black/[0.08] dark:border-white/[0.1] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-md shadow-orange-500/20">
                  <Trophy className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white leading-tight">
                    {isEn ? '3×3 Top Shooters' : 'Papan Peringkat 3×3'}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 dark:text-neutral-400">
                    {source === 'supabase' ? (
                      <>
                        <Cloud className="w-3 h-3 text-emerald-500" />
                        <span>{isEn ? 'Live Global Leaderboard' : 'Peringkat Global Live'}</span>
                      </>
                    ) : (
                      <>
                        <HardDrive className="w-3 h-3 text-amber-500" />
                        <span>{isEn ? 'Local Leaderboard' : 'Peringkat Lokal (Preview)'}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={isEn ? 'Close leaderboard' : 'Tutup papan peringkat'}
                className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Submit Current Session Score Form */}
            {currentScore >= 2 && !hasSubmittedCurrent && (
              <form
                onSubmit={handleSubmit}
                className="px-5 py-4 bg-orange-500/[0.06] dark:bg-orange-400/[0.07] border-b border-orange-500/15 space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-neutral-700 dark:text-neutral-200">
                    {isEn ? 'Record your score!' : 'Catat namamu di peringkat!'}
                  </span>
                  <div className="flex items-center gap-2 font-bold tabular-nums">
                    <span className="px-2 py-0.5 rounded-full bg-orange-500 text-white">
                      {currentScore} PTS
                    </span>
                    <span className="text-neutral-500 dark:text-neutral-400">
                      {goalsMade} {isEn ? 'goals' : 'gol'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={playerName}
                    onChange={(e) => {
                      setPlayerName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    maxLength={24}
                    placeholder={isEn ? 'Your name (e.g. Dimas)' : 'Nama kamu (misal: Dimas)'}
                    className="flex-1 min-w-0 h-10 px-3.5 rounded-xl bg-white dark:bg-[#191C26] border border-black/10 dark:border-white/15 text-xs sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-orange-500/60"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="h-10 px-4 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 active:scale-[0.97] disabled:opacity-50 transition-all cursor-pointer shrink-0"
                  >
                    {submitting ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    <span>{isEn ? 'Save' : 'Simpan'}</span>
                  </button>
                </div>

                {errorMsg && (
                  <p className="text-[11px] font-medium text-red-600 dark:text-red-400">{errorMsg}</p>
                )}
              </form>
            )}

            {hasSubmittedCurrent && currentScore >= 2 && (
              <div className="px-5 py-2.5 bg-emerald-500/10 border-b border-emerald-500/20 flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {isEn
                    ? 'Score saved! Shoot more baskets to climb higher.'
                    : 'Skor kamu sudah tercatat! Cetak gol lagi untuk naik peringkat.'}
                </span>
              </div>
            )}

            {/* Ranked List */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2">
              {loading ? (
                <div className="py-10 flex flex-col items-center justify-center gap-2 text-neutral-400 text-xs">
                  <Loader2 className="w-5 h-5 animate-spin text-orange-500" />
                  <span>{isEn ? 'Loading rankings...' : 'Memuat peringkat...'}</span>
                </div>
              ) : entries.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <Award className="w-8 h-8 text-neutral-300 dark:text-neutral-700 mx-auto" />
                  <p className="text-xs sm:text-sm font-semibold text-neutral-700 dark:text-neutral-200">
                    {isEn ? 'No scores recorded yet' : 'Belum ada skor tercatat'}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-xs mx-auto">
                    {isEn
                      ? 'Hold click & release on the Achievements section to score your first basket and claim #1!'
                      : 'Tahan klik & lepas di bagian Prestasi untuk mencetak gol pertama dan jadi juara #1!'}
                  </p>
                </div>
              ) : (
                entries.map((item, idx) => {
                  const rank = idx + 1;
                  const isMine = item.id === justSavedId;
                  const medalTone =
                    rank === 1
                      ? 'bg-amber-400/20 text-amber-600 dark:text-amber-300 border-amber-400/40'
                      : rank === 2
                        ? 'bg-slate-300/25 text-slate-600 dark:text-slate-300 border-slate-400/35'
                        : rank === 3
                          ? 'bg-orange-400/20 text-orange-600 dark:text-orange-300 border-orange-400/35'
                          : 'bg-neutral-100 dark:bg-white/[0.06] text-neutral-500 dark:text-neutral-400 border-transparent';

                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl border transition-colors ${
                        isMine
                          ? 'bg-orange-500/10 border-orange-500/35'
                          : 'bg-neutral-50/90 dark:bg-white/[0.03] border-black/[0.04] dark:border-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-7 h-7 rounded-xl border text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums ${medalTone}`}
                        >
                          {rank}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white truncate">
                            {item.playerName}
                          </p>
                          <div className="flex items-center gap-2 text-[10px] text-neutral-500 dark:text-neutral-400">
                            <span>
                              {item.goalsMade} {isEn ? 'goals' : 'gol'}
                            </span>
                            {item.bestStreak >= 2 && (
                              <span className="inline-flex items-center gap-0.5 text-orange-600 dark:text-orange-400 font-semibold">
                                <Flame className="w-2.5 h-2.5" />
                                {item.bestStreak}x
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-sm font-extrabold text-neutral-900 dark:text-white tabular-nums">
                          {item.score}
                        </span>
                        <span className="ml-1 text-[10px] font-semibold text-neutral-400">PTS</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
