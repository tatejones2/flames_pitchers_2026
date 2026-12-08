import { useState } from 'react';
import { CalendarGrid } from '../components/calendar/CalendarGrid';
import { Legend } from '../components/calendar/Legend';
import { Page, Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePlayer } from '../context/PlayerContext';
import { THROWING_FOOTNOTE } from '../data/shared/teamGoals';
import { fmt, todayISO } from '../lib/dates';
import { useDoneVersion } from '../lib/done';
import { getWeek, totalWeeks } from '../lib/schedule';
import type { ScheduleDay } from '../types/player';
import s from './CalendarPage.module.css';

const FILTERS: { id: string; label: string; test: (d: ScheduleDay) => boolean }[] = [
  { id: 'bullpen', label: 'Bullpens', test: (d) => d.throw.type === 'bullpen' },
  { id: 'longToss', label: 'Long Toss', test: (d) => d.throw.type === 'longToss' },
  { id: 'armCare', label: 'Arm Care days', test: (d) => !!d.armCare },
  { id: 'drill', label: 'Drill days', test: (d) => !!d.drillSet },
  { id: 'medBall', label: 'Med Ball days', test: (d) => !!d.medBall },
];

export default function CalendarPage() {
  const player = usePlayer();
  const today = todayISO();
  const doneVersion = useDoneVersion();
  const [filter, setFilter] = useState<string | null>(null);
  const active = FILTERS.find((f) => f.id === filter);
  const match = (d: ScheduleDay) => (active ? active.test(d) : true);
  const count = active ? player.schedule.filter(active.test).length : null;

  const nWeeks = totalWeeks(player);
  const blocks: number[][] = [];
  for (let w = 1; w <= nWeeks; w += 4) blocks.push(Array.from({ length: Math.min(4, nWeeks - w + 1) }, (_, i) => w + i));

  return (
    <Page>
      <Reveal className={`band ${s.intro}`}>
        <p className="label">{player.program.title}</p>
        <h1 className={`hero-num ${s.title}`}>Calendar</h1>
        <p className={s.sub}>
          {nWeeks} weeks · {fmt(player.program.start, 'MMM d, yyyy')} – {fmt(player.program.end, 'MMM d, yyyy')}
        </p>
      </Reveal>

      <Reveal className={s.filters}>
        <span className="label">Show only</span>
        <div className={s.chips} role="group" aria-label="Filter calendar">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              className={`${s.chip} ${filter === f.id ? s.chipOn : ''}`}
              onClick={() => setFilter(filter === f.id ? null : f.id)}
            >
              {f.label}
            </button>
          ))}
          {filter && (
            <button type="button" className={s.clear} onClick={() => setFilter(null)}>
              Clear × <span className="num">({count})</span>
            </button>
          )}
        </div>
      </Reveal>

      {blocks.map((weeks, i) => {
        const first = getWeek(player, weeks[0])[0];
        const lastWeek = getWeek(player, weeks[weeks.length - 1]);
        const last = lastWeek[lastWeek.length - 1];
        return (
          <Reveal key={i} as="section" className={s.block}>
            <SectionHeader
              num={String(i + 1).padStart(2, '0')}
              kicker={`Weeks ${weeks[0]}–${weeks[weeks.length - 1]}`}
              title={`Weeks ${weeks[0]}–${weeks[weeks.length - 1]}`}
              aside={first && last ? `${fmt(first.date, 'MMM d')} – ${fmt(last.date, 'MMM d')}` : undefined}
            />
            <CalendarGrid player={player} weeks={weeks} today={today} match={match} doneVersion={doneVersion} />
          </Reveal>
        );
      })}

      <Reveal className={s.block}>
        <Legend />
        <p className={`footnote ${s.foot}`}>{THROWING_FOOTNOTE}</p>
      </Reveal>
    </Page>
  );
}
