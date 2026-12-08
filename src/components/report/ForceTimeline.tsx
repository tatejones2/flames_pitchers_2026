import type { ForcePhase } from '../../types/player';
import s from './Report.module.css';

export function ForceTimeline({ phases }: { phases: ForcePhase[] }) {
  return (
    <ol className={s.timeline}>
      {phases.map((p, i) => (
        <li key={p.num} className={s.phase}>
          <div className={s.phaseHead}>
            <span className={`num ${s.phaseNum}`}>{p.num}</span>
            <span className={s.phaseTitle}>{p.title}</span>
            {i < phases.length - 1 && <span className={s.arrow} aria-hidden>→</span>}
          </div>
          {p.headline.map((h) => (
            <div key={h.label} className={s.phaseFig}>
              <span className="label">{h.label}</span>
              <p className={`hero-num ${s.phaseVal}`}>{h.value}</p>
              {h.sub && <p className={s.phaseSub}>{h.sub}</p>}
            </div>
          ))}
          {p.detail.map((d) => (
            <p key={d} className={s.phaseDetail}>{d}</p>
          ))}
          {p.definitions.map((d) => (
            <p key={d} className={s.phaseDef}>{d}</p>
          ))}
        </li>
      ))}
    </ol>
  );
}
