import { Link, NavLink } from 'react-router-dom';
import type { Player } from '../../types/player';
import s from './Header.module.css';
import { NAV_ITEMS } from './nav';
import { PlayerSelector } from './PlayerSelector';

export function Header({ player }: { player: Player }) {
  return (
    <header className={s.header}>
      <div className={`container ${s.bar}`}>
        <Link to={`/${player.id}/today`} className={s.brand} aria-label="Offseason 26–27, go to today">
          <span className={s.word}>
            OFFSEASON<span className={s.slash}>/</span>26–27
          </span>
          <span className={`label ${s.org}`}>Liberty Baseball</span>
        </Link>
        <PlayerSelector current={player} />
      </div>
      <nav className={`container ${s.nav}`} aria-label="Sections">
        <ul>
          {NAV_ITEMS.map((n) => (
            <li key={n.to}>
              <NavLink to={`/${player.id}/${n.to}`} className={({ isActive }) => (isActive ? s.active : undefined)}>
                {n.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
