import { motion, useReducedMotion } from 'framer-motion';
import { fmt } from '../../lib/dates';
import { usePlayer } from '../../context/PlayerContext';
import { pitchColors } from '../../lib/theme';
import type { BullpenPlan } from '../../types/player';
import s from './BullpenCard.module.css';

interface Props {
  plan: BullpenPlan;
  highlight?: boolean;
  status?: 'past' | 'next' | 'future';
  compact?: boolean; // inline on Today: no big header
}

export function PitchMixBar({ plan }: { plan: BullpenPlan }) {
  const reduce = useReducedMotion();
  const PITCH_COLORS = pitchColors(usePlayer());
  const numeric = plan.mix.filter((m): m is { pitch: string; count: number } => typeof m.count === 'number');
  if (numeric.length !== plan.mix.length) {
    return (
      <div className={s.choice}>
        <span className={s.choiceText}>Pitcher’s choice</span>
        <span className="label">{plan.mix.map((m) => m.pitch).join(' · ')}</span>
      </div>
    );
  }
  const total = numeric.reduce((a, b) => a + b.count, 0) || 1;
  return (
    <div>
      <div className={s.bar} role="img" aria-label={numeric.map((m) => `${m.pitch} ${m.count}`).join(', ')}>
        {numeric.map((m, i) => (
          <motion.span
            key={m.pitch}
            className={s.seg}
            style={{ background: PITCH_COLORS[m.pitch] ?? 'var(--c-grey-600)', flexBasis: `${(m.count / total) * 100}%` }}
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.4, delay: i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
          />
        ))}
      </div>
      <dl className={s.mixLegend}>
        {numeric.map((m) => (
          <div key={m.pitch}>
            <dt>
              <i style={{ background: PITCH_COLORS[m.pitch] }} />
              {m.pitch}
            </dt>
            <dd className="num">{m.count}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function BullpenCard({ plan, highlight, status, compact }: Props) {
  return (
    <article className={`${s.card} ${highlight ? s.highlight : ''} ${status === 'past' ? s.past : ''} ${compact ? s.compact : ''}`}>
      {!compact && (
        <header className={s.head}>
          <span className="label">
            Bullpen {String(plan.id).padStart(2, '0')}
            {status === 'next' && <span className={s.nextTag}>Next up</span>}
            {status === 'past' && <span className={s.pastTag}>Done</span>}
          </span>
          <h3 className={s.title}>Bullpen #{plan.id}</h3>
          <p className={s.date}>{fmt(plan.date, 'EEE · MMM d, yyyy')}</p>
        </header>
      )}
      <div className={s.figures}>
        <div>
          <span className="label">Pitches</span>
          <p className={`hero-num ${s.count}`}>
            {plan.count}
          </p>
          {plan.sets && <p className={s.sub}>{plan.sets} sets</p>}
        </div>
        <div>
          <span className="label">Intensity</span>
          <p className={`hero-num ${s.int}`}>{plan.intensity.replace(/(\d)-(\d)/g, '$1–$2')}</p>
        </div>
        <div>
          <span className="label">Windup / Stretch</span>
          <p className={`hero-num ${s.int}`}>
            {plan.windup}
            <span className={s.slash}>/</span>
            {plan.stretch}
          </p>
        </div>
      </div>
      <div className={s.mix}>
        <span className="label">Pitch mix</span>
        <PitchMixBar plan={plan} />
      </div>
      <div className={s.emph}>
        <div>
          <span className="label">Command emphasis</span>
          <ul>
            {plan.command.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <span className="label">Intensity emphasis</span>
          <ul>
            {plan.intensityNotes.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
