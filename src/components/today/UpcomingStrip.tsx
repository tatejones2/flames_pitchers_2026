import { Link } from 'react-router-dom';
import { fmt } from '../../lib/dates';
import { isTBD } from '../../lib/schedule';
import { THROW_COLORS } from '../../lib/theme';
import type { ScheduleDay } from '../../types/player';
import s from './UpcomingStrip.module.css';

export function UpcomingStrip({ days }: { days: ScheduleDay[] }) {
  if (!days.length) return null;
  return (
    <ol className={s.strip}>
      {days.map((d) => {
        const tbd = isTBD(d);
        const c = THROW_COLORS[tbd ? 'off' : d.throw.type];
        return (
          <li key={d.date}>
            <Link to={`?date=${d.date}`} className={s.cell}>
              <span className="label">{fmt(d.date, 'EEE')}</span>
              <span className={`num ${s.date}`}>{fmt(d.date, 'MMM d')}</span>
              <span className={s.sq} style={{ background: c.bg, outline: d.throw.type === 'off' ? '1px solid var(--c-grey-300)' : undefined }} />
              <span className={s.name}>{tbd ? 'TBD' : d.throw.name}</span>
              {d.note && !tbd && <span className={s.note}>{d.note}</span>}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
