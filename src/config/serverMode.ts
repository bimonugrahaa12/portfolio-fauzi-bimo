export type ServerMode = 'normal' | '500';

const SERVER_500_VALUES = new Set(['500', 'server500', 'down', 'offline', 'maintenance']);
const SERVER_NORMAL_VALUES = new Set(['normal', 'online', 'up', 'live', '200']);

/**
 * Resolves the active server environment mode from Vite env variables.
 *
 * Primary variable (recommended for local & Vercel Dashboard):
 *   VITE_SERVER_MODE=normal  -> Normal portfolio mode (default)
 *   VITE_SERVER_MODE=500     -> Server 500 maintenance / offline mode
 *
 * Legacy compatibility:
 *   VITE_SERVER_DOWN=true    -> Treated as '500' when VITE_SERVER_MODE is unset
 */
export function resolveServerMode(): ServerMode {
  const rawMode = (import.meta.env.VITE_SERVER_MODE ?? '').trim().toLowerCase();
  if (SERVER_500_VALUES.has(rawMode)) {
    return '500';
  }
  if (SERVER_NORMAL_VALUES.has(rawMode)) {
    return 'normal';
  }

  const legacyDown = (import.meta.env.VITE_SERVER_DOWN ?? '').trim().toLowerCase();
  if (legacyDown === 'true' || legacyDown === '1') {
    return '500';
  }

  return 'normal';
}

export const SERVER_MODE: ServerMode = resolveServerMode();
export const IS_SERVER_500_MODE: boolean = SERVER_MODE === '500';
