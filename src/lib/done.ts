import { useCallback, useEffect, useState } from 'react';
import type { Player, ScheduleDay } from '../types/player';
import { isThrowDay } from './schedule';
import { doneKey, storage, type DoneBlock } from './storage';

const EVT = 'offseason:done';

export function isDone(playerId: string, date: string, block: DoneBlock): boolean {
  return storage.get(doneKey(playerId, date, block)) === '1';
}

export function setDone(playerId: string, date: string, block: DoneBlock, v: boolean) {
  const k = doneKey(playerId, date, block);
  if (v) storage.set(k, '1');
  else storage.remove(k);
  window.dispatchEvent(new CustomEvent(EVT));
}

/** Blocks that actually have work on a given day. */
export function blocksFor(day: ScheduleDay): DoneBlock[] {
  const b: DoneBlock[] = [];
  if (isThrowDay(day)) b.push('throw');
  if (day.armCare) b.push('armCare');
  if (day.drillSet) b.push('drillSet');
  if (day.medBall) b.push('medBall');
  return b;
}

export function isDayComplete(player: Player, day: ScheduleDay): boolean {
  const b = blocksFor(day);
  return b.length > 0 && b.every((k) => isDone(player.id, day.date, k));
}

/** Re-render whenever any done flag changes (this tab or another). */
export function useDoneVersion(): number {
  const [v, setV] = useState(0);
  useEffect(() => {
    const bump = () => setV((x) => x + 1);
    window.addEventListener(EVT, bump);
    window.addEventListener('storage', bump);
    return () => {
      window.removeEventListener(EVT, bump);
      window.removeEventListener('storage', bump);
    };
  }, []);
  return v;
}

export function useDone(playerId: string, date: string, block: DoneBlock): [boolean, (v: boolean) => void] {
  useDoneVersion();
  const value = isDone(playerId, date, block);
  const set = useCallback((v: boolean) => setDone(playerId, date, block, v), [playerId, date, block]);
  return [value, set];
}
