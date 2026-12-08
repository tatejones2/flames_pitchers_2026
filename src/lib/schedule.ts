import { differenceInCalendarWeeks } from 'date-fns';
import type { BullpenPlan, Player, ScheduleDay, ThrowType } from '../types/player';
import { daysBetween, fromISO } from './dates';

export type ProgramStatus = 'before' | 'during' | 'after';

export function getDay(player: Player, iso: string): ScheduleDay | null {
  return player.schedule.find((d) => d.date === iso) ?? null;
}

export function programStatus(player: Player, iso: string): ProgramStatus {
  if (iso < player.program.start) return 'before';
  if (iso > player.program.end) return 'after';
  return 'during';
}

export function weekNumber(player: Player, iso: string): number {
  return differenceInCalendarWeeks(fromISO(iso), fromISO(player.program.start), { weekStartsOn: 1 }) + 1;
}

export function dayNumber(player: Player, iso: string): number {
  return daysBetween(player.program.start, iso) + 1;
}

export function totalDays(player: Player): number {
  return daysBetween(player.program.start, player.program.end) + 1;
}

export function totalWeeks(player: Player): number {
  return Math.ceil(totalDays(player) / 7);
}

export function getWeek(player: Player, week: number): ScheduleDay[] {
  return player.schedule.filter((d) => d.week === week).sort((a, b) => a.date.localeCompare(b.date));
}

export function isTBD(day: ScheduleDay): boolean {
  return day.note === 'tbd';
}

/** True when the day has an actual throwing prescription. */
export function isThrowDay(day: ScheduleDay): boolean {
  const t: ThrowType = day.throw.type;
  return t !== 'off' && t !== 'none';
}

export function nextThrow(player: Player, iso: string): ScheduleDay | null {
  return (
    [...player.schedule]
      .sort((a, b) => a.date.localeCompare(b.date))
      .find((d) => d.date > iso && isThrowDay(d)) ?? null
  );
}

export function upcoming(player: Player, iso: string, n: number): ScheduleDay[] {
  return [...player.schedule].sort((a, b) => a.date.localeCompare(b.date)).filter((d) => d.date > iso).slice(0, n);
}

export function getBullpen(player: Player, id?: number): BullpenPlan | undefined {
  return id == null ? undefined : player.bullpens.find((b) => b.id === id);
}

/** Next milestone: the next planned bullpen or intrasquad after iso. */
export function nextMilestone(player: Player, iso: string): ScheduleDay | null {
  return (
    [...player.schedule]
      .sort((a, b) => a.date.localeCompare(b.date))
      .find((d) => d.date > iso && (d.throw.bullpenId != null || d.throw.type === 'event')) ?? null
  );
}

/** Dates on which a given add-on is scheduled (computed, never hard-coded). */
export function datesFor(
  player: Player,
  key: 'armCare' | 'drillSet' | 'medBall',
  id: string | number,
): string[] {
  return player.schedule
    .filter((d) => d[key] != null && String(d[key]) === String(id))
    .map((d) => d.date)
    .sort();
}

export const THROW_TYPE_LABEL: Record<ThrowType, string> = {
  bullpen: 'Bullpen / Short Box',
  longToss: 'Long Toss',
  other: 'Other Throwing',
  none: 'No Throwing',
  off: 'Off',
  event: 'Intrasquad',
};
