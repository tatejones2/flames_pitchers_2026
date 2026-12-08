/** Safe localStorage wrapper: never throws (private mode, quota, SSR...). */
export const storage = {
  get(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* ignore */
    }
  },
  remove(key: string): void {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  },
};

export const LAST_PLAYER_KEY = 'offseason:lastPlayer';

export type DoneBlock = 'throw' | 'armCare' | 'drillSet' | 'medBall';

export const doneKey = (playerId: string, date: string, block: DoneBlock) => `done:${playerId}:${date}:${block}`;
