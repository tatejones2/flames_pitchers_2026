import type { ThrowType } from '../types/player';

export const THROW_COLORS: Record<ThrowType, { bg: string; fg: string; sub: string }> = {
  bullpen: { bg: 'var(--c-accent)', fg: 'var(--c-paper)', sub: 'rgba(255,255,255,0.72)' },
  longToss: { bg: 'var(--c-navy)', fg: 'var(--c-paper)', sub: 'rgba(255,255,255,0.66)' },
  other: { bg: 'var(--c-sky)', fg: 'var(--c-ink)', sub: 'rgba(10,10,10,0.62)' },
  none: { bg: 'var(--c-stone)', fg: 'var(--c-paper)', sub: 'rgba(255,255,255,0.75)' },
  off: { bg: 'var(--c-grey-100)', fg: 'var(--c-ink)', sub: 'var(--c-grey-600)' },
  event: { bg: 'var(--c-ink)', fg: 'var(--c-paper)', sub: 'rgba(255,255,255,0.6)' },
};

export const PITCH_COLORS: Record<string, string> = {
  FB: 'var(--c-ink)',
  SI: 'var(--c-accent)',
  SL: 'var(--c-navy)',
  CH: 'var(--c-sky)',
};
