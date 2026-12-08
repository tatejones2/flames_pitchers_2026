import type { SnapshotStat } from '../../types/player';
import { CountUp } from '../ui/CountUp';
import s from './Report.module.css';

/** My number vs staff standard vs NCAA average. */
export function StatTable({ rows }: { rows: SnapshotStat[] }) {
  return (
    <div className={s.snapshot}>
      {rows.map((r) => (
        <div key={r.stat} className={s.snapRow}>
          <p className={s.snapStat}>{r.stat}</p>
          <p className={`hero-num ${s.snapVal}`}>
            <CountUp value={r.value} />
          </p>
          {r.delta && (
            <p className={`${s.snapDelta} ${r.good === true ? s.good : r.good === false ? s.bad : ''}`}>{r.delta}</p>
          )}
          <dl className={s.snapCmp}>
            <div>
              <dt>Staff std</dt>
              <dd className="num">{r.staff ?? '–'}</dd>
            </div>
            <div>
              <dt>NCAA avg</dt>
              <dd className="num">{r.ncaa ?? '–'}</dd>
            </div>
          </dl>
        </div>
      ))}
    </div>
  );
}
