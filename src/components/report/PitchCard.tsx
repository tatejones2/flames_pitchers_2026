import { usePlayer } from '../../context/PlayerContext';
import { pitchColors } from '../../lib/theme';
import type { ArsenalPitch } from '../../types/player';
import { CountUp } from '../ui/CountUp';
import s from './Report.module.css';

const signed = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}″`;

export function PitchCard({ pitch }: { pitch: ArsenalPitch }) {
  const PITCH_COLORS = pitchColors(usePlayer());
  return (
    <article className={s.pitch} style={{ borderTopColor: PITCH_COLORS[pitch.code] }}>
      <div className={s.pitchHead}>
        <p className={s.pitchCode}>{pitch.code}</p>
        <p className={s.pitchName}>{pitch.name}</p>
      </div>
      <p className={`hero-num ${s.pitchVelo}`}>
        <CountUp value={pitch.velo.toFixed(1)} />
        <span className={s.velUnit}>mph</span>
      </p>
      <dl className={s.pitchStats}>
        <div><dt>Usage</dt><dd className="num">{pitch.usage} · {pitch.count}</dd></div>
        <div><dt>IVB</dt><dd className="num">{signed(pitch.ivb)}</dd></div>
        <div><dt>HB</dt><dd className="num">{signed(pitch.hb)}</dd></div>
        <div><dt>Strike %</dt><dd className="num">{pitch.strikePct}</dd></div>
        <div><dt>Whiff %</dt><dd className="num">{pitch.whiffPct}</dd></div>
      </dl>
    </article>
  );
}
