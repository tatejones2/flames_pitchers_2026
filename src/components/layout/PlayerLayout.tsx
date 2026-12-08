import { useEffect } from 'react';
import { Link, Outlet, useParams } from 'react-router-dom';
import { PlayerContext } from '../../context/PlayerContext';
import { findPlayer, PLAYERS } from '../../data/players';
import { LAST_PLAYER_KEY, storage } from '../../lib/storage';
import { Footer } from './Footer';
import { Header } from './Header';
import { MobileTabBar } from './MobileTabBar';

export function PlayerLayout() {
  const { playerId } = useParams();
  const player = findPlayer(playerId);

  useEffect(() => {
    if (player) storage.set(LAST_PLAYER_KEY, player.id);
  }, [player]);

  useEffect(() => {
    if (player) document.title = `${player.name} · Offseason 26–27`;
  }, [player]);

  if (!player) {
    return (
      <main className="container" style={{ paddingTop: 'var(--s-8)' }}>
        <p className="label">404 / Player</p>
        <h1 className="hero-num" style={{ fontSize: 'var(--fs-3xl)', margin: 'var(--s-3) 0 var(--s-5)' }}>
          Player not found
        </h1>
        <p style={{ marginBottom: 'var(--s-3)' }}>
          There is no player with the id <strong>“{playerId}”</strong>. Pick one:
        </p>
        <ul>
          {PLAYERS.map((p) => (
            <li key={p.id} style={{ borderTop: 'var(--rule)', padding: 'var(--s-3) 0' }}>
              <Link to={`/${p.id}/today`} style={{ fontWeight: 700, fontSize: 'var(--fs-lg)' }}>
                #{p.number} {p.name} — {p.position} →
              </Link>
            </li>
          ))}
        </ul>
      </main>
    );
  }

  return (
    <PlayerContext.Provider value={player}>
      <button
        type="button"
        className="sr-only skip"
        onClick={() => {
          const m = document.getElementById('main');
          m?.setAttribute('tabindex', '-1');
          m?.focus();
        }}
      >
        Skip to content
      </button>
      <Header player={player} />
      <Outlet />
      <Footer player={player} />
      <MobileTabBar player={player} />
    </PlayerContext.Provider>
  );
}
