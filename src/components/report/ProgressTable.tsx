import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import type { ProgressMetric, ProgressRow } from '../../types/player';
import s from './ProgressTable.module.css';

const fmtN = (n: number) => (Math.abs(n) % 1 === 0 ? String(n) : n.toFixed(Math.abs(n) < 10 ? 2 : 1).replace(/0$/, '')).replace('-', '−');

/** Baseline → target glyph. The bar always fills toward "better", so lower-is-better metrics still point forward. */
function MetricBar({ m }: { m: ProgressMetric }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const delta = m.target - m.baseline;
  const pct = m.baseline !== 0 ? Math.round((delta / Math.abs(m.baseline)) * 100) : null;
  const unit = m.unit ? (m.unit === '%' ? ' pts' : ` ${m.unit}`) : '';
  return (
    <div className={s.metric} ref={ref}>
      <div className={s.mHead}>
        <span className={s.mLabel}>{m.label}</span>
        <span className={`num ${s.mDelta}`}>
          {delta > 0 ? '+' : '−'}
          {fmtN(Math.abs(Number(delta.toFixed(2))))}
          {unit}
          {pct != null && Math.abs(pct) < 1000 && <span> ({delta > 0 ? '+' : '−'}{Math.abs(pct)}%)</span>}
        </span>
      </div>
      <div className={s.track}>
        <span className={s.base} />
        <motion.span
          className={s.seg}
          initial={reduce ? false : { scaleX: 0 }}
          animate={inView || reduce ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        />
        <span className={s.target} />
      </div>
      <div className={`num ${s.ends}`}>
        <span>{fmtN(m.baseline)}{m.unit && m.unit !== '%' ? ` ${m.unit}` : m.unit}</span>
        {m.lowerIsBetter && <span className={s.lower}>↓ lower is better</span>}
        <span className={s.tgt}>{fmtN(m.target)}{m.unit && m.unit !== '%' ? ` ${m.unit}` : m.unit}</span>
      </div>
    </div>
  );
}

export function ProgressTable({ rows }: { rows: ProgressRow[] }) {
  return (
    <div className={s.table} role="table" aria-label="Progress dashboard">
      <div className={s.headRow} role="row">
        <span role="columnheader">Objective</span>
        <span role="columnheader">Baseline</span>
        <span role="columnheader">Target</span>
        <span role="columnheader">How we measure</span>
      </div>
      {rows.map((r) => (
        <div key={r.objective} className={s.row} role="row">
          <p className={s.obj} role="cell">{r.objective}</p>
          <div role="cell" className={s.cell}>
            <span className={s.mobLabel}>Baseline</span>
            {r.baseline}
          </div>
          <div role="cell" className={`${s.cell} ${s.targetText}`}>
            <span className={s.mobLabel}>Target</span>
            {r.target}
          </div>
          <div role="cell" className={s.cell}>
            <span className={s.mobLabel}>Measure</span>
            <span className={s.measure}>{r.measure}</span>
          </div>
          {r.metrics && r.metrics.length > 0 && (
            <div className={s.metrics}>
              {r.metrics.map((m) => (
                <MetricBar key={m.label} m={m} />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
