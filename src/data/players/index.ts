import type { Player } from '../../types/player';
import tateJones from './tate-jones';

/**
 * Player registry. To add a player, create `src/data/players/<first-last>.ts`
 * (copy tate-jones.ts) and add it to this array.
 */
export const PLAYERS: Player[] = [tateJones];

export function findPlayer(id: string | undefined): Player | undefined {
  return PLAYERS.find((p) => p.id === id);
}
