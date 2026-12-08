import type { Player } from '../../types/player';
import brandtCorley from './brandt-corley';
import tateJones from './tate-jones';

/**
 * Player registry. To add a player, create `src/data/players/<first-last>.ts`
 * (copy tate-jones.ts) and add it to this array.
 */
export const PLAYERS: Player[] = [tateJones, brandtCorley];

export function findPlayer(id: string | undefined): Player | undefined {
  return PLAYERS.find((p) => p.id === id);
}
