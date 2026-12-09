import { createClient } from '@supabase/supabase-js';
import type { ConsultationFormState, BasketballRsvpState, TestimonialMessage } from '../types';
import { notifyBasketballRsvpEmail, notifyConsultationEmail } from './notifications';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl !== 'https://your-project-id.supabase.co' &&
  !supabaseUrl.includes('placeholder') &&
  !supabaseAnonKey.includes('your-anon-key')
);

// Real client or null if not configured
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Local fallback storage keys for zero-error resiliency
const LOCAL_STORAGE_CONSULTATIONS = 'fbn_consultations_v1';
const LOCAL_STORAGE_RSVPS = 'fbn_basketball_rsvps_v1';
const LOCAL_STORAGE_LEADERBOARD = 'fbn_hoop_leaderboard_v1';

export interface HoopLeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  goalsMade: number;
  bestStreak: number;
  createdAt: string;
}

function readLocalLeaderboard(): HoopLeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_LEADERBOARD);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HoopLeaderboardEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function sortLeaderboard(list: HoopLeaderboardEntry[]): HoopLeaderboardEntry[] {
  return [...list]
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.goalsMade !== a.goalsMade) return b.goalsMade - a.goalsMade;
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    })
    .slice(0, 12);
}

export async function fetchHoopLeaderboard(): Promise<{
  entries: HoopLeaderboardEntry[];
  source: 'supabase' | 'local';
}> {
  if (supabase && isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('hoop_leaderboard')
        .select('id, player_name, score, goals_made, best_streak, created_at')
        .order('score', { ascending: false })
        .order('goals_made', { ascending: false })
        .order('created_at', { ascending: true })
        .limit(12);

      if (!error && data) {
        return {
          source: 'supabase',
          entries: data.map((row) => ({
            id: String(row.id),
            playerName: String(row.player_name),
            score: Number(row.score),
            goalsMade: Number(row.goals_made),
            bestStreak: Number(row.best_streak),
            createdAt: String(row.created_at),
          })),
        };
      }
    } catch {
      // Fall through cleanly to local leaderboard
    }
  }

  return {
    source: 'local',
    entries: sortLeaderboard(readLocalLeaderboard()),
  };
}

export async function submitHoopScore(payload: {
  playerName: string;
  score: number;
  goalsMade: number;
  bestStreak: number;
}): Promise<{
  success: boolean;
  entry?: HoopLeaderboardEntry;
  source: 'supabase' | 'local';
  message?: string;
}> {
  const cleanName = payload.playerName.trim().replace(/\s+/g, ' ').slice(0, 24);
  if (cleanName.length < 2) {
    return { success: false, source: 'local', message: 'Nama minimal 2 huruf.' };
  }
  if (payload.score < 2) {
    return { success: false, source: 'local', message: 'Cetak minimal 1 gol terlebih dahulu.' };
  }

  if (supabase && isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('hoop_leaderboard')
        .insert([
          {
            player_name: cleanName,
            score: Math.min(9999, Math.round(payload.score)),
            goals_made: Math.max(1, Math.round(payload.goalsMade)),
            best_streak: Math.max(1, Math.round(payload.bestStreak)),
          },
        ])
        .select('id, player_name, score, goals_made, best_streak, created_at')
        .single();

      if (!error && data) {
        return {
          success: true,
          source: 'supabase',
          entry: {
            id: String(data.id),
            playerName: String(data.player_name),
            score: Number(data.score),
            goalsMade: Number(data.goals_made),
            bestStreak: Number(data.best_streak),
            createdAt: String(data.created_at),
          },
        };
      }
    } catch {
      // Fallback gracefully to local storage
    }
  }

  const localEntry: HoopLeaderboardEntry = {
    id: `local-${Date.now()}`,
    playerName: cleanName,
    score: Math.round(payload.score),
    goalsMade: Math.max(1, Math.round(payload.goalsMade)),
    bestStreak: Math.max(1, Math.round(payload.bestStreak)),
    createdAt: new Date().toISOString(),
  };
  const updated = sortLeaderboard([localEntry, ...readLocalLeaderboard()]);
  try {
    localStorage.setItem(LOCAL_STORAGE_LEADERBOARD, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }

  return {
    success: true,
    source: 'local',
    entry: localEntry,
  };
}

function saveLocalRecord<T>(storageKey: string, item: T): void {
  const existing = JSON.parse(localStorage.getItem(storageKey) || '[]') as T[];
  existing.unshift(item);
  localStorage.setItem(storageKey, JSON.stringify(existing));
}

