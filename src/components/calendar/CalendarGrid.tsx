import { fmt } from '../../lib/dates';
import { isDayComplete } from '../../lib/done';
import { getWeek } from '../../lib/schedule';
import type { Player, ScheduleDay } from '../../types/player';
import s from './Calendar.module.css';
import { CalendarCell } from './CalendarCell';

const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

interface Props {
  player: Player;
  weeks: number[];
  today: string;
  match: (d: ScheduleDay) => boolean;
  doneVersion: number;
}

export function CalendarGrid({ player, weeks, today, match }: Props) {
  return (
    <div className={s.grid}>
      <div className={s.head} aria-hidden>
        <span />
        {DOW.map((d) => (
          <span key={d} className="label">
            {d}
          </span>
        ))}
      </div>
      {weeks.map((w, row) => {
        const days = getWeek(player, w);
        if (!days.length) return null;
        const hasToday = days.some((d) => d.date === today);
        return (
          <div key={w} className={`${s.week} ${hasToday ? s.weekNow : ''}`}>
            <div className={s.weekLabel}>
              <span className="label">Week</span>
              <span className={`num ${s.weekNum}`}>{w}</span>
              <span className={s.weekRange}>
                {fmt(days[0].date, 'MMM d')} – {fmt(days[days.length - 1].date, 'MMM d')}
              </span>
            </div>
            <ol className={s.days}>
              {days.map((d, col) => (
                <CalendarCell
                  key={d.date}
                  player={player}
                  day={d}
                  today={today}
                  index={row + col}
                  dimmed={!match(d)}
                  complete={isDayComplete(player, d)}
                />
              ))}
            </ol>
          </div>
        );
      })}
    </div>
  );
}
