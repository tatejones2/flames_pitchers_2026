import { motion, useReducedMotion } from 'framer-motion';
import s from './Checkbox.module.css';

interface Props {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  tone?: 'ink' | 'light';
}

/** Small square "mark as done" checkbox with a quick scale pop. */
export function Checkbox({ checked, onChange, label, tone = 'ink' }: Props) {
  const reduce = useReducedMotion();
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      title={label}
      className={`${s.hit} ${tone === 'light' ? s.light : ''}`}
      onClick={() => onChange(!checked)}
    >
      <motion.span
        className={`${s.box} ${checked ? s.on : ''}`}
        animate={reduce ? undefined : { scale: checked ? [1, 1.25, 1] : 1 }}
        transition={{ duration: 0.25 }}
      >
        {checked && (
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
          </svg>
        )}
      </motion.span>
      <span className={s.text}>{checked ? 'Done' : 'Mark done'}</span>
    </button>
  );
}
