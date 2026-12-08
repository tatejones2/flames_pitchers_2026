import { useLocation, useNavigate } from 'react-router-dom';
import { PLAYERS } from '../../data/players';
import { LAST_PLAYER_KEY, storage } from '../../lib/storage';
import type { Player } from '../../types/player';
import s from './PlayerSelector.module.css';

const label = (p: Player) => `#${p.number} ${p.name.toUpperCase()} — ${p.position}`;

/** Square dropdown. Switching keeps the current page + query; only :playerId changes. */
export function PlayerSelector({ current }: { current: Player }) {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  function onChange(id: string) {
    storage.set(LAST_PLAYER_KEY, id);
    const rest = pathname.split('/').slice(2).join('/') || 'today';
    navigate(`/${id}/${rest}${search}`);
  }

  return (
    <label className={s.root}>
      <span className="sr-only">Player</span>
      <span className={s.display} aria-hidden>
        <span className={s.num}>#{current.number}</span>
        <span className={s.name}>{current.name}</span>
        <span className={s.short}>{current.name.split(' ').slice(-1)[0]}</span>
        <span className={s.pos}>— {current.position}</span>
      </span>
      <svg className={s.chev} viewBox="0 0 12 12" width="12" height="12" aria-hidden>
        <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <select className={s.select} value={current.id} onChange={(e) => onChange(e.target.value)}>
        {PLAYERS.map((p) => (
          <option key={p.id} value={p.id}>
            {label(p)}
          </option>
        ))}
      </select>
    </label>
  );
}
