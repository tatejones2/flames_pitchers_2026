import type { StatTileData } from '../../types/player';
import { CountUp } from '../ui/CountUp';
import s from './Report.module.css';

export function StatTile({ stat }: { stat: StatTileData }) {
  const top = stat.rank != null && stat.of != null && stat.rank <= 3;
  return (
    <div className={s.tile}>
      <p className={`hero-num ${s.tileVal}`}>
        <CountUp value={stat.value} />
      </p>
      <p className={s.tileLabel}>{stat.label}</p>
      {stat.rank != null && (
        <p className={`num ${s.rank} ${top ? s.rankTop : ''}`}>
          Staff rank <b>#{stat.rank}</b> of {stat.of}
        </p>
      )}
    </div>
  );
}
