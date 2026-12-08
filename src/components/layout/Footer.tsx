import type { Player } from '../../types/player';
import { fmt } from '../../lib/dates';
import s from './Footer.module.css';

export function Footer({ player }: { player: Player }) {
  return (
    <footer className={`container ${s.footer}`}>
      <div className={`band ${s.inner}`}>
        <span className="label">
          {player.program.title} · {fmt(player.program.start, 'MMM d, yyyy')} – {fmt(player.program.end, 'MMM d, yyyy')}
        </span>
        <span className="label">Liberty Baseball · Individual Pitcher Report · {player.season}</span>
      </div>
    </footer>
  );
}
