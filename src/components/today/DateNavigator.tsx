import { fmt, isValidISO } from '../../lib/dates';
import s from './DateNavigator.module.css';

interface Props {
  date: string;
  today: string;
  meta?: string;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onJump: (iso: string) => void;
}

export function DateNavigator({ date, today, meta, onPrev, onNext, onToday, onJump }: Props) {
  const isToday = date === today;
  return (
    <div className={s.root}>
      <div className={s.row}>
        <button type="button" className={s.arrow} onClick={onPrev} aria-label="Previous day" title="Previous day (←)">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
            <path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        <label className={s.dateWrap} title="Jump to a date">
          <span className={s.date} aria-live="polite">
            <span className={s.dow}>{fmt(date, 'EEE')}</span>
            <span className={s.dot}>·</span>
            {fmt(date, 'MMM d').toUpperCase()}
            <span className={s.year}>, {fmt(date, 'yyyy')}</span>
          </span>
          <input
            className={s.input}
            type="date"
            value={date}
            onChange={(e) => isValidISO(e.target.value) && onJump(e.target.value)}
            aria-label="Jump to date"
          />
        </label>
        <button type="button" className={s.arrow} onClick={onNext} aria-label="Next day" title="Next day (→)">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
            <path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        <button
          type="button"
          className={`${s.today} ${isToday ? s.todayOn : s.todayAway}`}
          onClick={onToday}
          disabled={isToday}
          title="Jump to today (T)"
        >
          {isToday ? 'Today' : '← Today'}
        </button>
      </div>
      {meta && <p className={`label ${s.meta}`}>{meta}</p>}
    </div>
  );
}