export async function submitConsultation(data: ConsultationFormState): Promise<{ success: boolean; message: string; id?: string }> {
  try {
    const insertToSupabase = async (): Promise<boolean> => {
      if (!supabase || !isSupabaseConfigured) {
        return false;
      }
      const { error } = await supabase
        .from('consultations')
        .insert([
          {
            full_name: data.fullName,
            phone_number: data.phoneNumber,
            email: data.email || null,
            business_name: data.businessName || null,
            service_type: data.serviceType,
            preferred_date: data.preferredDate || null,
            notes: data.notes || null,
            created_at: new Date().toISOString(),
            status: 'pending'
          }
        ]);

      if (error) {
        console.warn('Supabase insert failed, fallback to local store:', error.message);
        return false;
      }
      return true;
    };

    const [savedToSupabase, emailSent] = await Promise.all([
      insertToSupabase(),
      notifyConsultationEmail(data),
    ]);

    if (savedToSupabase) {
      return {
        success: true,
        message: emailSent
          ? 'Permohonan konsultasi tersimpan di Supabase & notifikasi email langsung terkirim ke Pak Bimo!'
          : 'Permohonan konsultasi berhasil tersimpan di database Supabase UP PMPTSP Kelurahan Bintaro!'
      };
    }

    const localId = 'local-' + Date.now();
    saveLocalRecord(LOCAL_STORAGE_CONSULTATIONS, {
      ...data,
      id: localId,
      created_at: new Date().toISOString(),
      status: 'pending (demo mode)'
    });

    return {
      success: true,
      message: emailSent
        ? 'Permohonan konsultasi berhasil dicatat & notifikasi email terkirim ke Pak Bimo!'
        : 'Permohonan konsultasi berhasil dicatat secara lokal (hubungkan Supabase untuk integrasi cloud langsung)!',
      id: localId
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Terjadi kendala jaringan';
    return { success: false, message: errorMsg };
  }
}

export async function submitBasketballRsvp(data: BasketballRsvpState): Promise<{ success: boolean; message: string; id?: string }> {
  try {
    const insertToSupabase = async (): Promise<{ ok: boolean; id?: string }> => {
      if (!supabase || !isSupabaseConfigured) {
        return { ok: false };
      }
      const { data: inserted, error } = await supabase
        .from('basketball_rsvps')
        .insert([
          {
            full_name: data.fullName,
            whatsapp_number: data.whatsappNumber,
            instagram_handle: data.instagramHandle || null,
            session_date: data.sessionDate,
            position: data.position,
            attendance_status: data.attendanceStatus,
            notes: data.notes || null,
            created_at: new Date().toISOString()
          }
        ])
        .select()
        .single();

      if (error) {
        console.warn('Supabase RSVP insert error, fallback to local store:', error.message);
        return { ok: false };
      }
      return { ok: true, id: inserted?.id };
    };

    const [supaRes, emailSent] = await Promise.all([
      insertToSupabase(),
      notifyBasketballRsvpEmail(data),
    ]);

    if (supaRes.ok) {
      return {
        success: true,
        message: emailSent
          ? 'RSVP tersimpan di Supabase & notifikasi email langsung terkirim! Sampai jumpa di The Forum Bintaro Rabu jam 20:00 WIB!'
          : 'RSVP berhasil tersimpan! Sampai jumpa di The Forum Sports Hub Bintaro Rabu jam 20:00 WIB!',
        id: supaRes.id
      };
    }

    const rsvpId = 'rsvp-' + Date.now();
    saveLocalRecord(LOCAL_STORAGE_RSVPS, {
      ...data,
      id: rsvpId,
      created_at: new Date().toISOString()
    });

    return {
      success: true,
      message: emailSent
        ? 'RSVP tercatat & notifikasi email terkirim! Jangan lupa bawa jersey & sepatu basket Rabu jam 20:00 WIB di The Forum Bintaro.'
        : 'RSVP tercatat! Jangan lupa bawa jersey & sepatu basket Rabu jam 20:00 WIB di The Forum Sports Hub Bintaro.',
      id: rsvpId
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Terjadi kendala saat RSVP';
    return { success: false, message: errorMsg };
  }
}

// Initial mock testimonials representing public service & community
export const INITIAL_TESTIMONIALS: TestimonialMessage[] = [
  {
    id: 'testi-1',
    name: 'Hendra Gunawan',
    roleOrBusiness: 'Owner Kafe Kopi Bintaro (UMKM)',
    message: 'Pelayanan Mas Bimo di UP PMPTSP Kelurahan Bintaro sangat solutif. NIB dan izin berusaha kafe kami tuntas tanpa kendala, asistensinya ramah dan jelas!',
    date: '18 Nov 2026',
    rating: 5
  },
  {
    id: 'testi-2',
    name: 'Rian Pratama',
    roleOrBusiness: 'Member Komunitas Basket Rabu Bahagia',
    message: 'Ketua komunitas yang humble dan solid di lapangan The Forum Bintaro! Permainan selalu seru, kompetitif, dan penuh keakraban setiap Rabu malam.',
    date: '12 Nov 2026',
    rating: 5
  },
  {
    id: 'testi-3',
    name: 'Siti Sarah, S.E.',
    roleOrBusiness: 'Inkubator Bisnis Jakarta Selatan',
    message: 'Kolaborasi dalam promosi investasi dan fasilitasi legalitas usaha bersama Pak Bimo sangat memajukan ekosistem wirausaha lokal Bintaro.',
    date: '05 Nov 2026',
    rating: 5
  }
];
