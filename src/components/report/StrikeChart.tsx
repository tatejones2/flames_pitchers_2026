import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import type { StrikeByOuting } from '../../types/player';
import s from './Report.module.css';

/** Strike % by outing: thin bars, dashed staff-standard line. Hand-rolled SVG. */
export function StrikeChart({ points, standard }: { points: StrikeByOuting[]; standard: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const W = 720;
  const H = 280;
  const pad = { t: 28, r: 8, b: 36, l: 8 };
  const min = 40;
  const max = 90;
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const y = (v: number) => pad.t + ih - ((v - min) / (max - min)) * ih;
  const step = iw / points.length;
  const bw = Math.min(28, step * 0.42);

  return (
    <figure className={s.chart}>
      <svg ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Strike percentage by outing. ${points.map((p) => `${p.date} ${p.pct}%`).join(', ')}. Staff standard ${standard}%.`}>
        <line x1={pad.l} x2={W - pad.r} y1={pad.t + ih} y2={pad.t + ih} stroke="var(--c-ink)" strokeWidth="1" />
        {points.map((p, i) => {
          const cx = pad.l + step * i + step / 2;
          const above = p.pct >= standard;
          const top = y(p.pct);
          return (
            <g key={p.date}>
              <motion.rect
                x={cx - bw / 2}
                width={bw}
                y={top}
                height={pad.t + ih - top}
                fill={above ? 'var(--c-ink)' : 'var(--c-grey-300)'}
                style={{ transformOrigin: `${cx}px ${pad.t + ih}px`, transformBox: 'view-box' as never }}
                initial={reduce ? false : { scaleY: 0 }}
                animate={inView || reduce ? { scaleY: 1 } : { scaleY: 0 }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: [0.2, 0.8, 0.2, 1] }}
              />
              <text x={cx} y={top - 8} textAnchor="middle" className={s.chartVal} fill={above ? 'var(--c-ink)' : 'var(--c-grey-600)'}>
                {p.pct}
              </text>
              <text x={cx} y={H - 12} textAnchor="middle" className={s.chartAxis}>
                {p.date}
              </text>
            </g>
          );
        })}
        <line
          x1={pad.l}
          x2={W - pad.r}
          y1={y(standard)}
          y2={y(standard)}
          stroke="var(--c-accent)"
          strokeWidth="1.5"
          strokeDasharray="6 5"
        />
        <line x1={W - pad.r - 190} x2={W - pad.r - 162} y1={10} y2={10} stroke="var(--c-accent)" strokeWidth="1.5" strokeDasharray="6 5" />
        <text x={W - pad.r} y={14} textAnchor="end" className={s.chartStd}>
          Staff standard {standard}%
        </text>
      </svg>
      <figcaption className={s.caption}>Strike % by outing · Fall 2026. Bars at or above the staff standard in black.</figcaption>
    </figure>
  );
}
