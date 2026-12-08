import { createContext, useContext } from 'react';
import type { Player } from '../types/player';

export const PlayerContext = createContext<Player | null>(null);

export function usePlayer(): Player {
  const p = useContext(PlayerContext);
  if (!p) throw new Error('usePlayer must be used inside a PlayerContext provider');
  return p;
}
