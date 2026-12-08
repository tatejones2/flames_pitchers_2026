import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { daysBetween, fmt } from '../../lib/dates';
import { dayNumber, nextMilestone, programStatus, totalDays, totalWeeks } from '../../lib/schedule';
import type { Player } from '../../types/player';
import s from './ProgramProgress.module.css';

export function ProgramProgress({ player, date }: { player: Player; date: string }) {
  const reduce = useReducedMotion();
  const total = totalDays(player);
  const weeks = totalWeeks(player);
  const status = programStatus(player, date);
  const n = status === 'before' ? 0 : status === 'after' ? total : dayNumber(player, date);
  const pct = (n / total) * 100;
  const ms = nextMilestone(player, date);
  const away = ms ? daysBetween(date, ms.date) : 0;

  return (
    <div className={s.root}>
      <div className={s.track} role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={n} aria-label="Program progress">
        <motion.div
          className={s.fill}
          initial={reduce ? false : { width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        />
        {Array.from({ length: weeks + 1 }, (_, i) => (
          <span key={i} className={s.tick} style={{ left: `${(i * 7 * 100) / total}%` }} />
        ))}
      </div>
      <ol className={s.weeks}>
        {Array.from({ length: weeks }, (_, i) => (
          <li key={i} className={n > i * 7 && n <= (i + 1) * 7 ? s.cur : undefined}>
            W{i + 1}
          </li>
        ))}
      </ol>
      <div className={s.meta}>
        <p className={`num ${s.pct}`}>
          {Math.round(pct)}
          <span>%</span>
        </p>
        {ms && (
          <Link to={`?date=${ms.date}`} className={s.ms}>
            <span className="label">Next milestone</span>
            <span className={s.msText}>
              {ms.throw.name} — {fmt(ms.date, 'EEE MMM d')} ·{' '}
              <b className="num">
                {away} {away === 1 ? 'day' : 'days'}
              </b>
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}
