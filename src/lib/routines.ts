import { armCare } from '../data/shared/armCare';
import { drills } from '../data/shared/drills';
import { medBall } from '../data/shared/medBall';
import type { Player, Routine } from '../types/player';

/** Shared library merged with any per-player overrides. */
export function getLibrary(player: Player) {
  return {
    armCare: { ...armCare, ...(player.overrides?.armCare ?? {}) } as Record<string, Routine>,
    drills: { ...drills, ...(player.overrides?.drills ?? {}) } as Record<string, Routine>,
    medBall: { ...medBall, ...(player.overrides?.medBall ?? {}) } as Record<string, Routine>,
  };
}

export function getArmCare(player: Player, id?: string): Routine | undefined {
  return id ? getLibrary(player).armCare[id] : undefined;
}
export function getDrillSet(player: Player, id?: number): Routine | undefined {
  return id ? getLibrary(player).drills[String(id)] : undefined;
}
export function getMedBall(player: Player, id?: number): Routine | undefined {
  return id ? getLibrary(player).medBall[String(id)] : undefined;
}
