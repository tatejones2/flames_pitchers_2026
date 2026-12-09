import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { usePlayer } from '../../context/PlayerContext';
import { pitchColors } from '../../lib/theme';
import type { ArsenalPitch } from '../../types/player';
import s from './Report.module.css';

/** Pitch movement map: HB on x, IVB on y, −25″ to +25″. */
export function MovementMap({ pitches }: { pitches: ArsenalPitch[] }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const PITCH_COLORS = pitchColors(usePlayer());
  const S = 400;
  const pad = 36;
  const R = 25;
  const inner = S - pad * 2;
  const x = (v: number) => pad + ((v + R) / (2 * R)) * inner;
  const y = (v: number) => pad + ((R - v) / (2 * R)) * inner;
  const ticks = [-20, -10, 0, 10, 20];

  return (
    <figure className={s.chart}>
      <svg ref={ref} viewBox={`0 0 ${S} ${S}`} role="img" aria-label={`Pitch movement map. ${pitches.map((p) => `${p.name}: HB ${p.hb}, IVB ${p.ivb}`).join('; ')}`}>
        <rect x={pad} y={pad} width={inner} height={inner} fill="none" stroke="var(--c-grey-300)" />
        {ticks.map((t) => (
          <g key={t}>
            {t !== 0 && (
              <>
                <line x1={x(t)} x2={x(t)} y1={y(0) - 3} y2={y(0) + 3} stroke="var(--c-ink)" />
                <line y1={y(t)} y2={y(t)} x1={x(0) - 3} x2={x(0) + 3} stroke="var(--c-ink)" />
              </>
            )}
            <text x={x(t)} y={S - pad + 16} textAnchor="middle" className={s.chartAxis}>
              {t > 0 ? `+${t}` : t}
            </text>
            <text x={pad - 8} y={y(t) + 4} textAnchor="end" className={s.chartAxis}>
              {t > 0 ? `+${t}` : t}
            </text>
          </g>
        ))}
        <line x1={x(-R)} x2={x(R)} y1={y(0)} y2={y(0)} stroke="var(--c-ink)" />
        <line y1={y(-R)} y2={y(R)} x1={x(0)} x2={x(0)} stroke="var(--c-ink)" />
        <text x={S - pad} y={pad - 10} textAnchor="end" className={s.chartAxisLabel}>
          HB (in) →
        </text>
        <text x={pad} y={pad - 10} className={s.chartAxisLabel}>
          ↑ IVB (in)
        </text>
        {pitches.map((p, i) => (
          <motion.g
            key={p.code}
            initial={reduce ? false : { opacity: 0, scale: 0.4 }}
            animate={inView || reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.35, delay: 0.1 + i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
            style={{ transformOrigin: `${x(p.hb)}px ${y(p.ivb)}px`, transformBox: 'view-box' as never }}
          >
            <circle cx={x(p.hb)} cy={y(p.ivb)} r={Math.max(7, Math.sqrt(p.count) * 1.3)} fill={PITCH_COLORS[p.code] ?? 'var(--c-ink)'} />
            <text x={x(p.hb) + Math.max(7, Math.sqrt(p.count) * 1.3) + 5} y={y(p.ivb) + 4} className={s.dotLabel}>
              {p.code}
            </text>
          </motion.g>
        ))}
      </svg>
      <figcaption className={s.caption}>Dot size = pitch count. Exact HB / IVB values are on the arsenal cards above.</figcaption>
    </figure>
  );
}
