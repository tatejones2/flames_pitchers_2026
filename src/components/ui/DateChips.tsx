import { Link } from 'react-router-dom';
import { fmt, todayISO } from '../../lib/dates';
import s from './DateChips.module.css';

/** Square date pills linking to the Today view for each date. */
export function DateChips({ playerId, dates }: { playerId: string; dates: string[] }) {
  const today = todayISO();
  if (!dates.length) return <p className={s.none}>Not on the calendar</p>;
  return (
    <div className={s.wrap}>
      <span className="label">
        On the calendar · <span className="num">{dates.length}×</span>
      </span>
      <ul className={s.list}>
        {dates.map((d) => (
          <li key={d}>
            <Link
              to={`/${playerId}/today?date=${d}`}
              className={`${s.chip} ${d === today ? s.today : d < today ? s.past : ''}`}
              title={fmt(d, 'EEEE, MMMM d, yyyy')}
            >
              {fmt(d, 'MMM d')}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
