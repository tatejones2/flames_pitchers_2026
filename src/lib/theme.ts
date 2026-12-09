import type { Player, ThrowType } from '../types/player';

export const THROW_COLORS: Record<ThrowType, { bg: string; fg: string; sub: string }> = {
  bullpen: { bg: 'var(--c-accent)', fg: 'var(--c-paper)', sub: 'rgba(255,255,255,0.72)' },
  longToss: { bg: 'var(--c-navy)', fg: 'var(--c-paper)', sub: 'rgba(255,255,255,0.66)' },
  other: { bg: 'var(--c-sky)', fg: 'var(--c-ink)', sub: 'rgba(10,10,10,0.62)' },
  none: { bg: 'var(--c-stone)', fg: 'var(--c-paper)', sub: 'rgba(255,255,255,0.75)' },
  off: { bg: 'var(--c-grey-100)', fg: 'var(--c-ink)', sub: 'var(--c-grey-600)' },
  event: { bg: 'var(--c-ink)', fg: 'var(--c-paper)', sub: 'rgba(255,255,255,0.6)' },
};

/** Packet palette: pitches are colored by their order in the player's arsenal. */
const PITCH_PALETTE = ['var(--c-accent)', 'var(--c-navy)', 'var(--c-sky)', 'var(--c-green)', 'var(--c-gold)', 'var(--c-ink)'];

/** Code → color for one player, following the arsenal order in their packet. */
export function pitchColors(player: Player): Record<string, string> {
  const order = [
    ...(player.report?.summary?.arsenal ?? []),
    ...(player.report?.arsenal?.map((a) => a.code) ?? []),
    ...player.bullpens.flatMap((b) => b.mix.map((m) => m.pitch)),
  ];
  const map: Record<string, string> = {};
  for (const code of order) {
    if (!(code in map)) map[code] = PITCH_PALETTE[Object.keys(map).length % PITCH_PALETTE.length];
  }
  return map;
}

/** Dark pitch colors need a light outline on the navy header band. */
export const isDarkPitchColor = (c: string | undefined) => c === 'var(--c-navy)' || c === 'var(--c-ink)';
