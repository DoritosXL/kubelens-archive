import type { AppName } from '../sim/types';

export interface AppColors {
  c: string;
  soft: string;
  dark: string;
  /** ClusterIP of the app's Service. */
  ip?: string;
}

export const APPS: Record<AppName, AppColors> = {
  frontend: { c: 'var(--stark-blue-500)', soft: 'var(--stark-blue-50)', dark: 'var(--stark-blue-700)', ip: '10.96.0.12' },
  cart: {
    c: 'var(--stark-purple-500)',
    soft: 'color-mix(in oklab, var(--stark-purple-500) 12%, var(--surface-raised))',
    dark: 'var(--stark-purple-600)',
    ip: '10.96.0.31',
  },
  curl: { c: 'var(--stark-ink-500)', soft: 'var(--stark-ink-100)', dark: 'var(--stark-ink-700)' },
};

export const RING = '3px solid var(--stark-yellow-300)';
export const NO_RING = '3px solid transparent';
export const PULSE = 'kl-pulse 1.6s infinite';
