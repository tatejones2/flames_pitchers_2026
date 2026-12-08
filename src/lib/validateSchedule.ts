import type { Player } from '../types/player';
import { rangeISO } from './dates';
import { getLibrary } from './routines';
import { weekNumber } from './schedule';

/** Dev-only sanity checks. Returns a list of warnings (also logged). */
export function validateSchedule(player: Player): string[] {
  const warnings: string[] = [];
  const lib = getLibrary(player);
  const window = rangeISO(player.program.start, player.program.end);
  const counts = new Map<string, number>();
  for (const d of player.schedule) counts.set(d.date, (counts.get(d.date) ?? 0) + 1);

  for (const iso of window) {
    const c = counts.get(iso) ?? 0;
    if (c === 0) warnings.push(`Missing day ${iso}`);
    if (c > 1) warnings.push(`Duplicate day ${iso} (${c}×)`);
  }
  for (const d of player.schedule) {
    if (!window.includes(d.date)) warnings.push(`Day ${d.date} is outside the program window`);
    if (d.week !== weekNumber(player, d.date)) warnings.push(`Day ${d.date} has week ${d.week}, expected ${weekNumber(player, d.date)}`);
    if (d.armCare && !lib.armCare[d.armCare]) warnings.push(`Day ${d.date}: unknown armCare "${d.armCare}"`);
    if (d.drillSet && !lib.drills[String(d.drillSet)]) warnings.push(`Day ${d.date}: unknown drillSet ${d.drillSet}`);
    if (d.medBall && !lib.medBall[String(d.medBall)]) warnings.push(`Day ${d.date}: unknown medBall ${d.medBall}`);
    if (d.throw.bullpenId != null && !player.bullpens.some((b) => b.id === d.throw.bullpenId))
      warnings.push(`Day ${d.date}: bullpenId ${d.throw.bullpenId} has no plan`);
  }
  for (const b of player.bullpens) {
    if (!player.schedule.some((d) => d.throw.bullpenId === b.id)) warnings.push(`Bullpen #${b.id} is not on the schedule`);
    if (!player.schedule.some((d) => d.date === b.date && d.throw.bullpenId === b.id))
      warnings.push(`Bullpen #${b.id} date ${b.date} does not match the schedule`);
  }

  const tag = `[schedule] ${player.name}`;
  if (warnings.length) {
    console.groupCollapsed(`${tag}: ${warnings.length} warning(s)`);
    warnings.forEach((w) => console.warn(w));
    console.groupEnd();
  } else {
    console.info(`${tag}: OK (${player.schedule.length} days)`);
  }
  return warnings;
}
