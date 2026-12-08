import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import type { Player } from '../../types/player';
import s from './MobileTabBar.module.css';
import { MORE_ITEMS, ROUTINE_ITEMS } from './nav';

type Sheet = 'routines' | 'more' | null;

/** Bottom tab bar for phones: Today · Calendar · Routines (sheet) · More (sheet). */
export function MobileTabBar({ player }: { player: Player }) {
  const [sheet, setSheet] = useState<Sheet>(null);
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  useEffect(() => setSheet(null), [pathname]);

  const seg = pathname.split('/')[2] ?? '';
  const inRoutines = ROUTINE_ITEMS.some((i) => i.to === seg);
  const inMore = MORE_ITEMS.some((i) => i.to === seg);
  const items = sheet === 'routines' ? ROUTINE_ITEMS : MORE_ITEMS;

  return (
    <>
      <AnimatePresence>
        {sheet && (
          <>
            <motion.div
              className={s.scrim}
              onClick={() => setSheet(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className={s.sheet}
              role="dialog"
              aria-label={sheet === 'routines' ? 'Routines' : 'More'}
              initial={{ y: reduce ? 0 : 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: reduce ? 0 : 24, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <p className="label">{sheet === 'routines' ? 'Routines' : 'More'}</p>
              <ul>
                {items.map((n, i) => (
                  <li key={n.to}>
                    <NavLink to={`/${player.id}/${n.to}`} className={({ isActive }) => (isActive ? s.on : undefined)}>
                      <span className={s.idx}>{String(i + 1).padStart(2, '0')}</span>
                      {n.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <nav className={s.bar} aria-label="Primary">
        <NavLink to={`/${player.id}/today`} className={({ isActive }) => `${s.tab} ${isActive && !sheet ? s.active : ''}`}>
          <Icon kind="today" />
          Today
        </NavLink>
        <NavLink to={`/${player.id}/calendar`} className={({ isActive }) => `${s.tab} ${isActive && !sheet ? s.active : ''}`}>
          <Icon kind="calendar" />
          Calendar
        </NavLink>
        <button
          type="button"
          className={`${s.tab} ${sheet === 'routines' || (inRoutines && !sheet) ? s.active : ''}`}
          aria-expanded={sheet === 'routines'}
          onClick={() => setSheet(sheet === 'routines' ? null : 'routines')}
        >
          <Icon kind="routines" />
          Routines
        </button>
        <button
          type="button"
          className={`${s.tab} ${sheet === 'more' || (inMore && !sheet) ? s.active : ''}`}
          aria-expanded={sheet === 'more'}
          onClick={() => setSheet(sheet === 'more' ? null : 'more')}
        >
          <Icon kind="more" />
          More
        </button>
      </nav>
    </>
  );
}

function Icon({ kind }: { kind: 'today' | 'calendar' | 'routines' | 'more' }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6 } as const;
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
      {kind === 'today' && (
        <>
          <rect x="4" y="4" width="16" height="16" {...p} />
          <rect x="9" y="9" width="6" height="6" fill="currentColor" />
        </>
      )}
      {kind === 'calendar' && (
        <>
          <rect x="4" y="5" width="16" height="15" {...p} />
          <path d="M4 10h16M9 5v15M15 5v15" {...p} />
        </>
      )}
      {kind === 'routines' && <path d="M4 6h16M4 12h16M4 18h10" {...p} />}
      {kind === 'more' && (
        <>
          <rect x="4" y="11" width="3" height="3" fill="currentColor" />
          <rect x="10.5" y="11" width="3" height="3" fill="currentColor" />
          <rect x="17" y="11" width="3" height="3" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
