import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { fmt } from '../../lib/dates';
import { dash } from '../../lib/format';
import { getBullpen, isTBD } from '../../lib/schedule';
import { THROW_COLORS } from '../../lib/theme';
import type { Player, ScheduleDay } from '../../types/player';
import { Tag } from '../ui/Tag';
import s from './Calendar.module.css';

interface Props {
  player: Player;
  day: ScheduleDay;
  today: string;
  index: number; // diagonal wave order
  dimmed: boolean;
  complete: boolean;
}

export function CalendarCell({ player, day, today, index, dimmed, complete }: Props) {
  const reduce = useReducedMotion();
  const tbd = isTBD(day);
  const t = day.throw;
  const c = THROW_COLORS[tbd ? 'off' : t.type];
  const isToday = day.date === today;
  const past = day.date < today;
  const plan = getBullpen(player, t.bullpenId);
  const isOff = t.type === 'off';

  return (
    <motion.li
      className={`${s.cell} ${isToday ? s.today : ''}`}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: dimmed ? (past ? 0.1 : 0.14) : past ? 0.55 : 1, y: 0 }}
      transition={{ duration: 0.3, delay: reduce ? 0 : index * 0.018, ease: [0.2, 0.8, 0.2, 1], opacity: { duration: 0.3, delay: reduce ? 0 : index * 0.018 } }}
    >
      <Link to={`/${player.id}/today?date=${day.date}`} className={s.link} aria-label={`${fmt(day.date, 'EEEE MMMM d')}: ${tbd ? 'No plan posted' : t.name}`}>
        {isToday && (
          <motion.span
            className={s.todayBar}
            initial={reduce ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.4, delay: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          />
        )}
        <div className={s.dateRow}>
          <span className={s.dow}>{fmt(day.date, 'EEE')}</span>
          <span className={`num ${s.dnum}`}>{fmt(day.date, 'd')}</span>
          <span className={s.mon}>{fmt(day.date, 'MMM')}</span>
          {isToday && <span className={s.todayLabel}>Today</span>}
          {complete && (
            <span className={s.check} aria-label="Completed" title="Completed">
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden>
                <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            </span>
          )}
        </div>
        <div className={s.body}>
          <p
            className={`${s.throw} ${isOff ? s.throwOff : ''}`}
            style={{ background: c.bg, color: c.fg }}
          >
            {tbd ? 'No plan posted' : t.name}
          </p>
          {day.note && !tbd && <p className={s.note}>{day.note}</p>}
          {(t.dist || t.int || t.amt) && (
            <dl className={s.rx}>
              {t.dist && (
                <div>
                  <dt>Dist</dt>
                  <dd>{dash(t.dist)}</dd>
                </div>
              )}
              {t.int && (
                <div>
                  <dt>Int</dt>
                  <dd>{dash(t.int)}</dd>
                </div>
              )}
              {(plan || t.amt) && (
                <div>
                  <dt>Amt</dt>
                  <dd>{dash(t.amt ?? `${plan?.count} pitches`)}</dd>
                </div>
              )}
            </dl>
          )}
          {(day.armCare || day.drillSet || day.medBall) && (
            <div className={s.tags}>
              {day.armCare && <Tag kind="armCare">Arm Care</Tag>}
              {day.drillSet && <Tag kind="drill">Drill Set {day.drillSet}</Tag>}
              {day.medBall && <Tag kind="medBall">Med Ball {day.medBall}</Tag>}
            </div>
          )}
        </div>
      </Link>
    </motion.li>
  );
}
